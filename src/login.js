/* Preciso de uma função capaz de receber duas entradas: Login e Senha. Ela deverá navegar em um lista 
pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.” caso exista um usuário com 
login e senha iguais aos informados. Caso não exista um usuário com login e senha informados, uma mensagem 
dizendo “Usuário não encontrado.” deverá ser exibida. */

const usuarios= [


    {
        login: 'usuario1',
        senha:'123456'

    },

    {
        login: 'usuario2',
        senha:'abcde'

    },

    {
        login: 'usuario3',
        senha:'123abc'

    }

]

export function login(login, senha){
   let encontrado = 'Usuário não encontrado.';

    // Laço
    usuarios.forEach(function(usuario){
        if (usuario.login == login && usuario.senha == senha) {
            encontrado = 'Logado com sucesso.';
        }
    });

    return encontrado;

    

}






