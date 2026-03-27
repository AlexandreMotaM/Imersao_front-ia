// // Manipular clique nos perfis
const perfis = document.querySelectorAll('.profile');

perfis.forEach(perfil => {
    perfil.addEventListener('click', (e) => {
        // Pegar dados do perfil clicado
        const nomePerfil = perfil.getAttribute('data-perfil');
        const imagemPerfil = perfil.getAttribute('data-imagem');
        
        // Armazenar no localStorage
        localStorage.setItem('perfilAtivoNome', nomePerfil);
        localStorage.setItem('perfilAtivoImagem', imagemPerfil);
        
        console.log(`Perfil salvo: ${nomePerfil}`);
    });
});