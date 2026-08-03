const BTNSubmit = document.getElementById('BTNgenerar')

BTNSubmit.addEventListener('click', function (event) {

    event.preventDefault();
    const task = document.getElementById('TXTTask');
    makeElement(task)
    task.value = "";
});
function makeElement(task) {
    const item = document.createElement("input");
    item.type = 'checkbox';
    const itemText = document.createElement("li");
    itemText.appendChild(item);
    itemText.appendChild(document.createTextNode(task.value));
    document.querySelector(".result ul").appendChild(itemText);

}
////////////
const lista = document.querySelector('.result ul')
lista.addEventListener('change', function (event) {
    if (event.target && event.target.type === 'checkbox') {
        const checkbox = event.target;
        const li = checkbox.parentElement;
        if (checkbox.checked) {
            li.remove();
        }
    }
});