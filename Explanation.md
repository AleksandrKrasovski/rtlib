# Main actions

## Main command

* `npm start` Starts the development server.
* `npm run build` Bundles the app into static files for production.
* `npm test` Starts the test runner.
* `npm run eject` Removes this tool and copies build dependencies, configuration files
  and scripts into the app directory. If you do this, you can’t go back!
* `git init`
* `rm -rf .git` deletes `.git` folder

## create-react-app

* `npx create-react-app project` error 🟥
* internet search `npx create-react-app project get error`
* AI 👍 
  * `Global` create-react-app `Installation` Conflict:
    * `npm uninstall -g create-react-app`
* `npx create-react-app project` 👍
  ```bash
  npm WARN EBADENGINE Unsupported engine {
  npm WARN EBADENGINE   package: '@testing-library/dom@10.4.1',
  npm WARN EBADENGINE   required: { node: '>=18' },
  npm WARN EBADENGINE   current: { node: 'v17.4.0', npm: '8.5.1' }
  npm WARN EBADENGINE }
  npm WARN EBADENGINE Unsupported engine {
  npm WARN EBADENGINE   package: '@testing-library/react@16.3.0',
  npm WARN EBADENGINE   required: { node: '>=18' },
  npm WARN EBADENGINE   current: { node: 'v17.4.0', npm: '8.5.1' }
  npm WARN EBADENGINE }
  ```
* initial state of `project/package.json`
  ```json
  {
    "name": "project",
    "version": "0.1.0",
    "private": true,
    "dependencies": {
  //  "@testing-library/dom": "^10.4.1",
  
  //  "@testing-library/jest-dom": "^6.6.4",
      "@testing-library/jest-dom": "^5.16.1",

  //  "@testing-library/react": "^16.3.0",
      "@testing-library/react": "^12.1.2",

      "@testing-library/user-event": "^13.5.0",
      
  //  "react": "^19.1.1",
      "react": "^17.0.2",
      
  //  "react-dom": "^19.1.1",
      "react-dom": "^17.0.2",

  //  "react-scripts": "5.0.1",
      "react-scripts": "5.0.0",

      "web-vitals": "^2.1.4"
    },
    "scripts": {
      "start": "react-scripts start",
      "build": "react-scripts build",
      "test": "react-scripts test",
      "eject": "react-scripts eject"
    },
    "eslintConfig": {
      "extends": [
        "react-app",
        "react-app/jest"
      ]
    },
    "browserslist": {
      "production": [
        ">0.2%",
        "not dead",
        "not op_mini all"
      ],
      "development": [
        "last 1 chrome version",
        "last 1 firefox version",
        "last 1 safari version"
      ]
    },
    "devDependencies": {
      // nothing
      "webpack": "^5.68.0"
    }
  }
  ```
* change versions of dependencies in `project/package.json`
* `npm install` error 🟥
* `npm uninstall -g create-react-app`
* delete `node_modules`, `lock-package.json`
* `npm install` error 🟥
* `cd project`
* `npm install` 🟩 (a lot `npm WARN deprecated`)
* `npm start` error 🟥
* internet research `ERROR in ./src/index.js Module not found: Error: Can't resolve 'react-dom/client'`
* Adjust `index.js` (AI Overview)
  * Upgrade react-dom to `React 18`
    * `npm install react-dom@latest`
  * Adjust `index.js` for `React 17`
    ```ts
    // React 18
    import ReactDOM from 'react-dom/client';
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<App />);

    // React 17
    import ReactDOM from 'react-dom';
    ReactDOM.render(<App />, document.getElementById('root'));
    ```
* `npm start` 🟩 `http://localhost:3000`
* `git init`
* `rm -rf .git` deletes `.git` folder
* `cd project`
* `git init`

## 