function salvarItem() {
    const item = document.getElementById('item').value;
    if (!item) return;
 
    let lista = JSON.parse(localStorage.getItem('lista')) || [];
    lista.push(item);
    localStorage.setItem('lista', JSON.stringify(lista));
    document.getElementById('item').value = '';
    mostrarItens();
}
//A função mostrarItens exibe os itens salvos no localStorage em uma lista não ordenada 
function mostrarItens() {
    let lista = JSON.parse(localStorage.getItem('lista')) || [];
    let ul = document.getElementById('lista');
    ul.innerHTML = '';
 
    lista.forEach(item => {
        let li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
    });
}
//A função removerUltimo remove o último item da lista no localStorage e atualiza a exibição
function removerUltimo(){
    let lista = JSON.parse(localStorage.getItem('lista')) || [];
    lista.pop();
    localStorage.setItem('lista', JSON.stringify(lista));
    mostrarItens();
}
//A função removerPrimeiro remove o primeiro item da lista no localStorage e atualiza a exibição
function removerPrimeiro(){
    let lista = JSON.parse(localStorage.getItem('lista')) || [];
    lista.shift();
    localStorage.setItem('lista', JSON.stringify(lista));
    mostrarItens();
}
// A função limparDados remove todos os itens do localStorage e atualiza a exibição
function limparDados(){
    localStorage.removeItem('lista');
    mostrarItens();
}
 
// Mostra a lista ao carregar a página
window.onload = mostrarItens;