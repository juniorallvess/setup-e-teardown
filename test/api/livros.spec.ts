import{test, expect} from "@playwright/test";
const rota = ("http://localhost:3000/api/livros");
const livro = {
  "id": 1,
  };

  test.describe("livros", () => {
 test("livro disponivél", async ({request}) =>{
    const resposta = await request.get(rota, {data: livro});
    expect(resposta.status()).toBe(200);
    })

});