import {createApp} from 'vue'
import './style.css'
import App from './App.vue'

export function mountApp(selector: string = '#app', props: { initialCount?: number } = {}) {
    return createApp(App, props).mount(selector)
}
