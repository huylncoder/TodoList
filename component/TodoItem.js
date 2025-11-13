import html from '../core.js'
import { connect } from '../store.js'

function TodoItem ({ todo, index, editIndex }) {
    return html`
        <li class="${todo.completed  && 'completed'} ${editIndex === index && 'editing'}">
            <div class="view">
                <input 
                    class="toggle" 
                    type="checkbox" ${todo.completed  && 'checked'}
                    onchange="dispatch('toggle', ${index})"
                >
                <label ondblclick="dispatch('startEdit', ${index})">${todo.title}</label>
                <i class="destroy fas fa-trash-alt" onclick="dispatch('delete', ${index})"></i>
            </div>
            <input 
                class="edit" 
                value="${todo.title}"
                onkeyup="event.keyCode === 13 && dispatch('saveEdit', this.value.trim()) || event.keyCode === 27 && dispatch('cancelEdit')"
                onblur="dispatch('saveEdit', this.value.trim())"
            >
        </li>
    `
}

export default connect()(TodoItem)