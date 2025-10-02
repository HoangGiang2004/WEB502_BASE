import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MyUseState from "./component/MyUseState";
import List from "./pages/List";
import Add from "./pages/Add";
import Edit from "./pages/Edit";
import Layout from "./pages/Layout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* <Route index element={<List />} />
        <Route path="add" element={<Add />} />
        <Route path="edit/:id" element={<Edit />} /> */}
        <Route index element={<MyUseState />} />
      </Route>
    </Routes>
  );
}

export default App;
