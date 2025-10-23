document.addEventListener('DOMContentLoaded', () => {
    // Lógica do formulário de agendamento
    const formAgendamento = document.getElementById('form-agendamento');
    const mensagemAgendamento = document.getElementById('mensagem-agendamento');

    if (formAgendamento) {
        formAgendamento.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão do formulário

            // 1. Coleta os dados do formulário
            const nome = document.getElementById('nome').value;
            const especialidade = document.getElementById('especialidade').value;
            const data = document.getElementById('data').value;

            // 2. Validação simples
            if (!nome || !especialidade || !data) {
                mensagemAgendamento.textContent = 'Por favor, preencha todos os campos obrigatórios.';
                mensagemAgendamento.style.backgroundColor = '#f8d7da'; /* Cor de erro */
                mensagemAgendamento.style.color = '#721c24';
                mensagemAgendamento.style.border = '1px solid #f5c6cb';
                mensagemAgendamento.style.display = 'block';
                return;
            }

            // 3. Processamento (Simulação de envio)
            console.log('Dados do Agendamento:', { nome, especialidade, data });

            // 4. Feedback para o usuário
            mensagemAgendamento.textContent = `Olá, ${nome}! Sua solicitação de consulta para ${especialidade} em ${data} foi recebida. Entraremos em contato para confirmar o horário.`;
            mensagemAgendamento.style.backgroundColor = '#d4edda'; /* Cor de sucesso */
            mensagemAgendamento.style.color = '#155724';
            mensagemAgendamento.style.border = '1px solid #c3e6cb';
            mensagemAgendamento.style.display = 'block';

            // Limpa o formulário após a simulação de envio
            formAgendamento.reset();

            // Oculta a mensagem após alguns segundos
            setTimeout(() => {
                mensagemAgendamento.style.display = 'none';
            }, 7000); // Aumentei o tempo para 7 segundos
        });
    }

    // Lógica do menu responsivo
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('active');
        });

        // Fechar o menu quando um item é clicado (útil em mobile)
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navList.classList.contains('active')) {
                    navList.classList.remove('active');
                }
            });
        });
    }
});