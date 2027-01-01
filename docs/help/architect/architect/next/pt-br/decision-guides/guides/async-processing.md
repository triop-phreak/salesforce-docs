---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 2e8ce374e01915fe0fd69b58dff59a7d8ecc306faf6c1bb937b0f48b207634a3
title: Processamento assíncrono no Guia de decisão da Plataforma do Lightning
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: e62d43c52611516888bfe81d4e9e92285dff72f17dea2e9d0be61375d8a73dc8
products:
  - Guias de decisão
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Processamento assíncrono

Use este guia para escolher a abordagem de processamento assíncrono do Salesforce certa para cada caso de uso.

## Visão geral do guia

Este guia vai ajudá-lo a avaliar a abordagem certa para seus requisitos de processamento assíncronos na Salesforce Platform. Ele explica cada abordagem, detalhando os pontos fortes e as limitações de cada uma. A maioria das abordagens está alinhada a um recurso de produto, mas algumas abordagens usam vários recursos em coordenação. O guia inclui casos de uso para destacar quando usar cada abordagem.

O processamento assíncrono oferece dois benefícios importantes para sua arquitetura. Primeiro, ele aumenta a escalabilidade porque os processos assíncronos têm limites de controlador maiores. Segundo, as solicitações assíncronas são executadas em seus próprios threads para que os usuários possam fazer outro trabalho enquanto as tarefas assíncronas são executadas em segundo plano.

