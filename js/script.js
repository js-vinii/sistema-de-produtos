// Verifica se está na página de Cadastro
const formCadastro = document.getElementById('formCadastro');

if (formCadastro) {
    formCadastro.addEventListener('submit', function(event) {
        event.preventDefault();

        const produto = {
            nome: document.getElementById('nome').value,
            categoria: document.getElementById('categoria').value,
            quantidade: document.getElementById('quantidade').value,
            preco: parseFloat(document.getElementById('preco').value).toFixed(2),
            descricao: document.getElementById('descricao').value
        };

        let produtosSalvos = JSON.parse(localStorage.getItem('bd_produtos')) || [];
        produtosSalvos.push(produto);
        localStorage.setItem('bd_produtos', JSON.stringify(produtosSalvos));

        // --- NOVO ALERTA DE SUCESSO PROFISSIONAL ---
        Swal.fire({
            title: 'Sucesso!',
            text: 'Produto cadastrado com sucesso.',
            icon: 'success',
            confirmButtonColor: '#0b5ed7' // Mantendo o padrão azul do seu sistema
        }).then(() => {
            // Só redireciona depois que o usuário clicar em "OK"
            window.location.href = 'listagem.html';
        });
    });
}

// Verifica se está na página de Listagem
const tabelaProdutos = document.getElementById('tabelaProdutos');

if (tabelaProdutos) {
    function carregarProdutos() {
        const produtosSalvos = JSON.parse(localStorage.getItem('bd_produtos')) || [];
        tabelaProdutos.innerHTML = ''; 

        if(produtosSalvos.length === 0) {
            tabelaProdutos.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Nenhum produto cadastrado no momento.</td></tr>';
            return;
        }

        produtosSalvos.forEach((produto, index) => {
            const tr = document.createElement('tr');

            tr.innerHTML = `
                <td class="fw-medium">${produto.nome}</td>
                <td>${produto.categoria}</td>
                <td class="text-center">${produto.quantidade}</td>
                <td class="text-success fw-bold">R$ ${produto.preco}</td>
                <td class="text-center">
                    <button class="btn btn-outline-danger btn-sm" onclick="excluirProduto(${index})" title="Excluir Produto">
                        <i class="bi bi-trash3"></i>
                    </button>
                </td>
            `;
            
            tabelaProdutos.appendChild(tr);
        });
    }

    // --- NOVA CONFIRMAÇÃO DE EXCLUSÃO PROFISSIONAL ---
    window.excluirProduto = function(index) {
        Swal.fire({
            title: 'Tem certeza?',
            text: "Esta ação não poderá ser desfeita!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545', // Vermelho para exclusão
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Sim, excluir!',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            // Se o usuário confirmou a exclusão
            if (result.isConfirmed) {
                let produtosSalvos = JSON.parse(localStorage.getItem('bd_produtos')) || [];
                produtosSalvos.splice(index, 1);
                localStorage.setItem('bd_produtos', JSON.stringify(produtosSalvos));
                
                // Recarrega a tabela imediatamente
                carregarProdutos();

                // Alerta secundário confirmando que foi deletado
                Swal.fire({
                    title: 'Excluído!',
                    text: 'O produto foi removido do estoque.',
                    icon: 'success',
                    confirmButtonColor: '#0b5ed7'
                });
            }
        });
    };

    carregarProdutos();
}