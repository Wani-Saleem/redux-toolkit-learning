import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
} from "./redux/features/counter/counterSlice";
import Todo from "./Todo";

function App() {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <span className="brand-icon">⚡</span>
          <h1>Redux Toolkit</h1>
        </div>
        <p className="app-tagline">Learn state management the modern way</p>
      </header>

      <div className="app-content">
        <div className="container">
          <div className="card glass">
            <p className="subtitle">Redux Toolkit</p>
            <h2>Counter App</h2>

            <div className="counter">{count}</div>

            <div className="buttons">
              <button
                className="btn increment"
                onClick={() => dispatch(increment())}
              >
                ➕ Increment
              </button>

              <button
                className="btn decrement"
                onClick={() => dispatch(decrement())}
              >
                ➖ Decrement
              </button>

              <button className="btn reset" onClick={() => dispatch(reset())}>
                🔄 Reset
              </button>
            </div>
          </div>
        </div>

        <Todo />
      </div>
    </div>
  );
}

export default App;
