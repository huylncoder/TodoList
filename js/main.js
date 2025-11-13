import { attach } from "../store.js"
import App from '../component/App.js'

// render ra UI với hàm attach nhận đối số là hàm app  và DOM root
attach(App, document.querySelector('#root'))


