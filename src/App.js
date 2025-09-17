
import TodoList from "./components/TodoList";
import ColorBox from "./components/ColorBox";
import ShoppingCart from "./components/ShoppingCart";
import PostList from "./components/PostList";
import Quiz from "./components/Quiz";

function App() {
  return (
    <div className="App">
      <style>
        {`
          .App {
            text-align: center;
            margin-left: 200px;
            margin-right:200px;
            
          }

        `}
      </style>
      <TodoList />
      <hr />
      <ColorBox />
      <hr />
      <ShoppingCart />
      <hr />
      <PostList />
      <hr />
      <Quiz />
    </div>
  );
}

export default App;
