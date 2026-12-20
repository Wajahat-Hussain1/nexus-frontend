pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('* * * * *')
    }

    environment {
        IMAGE_NAME = 'wajahath1/nexus-frontend'
        CONTAINER  = 'nexus'
        HOST_PORT  = '8085'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Test') {
            agent {
                docker {
                    image 'node:20-alpine'
                    args '-e npm_config_cache=/tmp/.npm'
                    reuseNode true
                }
            }
            steps {
                sh 'npm ci'
                sh 'npm run test:ci'
            }
            post {
                always {
                    junit testResults: 'test-results/junit.xml'
                }
            }
        }

        stage('Build Image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                                                  usernameVariable: 'DH_USER',
                                                  passwordVariable: 'DH_PASS')]) {
                    sh '''
                        echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin
                        docker push ${IMAGE_NAME}:${BUILD_NUMBER}
                        docker push ${IMAGE_NAME}:latest
                        docker logout
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f ${CONTAINER} || true
                    docker run -d --name ${CONTAINER} --restart unless-stopped -p ${HOST_PORT}:80 ${IMAGE_NAME}:${BUILD_NUMBER}
                    sleep 3
                    curl -fsS http://localhost:${HOST_PORT} > /dev/null && echo "Deployment OK"
                '''
            }
        }
    }

    post {
        success { echo 'Pipeline succeeded - live at http://192.168.1.39:8085' }
        failure { echo 'Pipeline failed - check the failing stage above' }
    }
}
