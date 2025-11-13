import html from '../core.js'
// import connect mới lấy được dữ liệu trong store
import { connect } from '../store.js'

import TodoItem from './TodoItem.js'

// nhận dữ liệu và render ra item dự theo dữ liệu (store)
function TodoList ({ todos, filter, filters }) {
    return html`
       <section class="main">
            <input 
                id="toggle-all" 
                class="toggle-all" 
                type="checkbox"
                onchange="dispatch('toggleAll', this.checked)"
                ${todos.every(filters.completed) && 'checked'}
            >
            <label for="toggle-all">
                <i class="fas fa-check"></i>
            </label>
            <ul class="todo-list">
                ${todos.filter(filters[filter]).map((todo, index) => TodoItem({ todo, index }))}
            </ul>
        </section>
    `
}

export default connect()(TodoList)