Observe que este guia se concentra exclusivamente na escolha de uma tecnologia de processamento assíncrona na Salesforce Platform. Outros recursos para ajudar seu processo de decisão são listados na [seção Recursos](#recursos).

## Produtos no escopo deste guia

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Plataforma Salesforce"></td>
      <td>A <a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a> é uma plataforma abrangente baseada em IA que une funcionários, agentes de IA autônomos, dados da empresa e aplicativos em um único sistema confiável para aumentar a produtividade e a experiência do cliente. Ele permite a criação de uma "empresa ativa" conectando os aplicativos Customer 360, o Data Cloud e o Slack para automação completa.</td>
    </tr>
  </tbody>
</table>

Este documento não abrange tecnologias em outros ecossistemas, como MuleSoft, Informatica, Commerce Cloud, Tableau e Marketing Cloud.

## Capturas

- **Antes de usar o processamento assíncrono, certifique-se de que seus casos de uso se encaixam no padrão.** Os padrões assíncronos não têm SLA, estão sujeitos a vários mecanismos de controlador, podem ter limites de capacidade definidos com base no licenciamento e podem causar atrasos de processamento devido à natureza finita dos recursos alocados à infraestrutura assíncrona na Salesforce Platform. Considere essas limitações ao usar processamento assíncrono em cenários em que um usuário precisa de uma resposta do sistema antes de continuar o trabalho.
- **O processamento assíncrono com o Salesforce não é uma solução para necessidades de escala ilimitadas.** A Salesforce Platform não é dimensionada de modo infinito e os padrões assíncronos estão sujeitos a limitações. O processamento assíncrono usa threads, que contêm as informações contextuais de que uma CPU precisa para executar um fluxo de instruções. Os threads podem ser executados em paralelo. O número de threads disponíveis em qualquer CPU é limitado, portanto, a plataforma tem mecanismos em vigor para usar seus threads disponíveis da maneira mais eficiente possível. O [mecanismo de controle de fluxo](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/async-fundamentals#controle-de-fluxo) da plataforma impede que as organizações consumam fitas demais e afetem negativamente outras organizações. O [algoritmo de uso justo](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/async-fundamentals#uso-justo) da plataforma também controla o número de threads que uma organização tem disponíveis para cada tipo de mensagem específico.
- **Tome em conta os eventos que podem causar cargas extremas.** Ao projetar processos assíncronos, certifique-se de que eles possam gerenciar de modo previsível picos e lacunas da carga de trabalho. Considere como sua implementação lida com eventos inesperados, como falhas de energia, e projete proteções que mitiguem a perda de dados ou a perda de funcionalidade.

## Comparação de produto

Esta tabela descreve as ferramentas disponíveis para processamento assíncrono com o Salesforce. Consulte esta tabela para revisar as principais características de cada ferramenta durante o processo de tomada de decisão. Consulte [Usar casos](#casos-de-uso) e [pontos de decisão](#pontos-de-decisão) para obter ajuda na escolha das ferramentas certas para sua arquitetura.

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>Abordagem</th>
      <th>Descrição</th>
      <th>Habilidades necessárias</th>
      <th>Licenças e limites</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Apex enfileirável</b></td>
      <td>Use para processos que envolvem operações de banco de dados de execução longa ou chamadas de serviço da Web externo. O Apex enfileirável oferece recursos como IDs de trabalho, suporte para tipos não primitivos e encadeamento de trabalho.</td>
      <td>Código profissional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">O número de licenças pode aumentar os limites.</a></td>
    </tr>
    <tr>
      <td><b>Apex de lote</b></td>
      <td>Crie processos complexos de longa duração que envolvem milhões de registros dividindo seu conjunto de registros e processando-o em partes gerenciáveis.</td>
      <td>Código profissional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">O número de licenças pode aumentar os limites.</a></td>
    </tr>
    <tr>
      <td><b>Apex agendado</b></td>
      <td>Execute o Apex em um horário agendado definido por uma expressão cron. Embora o ato de agendar o Apex por meio da expressão cron seja um processo assíncrono, o código subjacente é executado de forma síncrona quando o trabalho é iniciado.</td>
      <td>Código profissional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">O número de licenças pode aumentar os limites.</a></td>
    </tr>
    <tr>
      <td><b>Chamadas de continuação do Apex</b></td>
      <td>Execute chamadas de métodos do Apex em execução em um contexto de transação síncrona.</td>
      <td>Código profissional</td>
      <td>Não</td>
    </tr>
    <tr>
      <td><b>Caminho assíncrono (fluxos acionados por registro)</b></td>
      <td>Execute uma operação que você deseja executar em seu próprio horário. Evite erros DML mistos que ocorram quando você atualiza um valor em um registro relacionado que não faz parte do registro que acionou um fluxo.</td>
      <td>Código baixo</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">O número e o tipo de licenças podem aumentar os limites.</a></td>
    </tr>
    <tr>
      <td><b>Caminho agendado (depois de fluxos de confirmação)</b></td>
      <td>Execute em um horário dinamicamente agendado após um evento acionador, como quando um registro é criado, atualizado ou excluído.</td>
      <td>Código baixo</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">O número e o tipo de licenças podem aumentar os limites.</a></td>
    </tr>
    <tr>
      <td><b>Fluxos agendados</b></td>
      <td>Execute um fluxo em segundo plano em um horário especificado e com uma frequência repetida (diária, semanal ou uma vez) para realizar ações em um lote de registros.</td>
      <td>Código baixo</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">O número e o tipo de licenças podem aumentar os limites.</a></td>
    </tr>
    <tr>
      <td><b>Acionadores de evento de plataforma</b></td>
      <td>Combine o Salesforce com sistemas externos e se comunique entre componentes assíncronos dentro da Salesforce Platform.</td>
      <td>Código inferior + Código profissional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">Uma licença complementar é necessária para casos de uso de evento de plataforma de alto volume</a></td>
    </tr>
    <tr>
      <td><b>Captura de dados de alteração</b></td>
      <td>Capture e processe eventos de alteração de modo assíncrono após a transação do banco de dados ser confirmada.</td>
      <td>Código profissional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">Uma licença complementar é necessária para escalar acima da alocação de linha de base.</a></td>
    </tr>
    <tr>
      <td><b>API em massa</b></td>
      <td>Insira, atualize, insira e atualize, consulte ou exclua muitos registros de modo assíncrono e processe os resultados mais tarde.</td>
      <td>Código profissional</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">Há limites.</a></td>
    </tr>
    <tr>
      <td><b>Ações do Lightning</b></td>
      <td>Permita que as páginas do Lightning interajam com o servidor sem forçar os usuários a atualizar completamente a página.</td>
      <td>Código baixo</td>
      <td>Não</td>
    </tr>
  </tbody>
</table>

## Pontos de decisão

Esta tabela contém uma visão geral dos pontos a serem considerados ao decidir qual ferramenta assíncrona usar.

<table>
  <tbody>
    <tr>
      <td><b>Habilidades necessárias</b></td>
      <td>Algumas das ferramentas descritas neste guia exigem código, enquanto outras podem ser configuradas declarativamente. Ao considerar suas opções, pense nos conjuntos de habilidades que os membros da sua equipe têm. Lembre-se de que, mesmo que os desenvolvedores estejam disponíveis para sua implementação inicial (por meio de um parceiro de implementação, por exemplo), talvez você precise modificar suas soluções no futuro. Se a sua equipe de manutenção não tiver desenvolvedores, uma opção com pouco código poderá ser mais adequada.</td>
    </tr>
    <tr>
      <td><b>Tipo de limites de plataforma aplicados</b></td>
      <td>Determine o tipo de <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">limite</a> que se aplica à execução. Conforme você projeta suas soluções, pense cuidadosamente em como o volume e a frequência das transações contam para os limites do regulador para a abordagem escolhida a cada dia. Calcule o número de execuções que ocorrerão a cada dia. Certifique-se de que os valores calculados estejam dentro dos limites associados às ferramentas selecionadas.</td>
    </tr>
    <tr>
      <td><b>Latency</b></td>
      <td>Determine a rapidez com que os resultados do processamento estarão disponíveis na plataforma. Para algumas abordagens, as alterações serão quase imediatas, enquanto para outras podem ser minutos ou horas.</td>
    </tr>
  </tbody>
</table>

## Casos de uso

Ao selecionar uma ferramenta para processamento assíncrono, primeiro avalie os requisitos e os recursos disponíveis da sua organização. Sua meta é selecionar a ferramenta ou ferramentas que minimizam os custos de implementação e manutenção, mas ainda garantem a escalabilidade e minimizam a probabilidade de violações de limite. Essa meta depende das considerações técnicas descritas anteriormente, bem como da composição da sua equipe.

Considere um processo de pedido assíncrono no Salesforce. Quando um pedido é salvo, ele aciona uma mensagem para um sistema de gerenciamento de armazém externo com instruções especiais sobre como empacotar e enviar um item. O usuário que faz o pedido não precisa de uma resposta imediata do sistema de gerenciamento de armazém, portanto, a solicitação pode ser enviada de modo assíncrono. O processamento assíncrono permite que o usuário continue seu trabalho sem esperar uma resposta.

Para esse caso de uso, você pode considerar implementar com Apex. Essa abordagem funcionará apenas se você tiver desenvolvedores do Apex em sua equipe que possam manter sua solução de código profissional. Caso contrário, uma abordagem declarativa faz mais sentido. Lembre-se também de que diferentes conjuntos de [limites](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) se aplicam a diferentes ferramentas.

Esta tabela lista casos de uso comuns na coluna mais à esquerda, seguidos por uma descrição. A coluna _Primeira escolha_ fornece a abordagem mais típica usada para satisfazer esse caso de uso, junto com a justificação para a abordagem Primeira escolha. Use isso como ponto de partida em sua análise. A abordagem Primeira opção pode ter limitações que não funcionarão para seu caso de uso.

<table>
  <thead>
    <tr>
      <th>Caso de uso</th>
      <th>Descrição</th>
      <th>Abordagem de primeira escolha</th>
      <th>Racionalidade</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Processamento em lote de alto desempenho</b></td>
      <td>Qualquer automação que precise processar milhares ou milhões de registros de maneira eficiente</td>
      <td>Lote <b>Apex</b></td>
      <td>O Apex em lote fornece APIs avançadas para interface com a plataforma e velocidade bruta.</td>
    </tr>
    <tr>
      <td><b>Trabalho de limpeza de dados</b></td>
      <td>Um trabalho que é executado de rotina ou sob demanda que limpa dados. Exemplos incluem desduplicação, verificação de endereço ou consolidação de dados.</td>
      <td>Lote <b>Apex</b></td>
      <td>O Apex em lote fornece APIs avançadas para interface com a plataforma e velocidade bruta.</td>
    </tr>
    <tr>
      <td><b>Trabalho de totalização noturna</b></td>
      <td>Trabalho que calcula os dados de totalização no fim de um dia útil.</td>
      <td>Lote <b>Apex</b></td>
      <td>O Apex em lote fornece APIs avançadas para interface com a plataforma e velocidade bruta.</td>
    </tr>
    <tr>
      <td><b>Lógica acionada por registro</b></td>
      <td>Execute a lógica em resposta a uma atualização de registro.</td>
      <td><i>Varia</i></td>
      <td>Consulte nosso guia de decisão de companheiro, <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/record-triggered">Automação de eventos acionados por registro</a>. Inclui uma árvore de decisão para casos de uso assíncronos, incluindo Apex enfileirável, Apex em lote, Apex agendado, Fluxo agendado, Fluxos de caminho assíncrono e Captura de dados de alteração.</td>
    </tr>
    <tr>
      <td><b>Atualizações em cascata por meio de um gráfico de objeto</b></td>
      <td>Permite que a ação de salvar de um usuário seja concluída rapidamente, adiando atualizações em cascata a outros objetos para execução assíncrona.</td>
      <td><b>Apex</b> enfileirável</td>
      <td>O Apex enfileirável tem recursos poderosos de encadeamento que permitem que a lógica divida uma cadeia de atualizações em uma série de transações assíncronas.</td>
    </tr>
    <tr>
      <td><b>Processamento agendado específico do registro</b></td>
      <td>Automação em uma data dinâmica futura específica do registro (por exemplo, três dias antes de uma data de fechamento).</td>
      <td><b>Fluxo</b> com um caminho agendado</td>
      <td>Os caminhos agendados fornecem um poder exclusivo ao Fluxo, pois a plataforma gerencia automaticamente o agendamento, o cancelamento e o reagendamento desses caminhos se os dados do registro mudarem.</td>
    </tr>
    <tr>
      <td><b>Invocando vários serviços externos lentos em paralelo</b></td>
      <td>Durante uma execução síncrona, vários serviços externos são chamados em paralelo para otimizar o tempo de execução geral.</td>
      <td>Chamadas de continuação do <b>Apex</b></td>
      <td>Permitir que várias chamadas de execução lenta sejam executadas em paralelo minimiza o tempo geral para concluir o trabalho.</td>
    </tr>
    <tr>
      <td><b>Migração de dados de registros de um sistema externo</b></td>
      <td>Mova grandes quantidades de registros para a Salesforce Platform de um sistema externo. Um processo único ou agendado regularmente.</td>
      <td><b>Bulk</b> <b>API</b></td>
      <td>Essa é a abordagem mais eficiente e amigável para a migração de dados.</td>
    </tr>
    <tr>
      <td><b>Executar lógica adicional em um sistema externo</b></td>
      <td>Padrão de foco e esquecimento de notificar um sistema externo de um evento na plataforma, então permitindo que esse sistema processe o evento de modo assíncrono.</td>
      <td><b>Eventos de plataforma</b> ou <b>captura de dados de alteração</b></td>
      <td>Um modelo pub-sub funciona melhor aqui e permite que o sistema externo processe o evento quando ele estiver pronto. Consulte Arquitetura conduzida por <a href="https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/event-driven">evento</a> para obter mais detalhes sobre esse padrão.</td>
    </tr>
  </tbody>
</table>

A tabela Casos de uso é um guia para a abordagem mais adequada para cada caso de uso. No entanto, você precisará validar o quão bem a tecnologia Primeira escolha atende às necessidades específicas do seu caso de uso. Em particular, determine se a abordagem escolhida pode cumprir os limites do controlador para sua organização.

Depois de identificar uma abordagem candidata para seu caso de uso, o [Guia de Fundamentos de Processamento Assíncrono](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/async-fundamentals) pode ajudar a verificar totalmente a solução.

## Recursos

Estes recursos adicionais podem ajudar no processo de decisão:

- Aprofunde-se em cada uma das tecnologias assíncronas da plataforma: [Fundamentos do processamento assíncrono](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/async-fundamentals)
- Escolher entre Apex e Fluxo para acionadores de registro: [Automação de eventos acionados por registro](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/record-triggered)
- Informações sobre padrões de integração assíncronos: [Arquitetura orientada por evento](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/event-driven)
