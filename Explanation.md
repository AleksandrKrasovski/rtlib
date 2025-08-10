# Main actions

## Main command

* `npm start` Starts the development server.
* `npm run build` Bundles the app into static files for production.
* `npm test` Starts the test runner.
* `npm run eject` Removes this tool and copies build dependencies, configuration files
  and scripts into the app directory. If you do this, you can’t go back!
* `git init`
* `rm -rf .git` deletes `.git` folder

## Create React App, start, git

* `npx create-react-app` error 🟥
* internet search `npx create-react-app project get error`
* AI 👍 
  * `Global` create-react-app `Installation` Conflict:
    * ! `npm uninstall -g create-react-app`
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
* `git init` (dir `0_Ulbi_TV_Test_RTLib`)
* `rm -rf .git` deletes `.git` folder
* `cd project` (dir `0_Ulbi_TV_Test_RTLib/project`)
* `git init`

## `Testing Library` frameworks

* `@testing-library` is a family of `packages` for `UI components testing`
* [Testing Library](https://testing-library.com/docs/) (`TL`) frameworks
  * `DOM TL` for testing `DOM nodes`
  * [React TL](https://testing-library.com/docs/react-testing-library/intro) builds on top of `DOM TL` by adding `React components APIs`
  * `Vue TL`
  * `Angular TL`
  * `Svelte TL`
  * etc

## `React Testing Library` in project

### Initial actions

* `React Testing Library` is a `framework`
* in src/`App.js`
  * create `p`, `button` and `input` tags 
    ```ts
    function App() {
      return (
        <div className="App">
          <header className="App-header">
            // ...
            </a>
            <p>hello</p>
            <button>click me</button>
            <input type="text"></input>
          </header>
        </div>
      );
    }
    ```

### Test `1-6` and `Сodesandbox` examples

* src/`App.test.js`
  * test `1 renders Learn React link` 🍏
    * `test()` runs a test (`Jest` explanation `https://jestjs.io/docs/api#testname-fn-timeout`)
    * `render(ui: React.ReactElement)` renders this `ui: React.ReactElement` into a `div` container which is appended to `document`.`body`
      * [render](https://testing-library.com/docs/react-testing-library/api#render)
    * `screen` provides access to two `properties` (`debug` and `logTestingPlaygroundURL`) and a lot of `query methodes` (`.find...`, `.get...`, `.query...`) for the currently rendered `ui: React.ReactElement`
      * [query methodes](https://testing-library.com/docs/queries/about#types-of-queries)
        * `.query...` returns the matching `node` or `null` if no elements match (`there is no error`)
        * `.find...` works wist `promise`
          * The promise is `rejected` if 
            * `no element` is found or
            * `more than one` element is found (after a default timeout of 1000ms)
        * `.get...` returns the matching `node` or throw a descriptive `error` if
          * `no elements` match or
          * `more than one` match
          * NOTE: use `getAllBy`
      * node_modules/@testing-library/dom/types/`queries.d.ts`
        ```ts
        // 30'th string (interface Promise<T>)
        export type FindByBoundAttribute<T extends HTMLElement = HTMLElement> = (
          container: HTMLElement,
          id: Matcher,
          options?: MatcherOptions,
          waitForElementOptions?: waitForOptions,
        ) => Promise<T>

        // 56'th string (type parameter T)
        export type GetByText<T extends HTMLElement = HTMLElement> = (
          container: HTMLElement,
          id: Matcher,
          options?: SelectorMatcherOptions,
        ) => T
        ``` 
      * look `const screen: Screen` in node_modules/@testing-library/react/node_modules/@testing-library/dom/types/`screen.d.ts`
  * test `2 renders Hello paragraph` 🍏
  * `screen.debug` 🟥 Error: Disallow using the `screen.debug`
    * [no-debugging-utils.md](https://github.com/testing-library/eslint-plugin-testing-library/blob/main/docs/rules/no-debugging-utils.md)
  * test `3 .query... method of Query` 🍏
    * there is no `hello` in `App.js`
  * test `4 .getByPlaceholderText(/input value/i)` 🍏
    * `i` (бесчувственный) token means `case insensitive match` `https://regex101.com`
    * `--updateSnapshot`
      * change src/`App.js`
        ```js
        //  <input type="text" placeholder='input value'></input>
            <input type="text" placeholder='input value...'></input>
        ```
      * test `4. ...` 🟥 Error in src/`App.test.js`
      * `Jest` terminal 🟥 Error
      * in `bash` terminal `npm run test`
        ```bash
        FAIL  src/App.test.js
          ✓ renders Learn React link (17 ms)
          ✓ renders Hello paragraph (3 ms)
          ✕ button & input (24 ms)

          ● button & input

            expect(received).toMatchSnapshot()

            Snapshot name: `4. ... 1`

            - Snapshot  - 1
            + Received  + 1

              <input
            -   placeholder="input value"
            +   placeholder="input value..."
                type="text"
              />

              19 |   const input = screen.getByPlaceholderText(/input value/i);
              20 |   expect(input).toBeInTheDocument();
            > 21 |   expect(input).toMatchSnapshot();
                 |                 ^
              22 |
              23 |   const btn = screen.getByRole('button');
              24 |   expect(btn).toBeInTheDocument();

         › 1 snapshot failed
        Test Suites: 1 failed, 1 total
        Tests:       1 failed, 2 passed, 3 total
        Snapshots:   1 failed, 1 passed, 2 total

        Watch Usage
         › ...
         › Press u to update failing snapshots
         › ...
        ```
      * Press `u` (to update snapshots) in `bash` terminal 
      * start test in src/`App.test.js` 🍏
  * test `5 .getByRole(\'button\')` 🍏
  * test `6 async useEffect` 🍏
    * in `App.js` add 
      * `useState`
      * `useEffect` (with `setTimeout`)
      * conditional rendering `{data && <div>DATA</div>}`
        * equal `{data !== null ? <div>DATA</div> : null}`
        * `Truthy`: {}, [], true, "string", numbers ≠ 0, etc.
        * `Falsy`: null, undefined, false, 0, "", NaN
      * `step-by-step` from `DeepSeek` 
        * Пошаговое поведение
          ```text 
          Первоначальный рендер:
          data = null (falsy)
          Блок <div>DATA</div> не отображается
          Пользователь видит пустой <div></div>
          ```
        * Через 1 секунду
          ```text 
          Срабатывает setData({})
          data становится {} (пустой объект - truthy)
          Компонент перерендеривается
          Блок <div>DATA</div> отображается
          ```
* `Сodesandbox` examples
  * https://testing-library.com/docs/example-codesandbox/
  * https://codesandbox.io/p/sandbox/github/kentcdodds/react-testing-library-examples/tree/main/?embed=1&file=%2Fsrc%2F__tests__%2Fon-change.js
  * src/components/`on-change/__snapshots__/on-change.test.js.snap`

### Test `7-9`

* in src/`App.js` add the followings
  ```js
  function App() {
    const [toggle, setToggle] = useState(false);
    const [value, setValue] = useState('');

    const onClick = () => setToggle(prev => !prev);

    const handleChange = (e) => {
      setValue(e.target.value);
    }

    return (
      <div>
        <header>

          {toggle === true && <div data-testid="toggle-elem">toggle</div>}
          <button data-testid="toggle-btn" onClick={onClick}>click me</button>

          <input 
            type="text" 
            value={value} 
            onChange={handleChange} 
            placeholder='input value...'
          ></input>
          <h1 data-testid="value-elem">{value}</h1>

        </header>
      </div>
    )
  }
  ```
* Этот код использует React-хук `useState` для управления булевым (логическим) состоянием
* `tests` in src/`App.test.js`
  * `fireEvent` from `@testing-library/react`
    * `artifitial` dispatches a `DOM` event (for example, `click`) to the element in the rendered `React` components.
    * [fireEvent](https://testing-library.com/docs/dom-testing-library/api-events/)
    * test `7 fireEvent.click(btn)` 🍏 (see `Test 7 AI Explanation`)
    * test `8 fireEvent.click(btn) & if()` 🍏 
      * use `if()`
  * `userEvent`
    * `userEvent` is a `companion` library for `Testing Library` which `more really` (than `fireEvent`) simulate  `full interactions` and may performs `multiple events` and do `additional checks` along the way.
    * test `9 userEvent.type` 🍏

#### Test 7 AI Explanation

* 1 Инициализация состояния
  * code snippet
    ```javascript
    const [toggle, setToggle] = useState(false);
    ```
  * `useState(false)` создаёт состояние `toggle` с начальным значением `false`.
  * `toggle` — текущее значение состояния (можно использовать в компоненте).
  * `setToggle` — функция для обновления этого состояния.
* 2. Функция обработки клика
  * code snippet

    ```javascript
    const onClick = () => setToggle(prev => !prev)
    ```
  * При вызове `onClick` выполняется `setToggle(prev => !prev)`.
  * `prev => !prev` — это функция обновления, которая:
    * Получает текущее значение состояния (`prev`)
    * Возвращает его противоположность (`!prev`), инвертируя `true`/`false`.
* 3. Как это работает

| Вызов `onClick` | Значение `toggle` |
|-----------------|-------------------|
| Первый          | `false` → `true`  |
| Второй          | `true` → `false`  |
| Третий          | `false` → `true`  |

* 4. Особенности и почему так сделано
  * Гарантия актуальности состояния
    * Использование `prev => !prev` вместо `setToggle(!toggle)` безопаснее
      * React может откладывать обновления, и если состояние меняется быстро, значение `toggle` может быть устаревшим.
  * Оптимизация производительности  
    * Функциональное обновление предотвращает проблемы в асинхронных сценариях.

* 5. Пример использования в компоненте
  * code snippet
    ```jsx
    import { useState } from 'react';

    function ToggleButton() {
      const [toggle, setToggle] = useState(false);

      const onClick = () => setToggle(prev => !prev);

      return (
        <button onClick={onClick}>
          {toggle ? 'Включено' : 'Выключено'}
        </button>
      );
    }
    ```
  * При клике текст кнопки будет переключаться между "Включено" и "Выключено"
    * Переключения UI-элементов (чекбоксы, свитчеры)
    * Показа/скрытия компонентов (модалки, меню)
    * Изменения тем (светлая/тёмная)

### Test `10 users`

* create in src/components/
  * `users`/
    * `users.jsx`
      * use `rsc` snippet
      * `const [users, setUsers] = useState([])`
      * return `{users.map(user => <div ...>{user.name}</div>)}`
      * `const loadUsers` like `const response` from 0_Ulbi_TV_Test_Jest/src/`getData/getData.js`
      * `useEffect()` for `Non-React` const `loadUsers`
      * `npm i axios@0.25.0` 
        * `axios` - `HTTP client` used for making `requests`
          * see more 0_Ulbi_TV_Test_Jest/`explanations.md`
    * `users.test.jsx`
      * `mock` for `axios`
        * `mock` `controls dependencies` and `isolates the code under test`
        * see more in 0_Ulbi_TV_Test_Jest/`explanations.md`
      * copy-past from 0_Ulbi_TV_Test_Jest/src/getData/`getData.test.js`
        * `beforeEach()` mock
        * `test()`
        * change them a lot 😄
* `npm run test` 🍏
  ```bash
  PASS  src/components/users/users.test.jsx
    ● Console
      console.log
        <body>
          <div>
            <div>
              <div
                data-testid="user-item"
              >
                Leanne Graham
              </div>
              ...
            </div>
          </div>
        </body>
  ```

### Test `11` with Router

* `npm install react-router-dom@6.2.1`
* `stop` this learning on `00:58:40`
  * `e2e` starts from `01:25:00`
* go back to `0_Ulbi_TV_twenty5last` learning