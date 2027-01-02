import type { DemonstracaoProps } from './social/Demonstracao';
import type { DicaRapidaProps } from './social/DicaRapida';
import type { DorSolucaoProps } from './social/DorSolucao';
import type { PerguntaRespostaProps } from './social/PerguntaResposta';

// Pauta do Instagram (spec 19). Preço e dias de teste entram como {preço} e {dias} (RN-03); nada de número inventado (RN-01).
export type Entry =
  | { id: string; template: 'A'; props: DorSolucaoProps }
  | { id: string; template: 'B'; props: DemonstracaoProps }
  | { id: string; template: 'C'; props: DicaRapidaProps }
  | { id: string; template: 'D'; props: PerguntaRespostaProps };

export const pauta: Entry[] = [
  {
    id: 'soc-01-cliente-marca-sozinho',
    template: 'A',
    props: {
      hook: 'Seu cliente marca sozinho. Você só corta.',
      cardTitle: 'Barbearia Exemplo',
      rows: [{ text: 'Corte' }, { text: 'Carlos' }, { time: '15:00', text: 'Sexta' }],
      badge: 'Agendado',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-08-teste-gratis',
    template: 'A',
    props: {
      hook: '{dias} dias grátis, sem cartão',
      cardTitle: 'Sua barbearia no ar',
      rows: [{ text: 'Cadastre os serviços' }, { text: 'Escolha os barbeiros' }, { text: 'Divulgue o seu link' }],
      badge: 'Agenda pronta',
      cta: 'Teste grátis · Link na bio',
    },
  },
  {
    id: 'soc-03-sem-conflito',
    template: 'B',
    props: { hook: 'Dois clientes, mesmo horário? Não aqui.', cta: 'Link na bio' },
  },
  {
    id: 'soc-10-tres-erros',
    template: 'C',
    props: {
      title: '3 erros que esvaziam a agenda',
      tips: ['Marcar horário só por mensagem, sem registro', 'Não avisar o cliente antes do horário', 'Não divulgar o link de agendamento'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-06-precisa-baixar-app',
    template: 'D',
    props: {
      question: 'Meu cliente precisa baixar app?',
      answer: 'Não. Ele abre o seu link, escolhe o horário e informa nome e telefone.',
      detail: 'Sem app e sem criar conta.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-07-cobra-por-barbeiro',
    template: 'D',
    props: {
      question: 'Cobra por barbeiro ou por agendamento?',
      answer: 'Não. São {preço} por mês para a barbearia inteira.',
      detail: 'Barbeiros e agendamentos ilimitados.',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-11-cliente-volta',
    template: 'C',
    props: {
      title: '3 jeitos de fazer o cliente voltar',
      tips: ['Lembre o nome e o corte de cada cliente', 'Chame o cliente quando abrir uma vaga', 'Deixe o próximo horário marcado antes dele sair'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-12-reduzir-faltas',
    template: 'D',
    props: {
      question: 'Como diminuir as faltas na agenda?',
      answer: 'Confirme o horário um dia antes e facilite a remarcação.',
      detail: 'Quem remarca rápido não some.',
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-13-chega-de-caderno',
    template: 'A',
    props: {
      hook: 'Chega de agenda no caderno',
      cardTitle: 'Barbearia Exemplo',
      rows: [{ text: 'Barba' }, { text: 'Rafael' }, { time: '10:30', text: 'Sábado' }],
      badge: 'Agendado',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-14-nota-cliente',
    template: 'C',
    props: {
      title: '3 coisas que o cliente nota na barbearia',
      tips: ['Atendimento no horário marcado', 'Ambiente limpo e organizado', 'Preço combinado antes do corte'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-15-divulgar-link',
    template: 'D',
    props: {
      question: 'Vale divulgar o link no Instagram?',
      answer: 'Vale. Deixe na bio e fixe um post explicando como marcar.',
      detail: 'Quanto menos passos, mais clientes marcam.',
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-16-sem-app-sem-cadastro',
    template: 'A',
    props: {
      hook: 'Sem app e sem cadastro: só o link',
      cardTitle: 'Agendamento pelo link',
      rows: [{ text: 'Nome' }, { text: 'Telefone' }, { time: '14:00', text: 'Quinta' }],
      badge: 'Horário reservado',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-17-whatsapp-dicas',
    template: 'C',
    props: {
      title: '3 jeitos de usar bem o WhatsApp na barbearia',
      tips: ['Tenha um número só da barbearia', 'Responda rápido, mesmo que seja um "já te falo"', 'Confirme o horário um dia antes'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-18-ia-so-com-o-sim',
    template: 'D',
    props: {
      question: 'O assistente de IA marca horário sozinho?',
      answer: 'Só depois do sim do cliente. Você liga e desliga quando quiser.',
      detail: 'Ele vem desligado até você ativar.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-19-lembrete-whatsapp',
    template: 'A',
    props: {
      hook: 'Cliente responde o lembrete e pronto',
      cardTitle: 'Lembrete no WhatsApp',
      rows: [{ text: 'Lembrete enviado' }, { text: 'Cliente: "pode confirmar"' }, { time: '15:00', text: 'Amanhã' }],
      badge: 'Confirmado',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-20-agenda-organizada',
    template: 'C',
    props: {
      title: '3 hábitos para a agenda não virar bagunça',
      tips: ['Defina o horário de almoço e folga', 'Combine o tempo de cada serviço', 'Revise a agenda do dia seguinte'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-21-cliente-cancela-sozinho',
    template: 'D',
    props: {
      question: 'O cliente pode cancelar sozinho?',
      answer: 'Pode, pelo link da barbearia. E você é avisado.',
      detail: 'O horário volta a ficar livre.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-22-bloqueia-almoco',
    template: 'A',
    props: {
      hook: 'Bloqueie almoço e folga em segundos',
      cardTitle: 'Agenda do dono',
      rows: [{ text: 'Almoço' }, { text: 'Folga' }, { time: '12:00', text: 'Bloqueado' }],
      badge: 'Horário bloqueado',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-23-sabado-cheio',
    template: 'C',
    props: {
      title: '3 dicas para o dia de agenda cheia',
      tips: ['Confirme os horários na véspera', 'Deixe uma folga entre os cortes', 'Chame quem está na espera se vagar'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-24-agenda-whatsapp-site',
    template: 'D',
    props: {
      question: 'WhatsApp e site têm agendas separadas?',
      answer: 'Não. A agenda do WhatsApp é a mesma do site.',
      detail: 'Dois clientes nunca ficam no mesmo horário.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-25-caixa-de-conversas',
    template: 'A',
    props: {
      hook: 'Responda o WhatsApp sem pegar o celular',
      cardTitle: 'Caixa de conversas',
      rows: [{ text: 'Mensagem recebida' }, { text: 'Equipe responde no painel' }, { time: '16:00', text: 'Horário marcado' }],
      badge: 'Respondido',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-26-cliente-novo',
    template: 'C',
    props: {
      title: '3 jeitos de acolher cliente novo',
      tips: ['Pergunte como ele gosta do corte', 'Explique como marcar o próximo', 'Anote o que ele pediu para a volta'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-27-link-proprio',
    template: 'D',
    props: {
      question: 'Cada barbearia tem seu link?',
      answer: 'Sim. Cada barbearia tem o seu próprio link.',
      detail: 'Ex.: suabarbearia.cadeiravip.com.br',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-28-ia-sugere-horario',
    template: 'A',
    props: {
      hook: 'Assistente de IA sugere barbeiro e horário livre',
      cardTitle: 'Conversa no WhatsApp',
      rows: [{ text: 'Cliente pede um horário' }, { text: 'Assistente sugere barbeiro e horário' }, { time: '15:00', text: 'Marca só após o sim' }],
      badge: 'Só marca com o sim',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-29-semana-organizada',
    template: 'C',
    props: {
      title: '3 jeitos de organizar a semana',
      tips: ['Defina as folgas com antecedência', 'Bloqueie o horário do almoço', 'Veja a agenda de amanhã hoje à noite'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-30-fim-do-teste',
    template: 'D',
    props: {
      question: 'E se o teste grátis acabar?',
      answer: 'Nada é apagado. Ao assinar, tudo volta.',
      detail: 'Sem cartão para começar o teste.',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-31-ia-passa-equipe',
    template: 'A',
    props: {
      hook: 'Assistente de IA passa a conversa para a equipe',
      cardTitle: 'Conversa no WhatsApp',
      rows: [{ text: 'Cliente manda uma dúvida' }, { text: 'Assistente não entende' }, { text: 'Equipe assume a conversa' }],
      badge: 'Com a equipe',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-32-cliente-atrasado',
    template: 'C',
    props: {
      title: '3 jeitos de lidar com atraso',
      tips: ['Combine a tolerância de atraso antes', 'Avise o próximo se alguém atrasar', 'Ajuste a agenda sem correria'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-33-desligar-assistente',
    template: 'D',
    props: {
      question: 'Posso desligar o assistente de IA?',
      answer: 'Sim. O dono liga e desliga quando quiser.',
      detail: 'Ele já vem desligado.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-34-ensine-assistente',
    template: 'A',
    props: {
      hook: 'Ensine o assistente de IA o que ele pode dizer',
      cardTitle: 'Assistente de IA',
      rows: [{ text: 'Dono ensina o que ele pode dizer' }, { text: 'Dono testa antes de ligar' }, { text: 'Liga e desliga quando quiser' }],
      badge: 'Você no controle',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-35-cuidados-preco',
    template: 'C',
    props: {
      title: '3 cuidados ao definir seus preços',
      tips: ['Conheça o seu custo por atendimento', 'Valorize o tempo de cada serviço', 'Deixe a tabela clara para o cliente'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-36-todos-barbeiros',
    template: 'D',
    props: {
      question: 'Posso cadastrar todos os barbeiros?',
      answer: 'Sim. Barbeiros e agendamentos ilimitados.',
      detail: '{preço} por mês para a barbearia inteira.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-37-remarcar-whatsapp',
    template: 'A',
    props: {
      hook: 'Cliente remarca pelo WhatsApp',
      cardTitle: 'Lembrete do horário',
      rows: [{ text: 'Cliente recebe o lembrete' }, { text: 'Responde para remarcar' }, { text: 'Ou confirma, ou cancela' }],
      badge: 'Pelo WhatsApp',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-38-intervalo-clientes',
    template: 'C',
    props: {
      title: '3 jeitos de usar o intervalo',
      tips: ['Deixe a cadeira pronta pro próximo', 'Responda as mensagens pendentes', 'Respire um minuto antes de seguir'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-39-cliente-ligar',
    template: 'D',
    props: {
      question: 'Cliente precisa ligar para marcar?',
      answer: 'Não. Ele marca pelo link da barbearia.',
      detail: 'Informa só nome e telefone.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-40-dono-avisado-cancelamento',
    template: 'A',
    props: {
      hook: 'Cliente cancelou? Você é avisado',
      cardTitle: 'Cancelamento pelo link',
      rows: [{ text: 'Cliente abre o link' }, { text: 'Cancela sozinho' }, { text: 'Dono é avisado' }],
      badge: 'Você sempre sabe',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-41-fechar-o-dia',
    template: 'C',
    props: {
      title: '3 hábitos para fechar o dia',
      tips: ['Confira a agenda de amanhã', 'Deixe o espaço limpo e arrumado', 'Anote o que pode melhorar'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-42-assistente-vem-desligado',
    template: 'D',
    props: {
      question: 'O assistente de IA já vem ligado?',
      answer: 'Não. Ele vem desligado e você liga quando quiser.',
      detail: 'Opcional no WhatsApp.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-43-teste-antes-de-ligar',
    template: 'A',
    props: {
      hook: 'Teste o assistente antes de ligar',
      cardTitle: 'Assistente de IA',
      rows: [{ text: 'Você ensina o que ele diz' }, { text: 'Testa a conversa' }, { text: 'Liga quando quiser' }],
      badge: 'Você no controle',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-44-segunda-feira',
    template: 'C',
    props: {
      title: '3 dicas para começar bem a segunda',
      tips: ['Confira a agenda logo cedo', 'Responda as mensagens da manhã', 'Confira se o link na bio funciona'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-45-caixa-opcional',
    template: 'D',
    props: {
      question: 'Preciso usar a caixa de conversas?',
      answer: 'Não é obrigatória. O dono liga quando quiser.',
      detail: 'A equipe responde sem pegar o celular.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-46-do-link-ao-horario',
    template: 'A',
    props: {
      hook: 'Do link da bio ao horário marcado',
      cardTitle: 'Link da barbearia',
      rows: [{ text: 'Cliente abre o link da bio' }, { text: 'Escolhe um horário livre' }, { text: 'Informa nome e telefone' }],
      badge: 'Sem app e sem conta',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-47-pedir-indicacao',
    template: 'C',
    props: {
      title: '3 jeitos de pedir indicação',
      tips: ['Peça no fim do corte, com calma', 'Agradeça quem já indicou alguém', 'Deixe o link da barbearia à mão'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-48-horario-vago',
    template: 'D',
    props: {
      question: 'O que fazer com horário vago?',
      answer: 'Avise no Instagram e mande o link para quem pede horário.',
      detail: 'O cliente marca sozinho, sem baixar app.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-49-whatsapp-na-agenda',
    template: 'A',
    props: {
      hook: 'Marcou pelo WhatsApp, entrou na agenda',
      cardTitle: 'Agenda da barbearia',
      rows: [{ text: 'Cliente marca pelo WhatsApp' }, { text: 'O horário entra na agenda' }, { text: 'O site mostra a mesma agenda' }],
      badge: 'Uma agenda só',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-50-reputacao',
    template: 'C',
    props: {
      title: '3 jeitos de cuidar da reputação',
      tips: ['Capriche no acabamento final', 'Pergunte se o cliente gostou', 'Responda as mensagens com educação'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-51-limite-agendamentos',
    template: 'D',
    props: {
      question: 'Tem limite de agendamentos?',
      answer: 'Não. Barbeiros e agendamentos são ilimitados.',
      detail: '{preço} por mês para a barbearia inteira.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-52-agenda-toma-o-dia',
    template: 'A',
    props: {
      hook: 'A agenda toma o seu dia?',
      cardTitle: 'Agenda da barbearia',
      rows: [{ text: 'Marcar horário por mensagem' }, { text: 'Conferir conflito no caderno' }, { text: 'Avisar cancelamento um por um' }],
      badge: 'Tudo no link da barbearia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-53-fim-de-ano',
    template: 'C',
    props: {
      title: '3 dicas para o movimento de fim de ano',
      tips: ['Abra horários extras com antecedência', 'Avise os clientes pelo Instagram', 'Confirme os horários na véspera'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-54-cliente-sem-pratica',
    template: 'D',
    props: {
      question: 'Cliente sem prática com celular marca?',
      answer: 'Marca. Abre o link, informa nome e telefone e escolhe o horário.',
      detail: 'Sem baixar app e sem criar conta.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-55-dia-corrido',
    template: 'A',
    props: {
      hook: 'Dia corrido sem perder o controle',
      cardTitle: 'Agenda da barbearia',
      rows: [{ text: 'Cliente marca pelo link sozinho' }, { text: 'Sem dois clientes no mesmo horário' }, { text: 'Você bloqueia pausa em segundos' }],
      badge: 'Tudo no link da barbearia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-56-estoque',
    template: 'C',
    props: {
      title: '3 jeitos de cuidar do estoque',
      tips: ['Anote o que acabou na hora', 'Separe o que mais sai', 'Confira o estoque toda semana'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-57-desmarca-em-cima-da-hora',
    template: 'D',
    props: {
      question: 'Cliente desmarca em cima da hora?',
      answer: 'Deixe o cancelamento fácil: ele cancela pelo link e você é avisado.',
      detail: 'Sem ligação e sem mensagem solta.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-58-barbearia-pequena',
    template: 'A',
    props: {
      hook: 'Barbearia pequena, agenda organizada',
      cardTitle: 'Agenda da barbearia',
      rows: [{ text: 'Link próprio para a bio' }, { text: 'WhatsApp e site, mesma agenda' }, { text: 'Barbeiros ilimitados' }],
      badge: 'Tudo no link da barbearia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-59-mostrar-trabalho',
    template: 'C',
    props: {
      title: '3 jeitos de mostrar seu trabalho',
      tips: ['Poste o antes e depois do corte', 'Peça licença ao cliente para postar', 'Fixe seus melhores cortes no perfil'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-60-horario-encaixe',
    template: 'D',
    props: {
      question: 'Vale ter horário de encaixe?',
      answer: 'Vale. Deixe um horário livre por dia para imprevistos e cliente de última hora.',
      detail: 'O que você não for atender, bloqueie na agenda.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-61-dono-no-controle',
    template: 'A',
    props: {
      hook: 'Dono no controle da agenda',
      cardTitle: 'Agenda da barbearia',
      rows: [{ text: 'Você bloqueia almoço e folga' }, { text: 'Cliente cancela e você é avisado' }, { text: 'WhatsApp e site, mesma agenda' }],
      badge: 'Tudo no link da barbearia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-62-ambiente',
    template: 'C',
    props: {
      title: '3 cuidados com o ambiente',
      tips: ['Deixe a bancada sempre organizada', 'Higienize as ferramentas a cada cliente', 'Cuide da espera: cadeira e música boa'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-63-desconto-fiel',
    template: 'D',
    props: {
      question: 'Vale dar desconto a cliente fiel?',
      answer: 'Pode valer. Defina uma regra simples e igual para todos antes de oferecer.',
      detail: 'Faça a conta antes de prometer qualquer desconto.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-64-agenda-conversando',
    template: 'A',
    props: {
      hook: 'Cliente agenda conversando no WhatsApp',
      cardTitle: 'Assistente de IA (opcional)',
      rows: [{ text: 'Cliente conversa no WhatsApp' }, { text: 'Sugere barbeiro e horário livre' }, { text: 'Só marca depois do "sim"' }],
      badge: 'Você liga e desliga quando quiser',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-65-equipe-alinhada',
    template: 'C',
    props: {
      title: '3 hábitos para equipe alinhada',
      tips: ['Combine as regras de atendimento', 'Divida a agenda de cada barbeiro', 'Converse rápido antes de abrir'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-66-mensagem-aniversario',
    template: 'D',
    props: {
      question: 'Vale mandar parabéns ao cliente?',
      answer: 'Vale. Uma mensagem simples no aniversário lembra o cliente de você.',
      detail: 'Seja breve e sincero, sem exagero.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-67-teste-sem-cartao',
    template: 'A',
    props: {
      hook: 'Teste sem cartão, nada se perde',
      cardTitle: 'Teste grátis',
      rows: [{ text: '{dias} dias grátis, sem cartão' }, { text: 'Se acabar, nada é apagado' }, { text: 'Ao assinar, tudo volta' }],
      badge: 'Comece quando quiser',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-68-evoluir-barbeiro',
    template: 'C',
    props: {
      title: '3 jeitos de evoluir como barbeiro',
      tips: ['Assista a cortes de outros profissionais', 'Treine técnica nova em horário calmo', 'Peça a opinião do cliente sobre o corte'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-69-so-hora-marcada',
    template: 'D',
    props: {
      question: 'Posso atender só com hora marcada?',
      answer: 'Pode. Hora marcada evita fila e deixa o seu dia mais previsível.',
      detail: 'Escolha o que combina com a sua barbearia.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-70-nome-e-telefone',
    template: 'A',
    props: {
      hook: 'Nome e telefone, horário marcado',
      cardTitle: 'Marcar pelo link',
      rows: [{ text: 'Cliente abre o link da barbearia' }, { text: 'Informa nome e telefone' }, { text: 'Sem baixar app, sem criar conta' }],
      badge: 'Simples para o cliente',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-71-cuidar-ferramentas',
    template: 'C',
    props: {
      title: '3 cuidados com as ferramentas',
      tips: ['Higienize tudo a cada cliente', 'Deixe as lâminas sempre afiadas', 'Guarde cada item no seu lugar'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-72-combo-servicos',
    template: 'D',
    props: {
      question: 'Vale oferecer combo de serviços?',
      answer: 'Vale. Juntar corte e barba facilita a escolha do cliente.',
      detail: 'Deixe o combo claro na hora de marcar.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-73-do-agendamento-ao-lembrete',
    template: 'A',
    props: {
      hook: 'Do agendamento ao lembrete',
      cardTitle: 'Cliente atendido',
      rows: [{ text: 'Marca pelo link da barbearia' }, { text: 'Recebe lembrete no WhatsApp' }, { text: 'Confirma, remarca ou cancela' }],
      badge: 'Tudo na mesma agenda',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-74-agradecer-cliente',
    template: 'C',
    props: {
      title: '3 jeitos de agradecer o cliente',
      tips: ['Agradeça pelo nome ao final', 'Convide para voltar em breve', 'Cuide do último minuto do atendimento'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-75-tempo-por-servico',
    template: 'D',
    props: {
      question: 'Como definir o tempo de cada serviço?',
      answer: 'Cronometre uns atendimentos e deixe uma folga entre eles.',
      detail: 'Tempo realista evita atraso na agenda.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-76-marcar-sem-mensagem',
    template: 'A',
    props: {
      hook: 'Marcar sem mandar mensagem',
      cardTitle: 'Link da barbearia',
      rows: [{ text: 'Cliente abre o link' }, { text: 'Informa nome e telefone' }, { text: 'Horário marcado na agenda' }],
      badge: 'Sem baixar app',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-77-cliente-com-pressa',
    template: 'C',
    props: {
      title: '3 jeitos de atender o cliente com pressa',
      tips: ['Pergunte quanto tempo ele tem', 'Sugira o serviço mais rápido', 'Combine já o próximo horário'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-78-horario-domingo',
    template: 'D',
    props: {
      question: 'Vale abrir horários aos domingos?',
      answer: 'Depende do seu movimento. Teste e veja se a agenda enche.',
      detail: 'Abra poucos horários no começo.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-79-agenda-pronta',
    template: 'A',
    props: {
      hook: 'Abra a barbearia com a agenda pronta',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Clientes marcam pelo link' }, { text: 'WhatsApp e site, mesma agenda' }, { text: 'Nunca dois no mesmo horário' }],
      badge: 'Agenda sempre organizada',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-80-divulgar-promocao',
    template: 'C',
    props: {
      title: '3 jeitos de divulgar uma promoção',
      tips: ['Avise nos stories e na bio', 'Diga até quando vale', 'Mostre o resultado do serviço'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-81-pedir-sinal',
    template: 'D',
    props: {
      question: 'Vale pedir sinal para marcar horário?',
      answer: 'Pode ajudar contra faltas, mas explique a regra antes de cobrar.',
      detail: 'Regra clara evita atrito com o cliente.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-82-dezembro-cheio',
    template: 'A',
    props: {
      hook: 'Dezembro cheio, agenda sem confusão',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Clientes marcam pelo link' }, { text: 'Cancelou? Você é avisado' }, { text: 'Nunca dois no mesmo horário' }],
      badge: 'Sem baixar app',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-83-controlar-caixa',
    template: 'C',
    props: {
      title: '3 hábitos para controlar o caixa',
      tips: ['Anote toda entrada e saída', 'Separe o dinheiro da barbearia', 'Revise os gastos toda semana'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-84-resposta-fora-horario',
    template: 'D',
    props: {
      question: 'Vale responder mensagem fora do expediente?',
      answer: 'Combine um horário de resposta e avise seus clientes.',
      detail: 'Assim você descansa sem deixar ninguém no vácuo.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-85-mais-tempo-cadeira',
    template: 'A',
    props: {
      hook: 'Menos tempo no celular, mais tempo na cadeira',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Lembrete pelo WhatsApp' }, { text: 'Cancelou? Você é avisado' }],
      badge: 'Agenda sempre organizada',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-86-metas-do-mes',
    template: 'C',
    props: {
      title: '3 jeitos de planejar as metas do mês',
      tips: ['Defina uma meta simples', 'Acompanhe toda semana', 'Comemore com a equipe'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-87-perfil-da-barbearia',
    template: 'D',
    props: {
      question: 'Vale ter um perfil só da barbearia?',
      answer: 'Vale. Separa o pessoal do profissional e deixa o link na bio.',
      detail: 'Fica fácil o cliente achar e marcar.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-88-folga-sem-mensagem',
    template: 'A',
    props: {
      hook: 'Sua folga sem mensagem de cliente',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Bloqueie a folga na agenda' }, { text: 'Cliente marca pelo link' }, { text: 'Nunca dois no mesmo horário' }],
      badge: 'Sem baixar app',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-89-cliente-indeciso',
    template: 'C',
    props: {
      title: '3 dicas para atender cliente indeciso',
      tips: ['Pergunte o que ele gosta', 'Mostre fotos de cortes seus', 'Sugira, sem empurrar'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-90-aviso-feriado',
    template: 'D',
    props: {
      question: 'Como avisar o cliente de um feriado?',
      answer: 'Avise cedo no perfil e bloqueie a folga na agenda.',
      detail: 'Assim ninguém marca em dia fechado.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-91-voce-corta',
    template: 'A',
    props: {
      hook: 'Você corta, a agenda se organiza',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Lembrete vai pelo WhatsApp' }, { text: 'Nunca dois no mesmo horário' }],
      badge: 'Sem baixar app',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-92-barbeiro-novo-equipe',
    template: 'C',
    props: {
      title: '3 dicas para receber barbeiro novo',
      tips: ['Apresente a rotina da casa', 'Combine como tratar o cliente', 'Peça opinião nas primeiras semanas'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-93-cliente-chegou-cedo',
    template: 'D',
    props: {
      question: 'Cliente chegou cedo, e agora?',
      answer: 'Avise quanto falta para a vez dele e mantenha a agenda no ritmo.',
      detail: 'Ele espera sabendo o que esperar.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-94-equipe-mesma-agenda',
    template: 'A',
    props: {
      hook: 'Toda a equipe na mesma agenda',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Barbeiros ilimitados' }, { text: 'Agendamentos ilimitados' }, { text: 'Nunca dois no mesmo horário' }],
      badge: 'Barbearia inteira',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-95-cliente-reclama',
    template: 'C',
    props: {
      title: '3 jeitos de lidar com cliente que reclama',
      tips: ['Ouça até o fim, sem interromper', 'Reconheça o problema com calma', 'Ofereça uma solução justa'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-96-sorteio-instagram',
    template: 'D',
    props: {
      question: 'Vale fazer sorteio no Instagram?',
      answer: 'Vale, se o prêmio for da barbearia e a regra for simples.',
      detail: 'Assim atrai quem realmente quer cortar com você.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-97-comece-o-ano',
    template: 'A',
    props: {
      hook: 'Comece o ano com a agenda pronta',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Link próprio para a bio' }, { text: 'Cliente marca sem baixar app' }, { text: 'Lembrete pelo WhatsApp' }],
      badge: 'Sem criar conta',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-98-vender-produtos',
    template: 'C',
    props: {
      title: '3 jeitos de vender produtos na barbearia',
      tips: ['Exponha onde o cliente vê', 'Use o que você mesmo recomenda', 'Explique para que serve cada um'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-99-frequencia-posts',
    template: 'D',
    props: {
      question: 'Quantas vezes devo postar por semana?',
      answer: 'Escolha um ritmo que você consegue manter. Constância vale mais que volume.',
      detail: 'Perfil ativo passa confiança.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-100-menos-recado',
    template: 'A',
    props: {
      hook: 'Menos recado, mais corte',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Lembrete vai pelo WhatsApp' }, { text: 'Cancelou? Você é avisado' }],
      badge: 'Sem baixar app',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-101-cansaco-fim-do-dia',
    template: 'C',
    props: {
      title: '3 jeitos de evitar o cansaço no fim do dia',
      tips: ['Faça pausas curtas entre clientes', 'Beba água ao longo do dia', 'Alongue ombros e costas'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-102-cliente-pede-desconto',
    template: 'D',
    props: {
      question: 'Cliente pediu desconto. E agora?',
      answer: 'Explique o valor do serviço com calma e ofereça outra opção.',
      detail: 'Sem brigar pelo preço, sem perder o cliente.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-103-folga-fim-de-ano',
    template: 'A',
    props: {
      hook: 'Folga de fim de ano sem confusão',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Bloqueie almoço e folga' }, { text: 'Cliente marca pelo link' }, { text: 'Lembrete pelo WhatsApp' }],
      badge: 'Em segundos',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-104-apresentacao-barbeiro',
    template: 'C',
    props: {
      title: '3 cuidados com a sua apresentação',
      tips: ['Roupa limpa e confortável', 'Barba e cabelo bem cuidados', 'Capa e avental sempre limpos'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-105-musica-na-barbearia',
    template: 'D',
    props: {
      question: 'Vale ter música na barbearia?',
      answer: 'Vale, em volume baixo para a conversa fluir. Pergunte o gosto do cliente.',
      detail: 'O ambiente faz parte do atendimento.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-106-cada-um-no-seu-horario',
    template: 'A',
    props: {
      hook: 'Cada cliente no seu horário',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Dois no mesmo horário? Não' }, { text: 'WhatsApp e site, mesma agenda' }],
      badge: 'Sem conflito',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-107-atender-crianca',
    template: 'C',
    props: {
      title: '3 dicas para atender criança',
      tips: ['Explique cada passo com calma', 'Deixe o responsável por perto', 'Mostre o resultado no espelho'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-108-corte-gratis-divulgar',
    template: 'D',
    props: {
      question: 'Vale dar corte grátis para divulgar?',
      answer: 'Pode valer em ação pontual, com regra clara. Evite virar hábito.',
      detail: 'Defina antes quem, quando e quantos.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-109-semana-agenda-no-lugar',
    template: 'A',
    props: {
      hook: 'Semana começa com a agenda no lugar',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Lembrete pelo WhatsApp' }, { text: 'Cliente cancela sozinho' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-110-cliente-de-barba',
    template: 'C',
    props: {
      title: '3 dicas para atender cliente de barba',
      tips: ['Pergunte o estilo antes de começar', 'Alinhe o desenho com calma', 'Finalize com toalha quente'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-111-enquete-stories',
    template: 'D',
    props: {
      question: 'Vale fazer enquete nos stories?',
      answer: 'Vale. Pergunte estilos ou horários preferidos e use as respostas.',
      detail: 'O cliente se sente ouvido.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-112-natal-agenda-controle',
    template: 'A',
    props: {
      hook: 'Natal chegando, agenda sob controle',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Bloqueie folga em segundos' }, { text: 'Cliente cancela, você é avisado' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-113-cabelo-cacheado',
    template: 'C',
    props: {
      title: '3 dicas para atender cabelo cacheado',
      tips: ['Converse antes sobre o resultado', 'Respeite o formato natural do fio', 'Ensine a manter o corte em casa'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-114-cardapio-servicos',
    template: 'D',
    props: {
      question: 'Vale ter um cardápio de serviços?',
      answer: 'Vale. O cliente já sabe o que você oferece e chega com menos dúvida.',
      detail: 'Mantenha simples e atualizado.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-115-barbeiro-solo',
    template: 'A',
    props: {
      hook: 'Atende sozinho? A agenda ajuda',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link' }, { text: 'Bloqueie almoço e folga' }, { text: 'Lembrete pelo WhatsApp' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-116-so-aparar',
    template: 'C',
    props: {
      title: '3 dicas para cliente que só quer aparar',
      tips: ['Pergunte quanto pode sair', 'Mostre o tamanho antes de cortar', 'Confirme o resultado no espelho'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-117-cartao-de-visita',
    template: 'D',
    props: {
      question: 'Vale ter cartão de visita?',
      answer: 'Vale. Ajuda o cliente a lembrar de você e a indicar a barbearia.',
      detail: 'Coloque nele o link da sua bio.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-118-natal-sem-duplicidade',
    template: 'A',
    props: {
      hook: 'Véspera de Natal, sem horário duplicado',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Sem dois clientes no mesmo horário' }, { text: 'WhatsApp e site, mesma agenda' }, { text: 'Bloqueie folga em segundos' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-119-pai-e-filho',
    template: 'C',
    props: {
      title: '3 dicas para atender pai e filho',
      tips: ['Combine os dois horários seguidos', 'Pergunte o corte de cada um', 'Ofereça o próximo horário no fim'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-120-mensagem-natal',
    template: 'D',
    props: {
      question: 'Vale mandar feliz Natal aos clientes?',
      answer: 'Vale. Uma mensagem simples mostra cuidado e o cliente lembra de você.',
      detail: 'Curta e sem pedir nada em troca.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-121-folga-sem-furo',
    template: 'A',
    props: {
      hook: 'Folga sem furo na agenda',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Bloqueie folga em segundos' }, { text: 'Sem dois clientes no mesmo horário' }, { text: 'Cliente cancela sozinho pelo link' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-122-postura-trabalho',
    template: 'C',
    props: {
      title: '3 cuidados com a sua postura',
      tips: ['Ajuste a altura da cadeira', 'Faça pausas curtas entre clientes', 'Alongue os ombros no fim do dia'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-123-responder-comentarios',
    template: 'D',
    props: {
      question: 'Vale responder comentários no Instagram?',
      answer: 'Vale. Responder mostra que a barbearia é presente e cuida do cliente.',
      detail: 'Agradeça e convide para marcar pelo link.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-124-feche-o-ano',
    template: 'A',
    props: {
      hook: 'Feche o ano com a agenda organizada',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link da barbearia' }, { text: 'Lembrete do horário pelo WhatsApp' }, { text: 'Cancelou? O dono é avisado' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-125-bancada-organizada',
    template: 'C',
    props: {
      title: '3 jeitos de organizar a bancada',
      tips: ['Deixe à mão só o que vai usar', 'Guarde cada ferramenta no seu lugar', 'Limpe a bancada entre clientes'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-126-agua-cafe',
    template: 'D',
    props: {
      question: 'Vale oferecer água ou café ao cliente?',
      answer: 'Vale. Um gesto simples deixa a espera mais agradável e o cliente percebe.',
      detail: 'Pequeno cuidado, boa lembrança.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-127-virada-sem-esquecer',
    template: 'A',
    props: {
      hook: 'Virada do ano sem horário esquecido',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link da barbearia' }, { text: 'Lembrete do horário pelo WhatsApp' }, { text: 'Todos os horários numa só agenda' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-128-conversa-no-corte',
    template: 'C',
    props: {
      title: '3 dicas para conversar durante o corte',
      tips: ['Pergunte como ele quer o corte', 'Respeite quem prefere silêncio', 'Evite assuntos que geram discussão'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-129-uniforme',
    template: 'D',
    props: {
      question: 'Vale ter uniforme na barbearia?',
      answer: 'Vale. Um visual padronizado passa profissionalismo e deixa a equipe alinhada.',
      detail: 'Escolha algo confortável para o dia todo.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-130-endereco-na-bio',
    template: 'A',
    props: {
      hook: 'Seu endereço próprio na bio do Instagram',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Link próprio da sua barbearia' }, { text: 'Cliente informa nome e telefone' }, { text: 'Sem dois clientes no mesmo horário' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-131-cliente-idoso',
    template: 'C',
    props: {
      title: '3 dicas para atender cliente idoso',
      tips: ['Fale com calma e sem pressa', 'Pergunte se o conforto está bom', 'Ajude a sentar e levantar da cadeira'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-132-iluminacao',
    template: 'D',
    props: {
      question: 'Vale cuidar da iluminação da barbearia?',
      answer: 'Vale. Boa luz ajuda no acabamento do corte e deixa o ambiente mais agradável.',
      detail: 'Luz boa também ajuda nas fotos do seu trabalho.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-133-barbearia-nova',
    template: 'A',
    props: {
      hook: 'Barbearia nova, agenda organizada desde o dia um',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Link próprio da sua barbearia' }, { text: 'Teste de {dias} dias, sem cartão' }, { text: 'Barbeiros e agendamentos ilimitados' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-134-cliente-timido',
    template: 'C',
    props: {
      title: '3 dicas para atender cliente tímido',
      tips: ['Cumprimente com um sorriso simples', 'Pergunte só o necessário sobre o corte', 'Deixe a conversa seguir o ritmo dele'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-135-parceria-bairro',
    template: 'D',
    props: {
      question: 'Vale fazer parceria com comércio do bairro?',
      answer: 'Vale. Uma parceria simples divulga os dois negócios e aproxima gente da região.',
      detail: 'Combine algo justo para os dois lados.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-136-promocao-sem-choque',
    template: 'A',
    props: {
      hook: 'Dia de promoção, horários sem choque',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link da barbearia' }, { text: 'Sem dois clientes no mesmo horário' }, { text: 'Lembrete do horário pelo WhatsApp' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-137-cabelo-longo',
    template: 'C',
    props: {
      title: '3 dicas para atender cabelo longo',
      tips: ['Confirme o quanto ele quer tirar', 'Penteie com calma antes de cortar', 'Mostre o resultado por todos os ângulos'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-138-wifi-cliente',
    template: 'D',
    props: {
      question: 'Vale ter Wi-Fi para o cliente?',
      answer: 'Vale. Com internet livre, a espera passa mais leve e o cliente fica à vontade.',
      detail: 'Deixe a senha à vista, em um cantinho visível.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-139-agenda-2027',
    template: 'A',
    props: {
      hook: 'Comece 2027 com a agenda online',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link, sem app' }, { text: 'Teste de {dias} dias, sem cartão' }, { text: 'Lembrete do horário pelo WhatsApp' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-140-foto-referencia',
    template: 'C',
    props: {
      title: '3 dicas para cliente com foto de referência',
      tips: ['Olhe a foto e confirme o que ele gostou', 'Explique o que cabe no cabelo dele', 'Combine o resultado antes de começar'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-141-balanco-do-ano',
    template: 'D',
    props: {
      question: 'Vale fazer um balanço do ano?',
      answer: 'Vale. Veja o que funcionou, o que cansou e escolha uma meta simples para o ano novo.',
      detail: 'Anote em um papel e deixe à vista.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-142-ano-novo-sem-bagunca',
    template: 'A',
    props: {
      hook: 'Ano novo, agenda sem bagunça',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link da barbearia' }, { text: 'Cliente cancela sozinho pelo link' }, { text: 'Você bloqueia almoço e folga' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-143-mudar-visual',
    template: 'C',
    props: {
      title: '3 dicas para cliente que quer mudar o visual',
      tips: ['Pergunte o que ele quer mudar', 'Explique o que combina com o rosto', 'Sugira mudar aos poucos se ele hesitar'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-144-dia-calmo',
    template: 'D',
    props: {
      question: 'Vale reservar um dia calmo na semana?',
      answer: 'Vale. Um dia com menos clientes dá tempo de organizar, descansar e estudar novas técnicas.',
      detail: 'Escolha o dia mais fraco e bloqueie na agenda.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-145-primeiro-dia-sem-choque',
    template: 'A',
    props: {
      hook: 'Primeiro dia do ano, horário sem choque',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca pelo link da barbearia' }, { text: 'Dois clientes no mesmo horário? Não' }, { text: 'Lembrete do horário pelo WhatsApp' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
  {
    id: 'soc-146-dia-de-chuva',
    template: 'C',
    props: {
      title: '3 dicas para o dia de chuva',
      tips: ['Confirme o horário com cada cliente', 'Use o tempo livre para organizar', 'Divulgue os horários vagos do dia'],
      cta: 'Siga para mais dicas',
    },
  },
  {
    id: 'soc-147-formas-pagamento',
    template: 'D',
    props: {
      question: 'Vale aceitar várias formas de pagamento?',
      answer: 'Vale. Quanto mais formas de pagar, menos cliente sai sem fechar o atendimento.',
      detail: 'Avise as opções na bio e no balcão.',
      cta: 'Link na bio',
    },
  },
  {
    id: 'soc-148-link-trabalha-por-voce',
    template: 'A',
    props: {
      hook: 'Seu link na bio trabalha por você',
      cardTitle: 'Agenda do dia',
      rows: [{ text: 'Cliente marca sem baixar app' }, { text: 'Informa só nome e telefone' }, { text: 'Cancelou? Você é avisado' }],
      badge: 'Agenda em dia',
      cta: '{dias} dias grátis · Link na bio',
    },
  },
];
