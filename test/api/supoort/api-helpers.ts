import { APIRequestContext, APIResponse, Page, expect } from "@playwright/test";
import { novoLivro } from "./dados";

function autorizacao(token: string) {
    return { Authorization: `Bearer ${token}` };
}

export async function login(request: APIRequestContext, email: string, senha: string): Promise<string> {
    const resposta = await request.post("/api/auth/login", { data: { email, senha } });
    expect(resposta.status()).toBe(200);
    const dados = await resposta.json();
    return dados.token;
}

/** Faz login pela tela e espera chegar na listagem de livros. */
export async function loginPelaTela(page: Page, email: string, senha: string): Promise<void> {
    await page.goto("/login");
    await page.getByTestId("login-email").fill(email);
    await page.getByTestId("login-senha").fill(senha);
    await page.getByTestId("login-submit").click();
    await page.waitForURL("**/livros");
}

// ---------- setup ----------

export async function criarLivro(
    request: APIRequestContext,
    token: string,
    livro: ReturnType<typeof novoLivro>,
): Promise<{ id: number; titulo: string }> {
    const resposta = await request.post("/api/livros", { data: livro, headers: autorizacao(token) });
    expect(resposta.status()).toBe(201);
    return resposta.json();
}

// ---------- teardown ----------

export async function deletarLivro(request: APIRequestContext, token: string, id: number): Promise<APIResponse> {
    const resposta = await request.delete(`/api/livros/${id}`, { headers: autorizacao(token) });
    expect(resposta.status()).toBe(204);
    return resposta;
}

/** Lista (como admin) os empréstimos de um livro: serve para descobrir ids criados pela tela. */
export async function buscarEmprestimosDoLivro(
    request: APIRequestContext,
    token: string,
    livroId: number,
): Promise<{ id: number; livroId: number }[]> {
    const resposta = await request.get("/api/emprestimos", { headers: autorizacao(token) });
    expect(resposta.status()).toBe(200);
    const emprestimos: { id: number; livroId: number }[] = await resposta.json();
    return emprestimos.filter((e) => e.livroId === livroId);
}

export async function deletarEmprestimo(request: APIRequestContext, token: string, id: number): Promise<APIResponse> {
    const resposta = await request.delete(`/api/emprestimos/${id}`, { headers: autorizacao(token) });
    expect(resposta.status()).toBe(204);
    return resposta;
}
