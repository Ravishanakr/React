import "./ImageCompo.css";
import { useState } from "react";

function ImageCompo() {
  var [url, setUrl] = useState(
    "https://glints.com/id/lowongan/wp-content/uploads/2020/10/logo-reactjs.jpg"
  );

  const changeReact = () => {
    setUrl(
      "https://glints.com/id/lowongan/wp-content/uploads/2020/10/logo-reactjs.jpg"
    );
  };
  const changeAngular = () => {
    setUrl(
      "https://thecustomizewindows.cachefly.net/wp-content/uploads/2022/03/Angular-A-Widely-Used-Framework-for-Web-Development.png"
    );
  };

  return (
    <div id="ImageComp">
      <img src={url} width="400" height="300"></img>

      <br />
      <br />
      <button onClick={changeReact}>React</button>
      <button onClick={changeAngular}>Angular</button>
    </div>
  );
}
export default ImageCompo;
