import './style.css'
import { Homepage } from "./pages/home";
import { Profilepage } from "./pages/profile";

function render() {
  const aomsin = window.location.pathname // ลิงก์จริง เช่น "/profile"
  console.log(aomsin)
  if (aomsin == '/') {
    Homepage()
  } else if (aomsin == '/profile') {
    Profilepage()
  } else{
    document.querySelector('#app').innerHTML = '<h1>Not found</h1>'
  }
}
render()