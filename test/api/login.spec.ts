
import {test, expect} from "@playwright/test";
const rota = ("http://localhost:3000/api/auth/login");
const admin = {
    email:"admin@biblioteca.com",
    senha:"Admin@123"
};


test.describe("login", () => {
    test("Deve autenticar um usuário com sucesso", async ({request}) =>{
       const resposta = await request.post(rota, {data: admin});
       expect(resposta.status()).toBe(200);
    });
});