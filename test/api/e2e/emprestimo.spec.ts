import { test, expect } from "@playwright/test";
import {
    login,
    loginPelaTela,
    criarLivro,
    deletarLivro,
    buscarEmprestimosDoLivro,
    deletarEmprestimo,
} from "../supoort/api-helpers";
import { novoLivro, admin, leitor } from "../supoort/dados";

let token: string;
let livroId: number;

test.beforeEach(async ({ request }) => {
    token = await login(request, admin.email, admin.senha);
    // quantidade 1: depois de um empréstimo o livro fica indisponível
    const livro = await criarLivro(request, token, novoLivro(1, "9780000000002"));
    livroId = livro.id;
});

test.afterEach(async ({ request }) => {
    // 1) O empréstimo foi feito pela tela, então o teste não conhece o id:
    //    buscamos pela API os empréstimos desse livro.
    const emprestimos = await buscarEmprestimosDoLivro(request, token, livroId);
    for (const emprestimo of emprestimos) {
        await deletarEmprestimo(request, token, emprestimo.id);
    }

    // 2) Só depois apagamos o livro: a API recusa (409) excluir livro com empréstimo ativo.
    await deletarLivro(request, token, livroId);
});

test("leitor empresta um livro pela tela", async ({ page }) => {
    await loginPelaTela(page, leitor.email, leitor.senha);
    await page.goto(`/livros/${livroId}`);
    await expect(page.getByTestId("livro-disponibilidade")).toHaveText("Disponível");

    await page.getByTestId("botao-emprestar").click();

    await expect(page.getByTestId("mensagem-sucesso")).toHaveText("Empréstimo realizado com sucesso");
    await expect(page.getByTestId("livro-disponibilidade")).toHaveText("Indisponível");
});
