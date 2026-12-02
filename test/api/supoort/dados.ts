export const admin = { email: "admin@biblioteca.com", senha: "Admin@123" };
export const leitor = { email: "leitor@biblioteca.com", senha: "Leitor@123" };

/**
 * Monta os dados de um livro novo.
 * O ISBN é FIXO de propósito: se o teste não apagar o livro no teardown,
 * a próxima execução tenta cadastrar o mesmo ISBN e a API responde 409.
 */
export function novoLivro(qtd = 1, isbn = "9780000000001") {
    return {
        titulo: "Livro de Teste Playwright",
        autor: "Autor de Teste",
        isbn,
        anoPublicacao: 2024,
        quantidade: qtd,
    };
}
