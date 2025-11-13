// hàm html là nhiệm vụ ghép chuỗi HTML
export default function html([first, ...strings], ...values) {
    return values.reduce(
        (acc, cur) => acc.concat(cur, strings.shift())
        ,[first])  
    .filter(x => x && x !== true || x === 0)
    .join('')
}
// hàm createStore tạo ra store (nơi lưu trữ dữ liệu -> state) nhận tham số truyền vào reducer
// hàm trả về {} state: nơi lưu trữ dữ liệu, dispatch: để cập nhật lại state và tự render lại view
// attach: gắn component vào DOM, connect: truyền state vào component 
export function createStore(reducer) {
    // state là dữ liệu nội bộ của app, lưu trong store
    let state = reducer()
    //
    const roots = new Map()
    // có nhiệm vụ cập nhật DOM mỗi khi state của ứng dụng thay đổi
    function render() {
        for(let [root, component] of roots) {
            const output = component() //<- chạy xuất ra HTML
            root.innerHTML = output
        }
    }

    return {
        // Components được gắn vào DOM thông qua hàm attach()
        attach(component, root) {
            roots.set(root, component)
            render()
        },
        // hàm connect mục đích là chạy hàm component() khi data(state) bị thay đổi qua hàm reducer.
        // đẩy dư liệu từ store ra view // Components có thể kết nối với state thông qua hàm connect()
        // lấy state rồi chuyển thành props để truyền vào component
        // Tóm lại: thực ra ta dùng connect là để chạy lại hàm App với data(state) mới được cập nhật từ reducer thôi.
        connect(selector = state => state) {
            return component => (props, ...args) => 
                component(Object.assign({}, props, selector(state), ...args))
        },
        // Khi state thay đổi (qua dispatch()), view sẽ được render lại
        dispatch(action, ...args) {
            state = reducer(state, action, args)
            render()
        }
    }
} 