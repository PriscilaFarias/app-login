import { login } from "../src/login.js";
import assert from 'node:assert';

describe('Função de Login', () => {
    it('Deve retornar "Logado com sucesso." para credenciais válidas',() => {
        const resultado = login('usuario1', '123456');
        assert.equal(resultado, 'Logado com sucesso.');
    });

    it('Deve retornar "Usuário não encontrado." para credenciais inválidas', () => {
        const resultado = login('usuario1', 'senhaerrada');
        assert.equal(resultado, 'Usuário não encontrado.');
    });

    it('Deve retornar "Usuário não encontrado." para um usuário inexistente', () => {
        const resultado = login('usuarioInexistente', '123456');
        assert.equal(resultado, 'Usuário não encontrado.');
    }); 
    
    it('Deve retornar "Usuário não encontrado." para um usuário valido e senha incorreta', () => {
        const resultado = login('usuario1', '345676');
        assert.equal(resultado, 'Usuário não encontrado.');
    }); 
    
    
});