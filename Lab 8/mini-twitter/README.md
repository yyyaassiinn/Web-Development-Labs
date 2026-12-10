# React + Vite

## Run the app with MongoDB Atlas

1. In MongoDB Atlas, create a free cluster, add a database user, and allow your current IP address under Network Access.
2. Select **Connect** on the cluster, choose the Node.js driver, and copy the connection string.
3. Copy `.env.example` to `.env` and replace `MONGODB_URI` with the connection string. Replace its username/password placeholders, and use `mini_twitter` as the database name. Keep `.env` private; it is ignored by git.
4. Install dependencies with `npm install`.
5. In one terminal run `npm run backend`; in another run `npm run dev`.

The API connects to Atlas before listening on port 3001. Posts and their comments are stored in the `posts` collection.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
