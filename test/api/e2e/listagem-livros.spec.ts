import { test, expect } from "@playwright/test";
import { login, loginPelaTela, criarLivro, deletarLivro } from "../supoort/api-helpers";
import { novoLivro, admin, leitor } from "../supoort/dados";

let token: string;
let livroId: number;

test.beforeEach(async ({ request }) => {
    token = await login(request, admin.email, admin.senha);
    const livro = await criarLivro(request, token, novoLivro(1, "9780000000001"));
    livroId = livro.id;
});

// Missão 1: apaga o livro criado no setup, mesmo se o teste falhar.
test.afterEach(async ({ request }) => {
    await deletarLivro(request, token, livroId);
});

test("livro criado pela API aparece na listagem", async ({ page }) => {
    await loginPelaTela(page, leitor.email, leitor.senha);

    await expect(page.getByTestId(`livro-titulo-${livroId}`)).toHaveText("Livro de Teste Playwright");
    await expect(page.getByTestId(`livro-disponibilidade-${livroId}`)).toHaveText("Disponível");
});
