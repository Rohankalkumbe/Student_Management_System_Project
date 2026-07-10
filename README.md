# StudentManagementUi

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.9.

## Live deployment

The app uses the hosted backend at `https://student-management-system-api-1-yrgi.onrender.com/api` for both development and production builds.

To publish it with Netlify, push this repository to GitHub, then import the repository in Netlify. The included `netlify.toml` configures the build command and publish folder automatically. Each subsequent push will deploy the latest version.

For Vercel, import the repository and redeploy. The included `vercel.json` explicitly sets Angular's production build output and SPA routing fallback.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
