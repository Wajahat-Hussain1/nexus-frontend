# Nexus System - React Frontend (Vite)

React + Vite frontend (converted from the TemplateMo "Nexus System" template) used for the
Containerization, Docker Hub and Jenkins CI/CD assignment.

## Scripts
| Command | Purpose |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | dev server |
| `npm test` | run unit/component tests (Vitest) |
| `npm run test:ci` | tests + JUnit report at `test-results/junit.xml` (used by Jenkins) |
| `npm run build` | production build into `dist/` |

## Docker
```bash
docker build -t nexus-frontend:1.0 .
docker run -d --name nexus -p 8085:80 nexus-frontend:1.0
```
Template credit: https://templatemo.com/tm-629-nexus-system
