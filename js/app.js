let totalGeral;

// Inicializa o carrinho limpo
limpar();

function adicionar() {
    // Captura os valores dos campos
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0].trim();
    let valorUnitario = parseFloat(produto.split('R$')[1]);
    let quantidade = parseInt(document.getElementById('quantidade').value);
    
    // Validação da quantidade
    if (!quantidade || quantidade <= 0) {
        alert('Por favor, insira uma quantidade válida');
        return;
    }
    
    // Calcula o preço total do item
    let preco = quantidade * valorUnitario;

    // Captura o container do carrinho
    let carrinho = document.getElementById('lista-produtos');
    
    // Remove mensagem de carrinho vazio se existir
    if (carrinho.querySelector('.empty-cart')) {
        carrinho.innerHTML = '';
    }
    
    // Adiciona o novo produto ao carrinho
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
        <span><span class="texto-azul">${quantidade}x</span> ${nomeProduto}</span>
        <span class="texto-azul">R$ ${preco.toFixed(2)}</span>
    </section>`;

    // Atualiza o total geral
    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalGeral.toFixed(2)}`;
    
    // Limpa o campo de quantidade
    document.getElementById('quantidade').value = '';
}

function limpar() {
    // Zera o total
    totalGeral = 0;
    
    // Limpa a lista de produtos e adiciona mensagem de carrinho vazio
    document.getElementById('lista-produtos').innerHTML = '<div class="empty-cart">Nenhum produto adicionado</div>';
    
    // Atualiza o valor total
    document.getElementById('valor-total').textContent = 'R$ 0';
    
    // Limpa o campo de quantidade
    document.getElementById('quantidade').value = '';
}