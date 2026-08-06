# 🚀 Redux Toolkit Learning

A hands-on learning project built with **React**, **TypeScript**, and **Redux Toolkit**. This repository demonstrates the core concepts of Redux Toolkit by implementing two beginner-friendly applications:

- 🔢 Counter App
- 📝 Todo CRUD App (Create, Read, Update, Delete)

The goal of this project is to understand how Redux Toolkit simplifies global state management while following modern Redux best practices.

---

## 📌 Features

### ✅ Counter App
- Increment Counter
- Decrement Counter
- Reset Counter

### ✅ Todo App
- Add Todo
- Update Todo
- Delete Todo
- Generate unique IDs using `nanoid`

### ✅ Tech Stack
- React
- TypeScript
- Redux Toolkit
- React Redux

---

# 📚 Why Redux Toolkit?

Redux Toolkit (RTK) is the official, recommended way to write Redux applications.

It helps developers by:

- Reducing Redux boilerplate
- Simplifying store configuration
- Automatically generating actions and reducers
- Allowing safe state mutation using Immer
- Improving TypeScript support
- Providing better developer experience

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/your-username/redux-toolkit-learning.git
```

Navigate to the project

```bash
cd redux-toolkit-learning
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

---

# 📁 Project Structure

```
src/
│
├── redux/
│   ├── store.ts
│   │
│   └── features/
│       ├── counter/
│       │   └── counterSlice.ts
│       │
│       └── todo/
│           └── todoSlice.ts
│
├── components/
│   └── Todo.tsx
│
├── App.tsx
└── main.tsx
```

---

# 🔄 Redux Flow

```
Component
    │
    ▼
dispatch(action)
    │
    ▼
Reducer
    │
    ▼
Redux Store Updated
    │
    ▼
useSelector()
    │
    ▼
UI Re-renders
```

---

# 🏪 Store Configuration

```ts
import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./features/counter/counterSlice";
import todoReducer from "./features/todo/todoSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todo: todoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

---

# 🌍 Provider Setup

```tsx
import { Provider } from "react-redux";
import { store } from "./redux/store";

<Provider store={store}>
  <App />
</Provider>;
```

---

# 🔢 Counter Slice

### Initial State

```ts
const initialState = {
  count: 0,
};
```

### Reducers

```ts
increment(state) {
    state.count++;
}

decrement(state) {
    state.count--;
}

reset(state) {
    state.count = 0;
}
```

### Dispatch Actions

```ts
dispatch(increment());

dispatch(decrement());

dispatch(reset());
```

### Read State

```ts
const count = useSelector(
  (state: RootState) => state.counter.count
);
```

---

# 📝 Todo Slice

### Todo Interface

```ts
interface Todo {
  id: string;
  text: string;
}

interface TodoState {
  todos: Todo[];
}
```

---

### Add Todo

```ts
addTodo: (state, action: PayloadAction<string>) => {
    state.todos.push({
        id: nanoid(),
        text: action.payload,
    });
}
```

---

### Remove Todo

```ts
removeTodo: (state, action: PayloadAction<string>) => {
    state.todos = state.todos.filter(
        todo => todo.id !== action.payload
    );
}
```

---

### Update Todo

```ts
updateTodo: (
    state,
    action: PayloadAction<{
        id: string;
        text: string;
    }>
) => {

    const todo = state.todos.find(
        todo => todo.id === action.payload.id
    );

    if (todo) {
        todo.text = action.payload.text;
    }
}
```

---

# 🪝 React Redux Hooks

## useDispatch()

Used to send actions to Redux.

```ts
const dispatch = useDispatch();

dispatch(addTodo("Learn Redux Toolkit"));
```

---

## useSelector()

Used to read data from the Redux Store.

```ts
const todos = useSelector(
    (state: RootState) => state.todo.todos
);
```

---

# ⚙️ Important Redux Toolkit APIs

| API | Purpose |
|------|----------|
| configureStore | Creates the Redux Store |
| createSlice | Creates reducers and actions |
| Provider | Makes the Redux store available |
| useSelector | Reads state from the store |
| useDispatch | Dispatches actions |
| PayloadAction | Provides type-safe action payloads |
| nanoid | Generates unique IDs |

---

# ✨ Why Does State Mutation Work?

Example:

```ts
state.count++;
```

Although this looks like mutation, Redux Toolkit uses **Immer** internally.

Immer automatically creates a new immutable state behind the scenes, allowing you to write cleaner and more readable reducer logic.

---

# ❌ Common Mistakes

- Forgetting to wrap `<App />` with `<Provider>`
- Using the wrong reducer key in `configureStore`
- Forgetting to export the reducer
- Updating the wrong state object
- Using incorrect state paths inside `useSelector`
- Forgetting to dispatch actions

---

# 🎯 Interview Questions

- What is Redux?
- Why do we use Redux Toolkit?
- What is a Slice?
- What is `configureStore()`?
- What is `createSlice()`?
- What is `dispatch()`?
- What is `useSelector()`?
- What is `useDispatch()`?
- What is `PayloadAction`?
- What is `nanoid()`?
- Why can we mutate state in Redux Toolkit?
- Difference between Redux and Context API?
- What is Immer?
- What are reducers and actions?

---

# 📖 What I Learned

- Global State Management
- Redux Architecture
- configureStore
- createSlice
- Reducers
- Actions
- PayloadAction
- React Redux Provider
- useDispatch
- useSelector
- Counter Application
- Todo CRUD Application
- TypeScript with Redux Toolkit
- nanoid
- Redux Data Flow
- Immutable State using Immer

---

# 🚀 Next Topics to Learn

- createAsyncThunk
- extraReducers
- Async API Calls
- Middleware
- RTK Query
- Redux DevTools
- Authentication Flow
- Shopping Cart
- API Integration
- Persisting State
- Redux Best Practices

---

# 🛠️ Commands

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build project

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# 🎓 Learning Outcome

By completing this project, I gained practical experience with Redux Toolkit and learned how to build scalable React applications using modern state management techniques. The project strengthened my understanding of slices, reducers, actions, store configuration, TypeScript integration, and efficient state handling with Immer.

---

## ⭐ If you found this project helpful, consider giving it a Star!
