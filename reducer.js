import storage from "./util/storage.js"

const init = {
    todos: storage.get(),
    filter: 'all',
    filters: {
        all: () => true,
        active: todo => !todo.completed,
        completed: todo => todo.completed,
    },
    editIndex: null,
}  

const actions = {
    // thêm công việc mới
    add({ todos }, title) {
        // kiểm tra title nếu có thì mới thêm todo (tránh nhấn ko điền gì enter nó cũng thêm vào)
        if(title) {
            todos.push({title, completed: false})
            storage.set(todos)
        }
    },
    // check hoặc không check
    toggle({ todos }, index) {
        const todo = todos[index]
        todo.completed = !todo.completed
        storage.set(todos)
    },
    // check tất cả
    toggleAll({ todos }, completed) {
        todos.forEach(todo => todo.completed = completed)
        storage.set(todos)
    },
    // xoá công việc 
    delete({ todos}, index) {
        if(confirm('Bạn muốn xoá công việc này?')) {
            todos.splice(index, 1)
            storage.set(todos)
        }
    },
    // chuyển trạng thái lọc
    switchFilter(state, filter) {
        state.filter = filter
    },
    // xoá những công việc đã hoàn thành
    clearCompleted(state) {
        state.todos = state.todos.filter(state.filters.active)
        storage.set(state.todos)
    },
    // chỉnh sửa công việc 
    startEdit(state, index) {
        state.editIndex = index
    },
    // lưu lại khi đã chỉnh sửa công việc 
    saveEdit(state, title) {
        if(state.editIndex !==null) {
            if(title) {
                state.todos[state.editIndex].title = title
                storage.set(state.todos)
            } else {
                this.delete(state, state.editIndex)
            }
            state.editIndex = null
        }
    },
    // khi nhấn esc ở trạng thái chỉnh sửa thì huỷ đi
    cancelEdit(state) {
        state.editIndex = null
    }
}
// ban đầu không có action thì state măc định bằng init.
// Dựa vào action mà xử lý trường hợp rồi sau đó trả về sate mới 
export default function reducer(state = init, action, args) {
    actions[action] && actions[action](state, ...args)
    return state
}