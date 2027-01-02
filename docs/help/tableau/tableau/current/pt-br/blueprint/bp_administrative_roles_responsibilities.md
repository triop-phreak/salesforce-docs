---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a03bdeb05d072d7c7e1eb954ea54483ce8fb93e64a7d484e626917678a3caef
title: Funções e responsabilidades do monitoramento
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70121e54467a1be9d341bd894f00a39f098ae1af6a5b44632f83c65bf097e97d
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Pular para o conteúdo principal](#main-content)

# Funções e responsabilidades do monitoramento

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Durante o período de planejamento inicial, foram definidas e atribuídas [Funções e responsabilidades em uma equipe de projeto do Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_project_team_roles_responsibilities.htm). Essas mesmas funções terão responsabilidades de monitoramento específicas para suas respectivas áreas de tecnologia. Você precisa pelo menos ter um administrador do Tableau Server ou um administrador de site do Tableau Cloud.

<table class="table--plain"><thead><tr><th><p>Função de administrador do Tableau</p></th><th><p>Responsabilidades de monitoramento</p></th></tr></thead><tbody><tr><td><p>Administrador do Tableau Server</p></td><td><p>O administrador do Tableau Server monitora globalmente os processos de servidor incluindo os padrões de utilização, o status de processos (up/down/failover), os status de tarefas (sucesso/falha), o espaço em unidade de disco e o conteúdo obsoleto do servidor. <br></p></td></tr><tr><td><p>Administrador de site do Tableau Cloud</p></td><td><p>Os administradores de site do Tableau Cloud monitoram o provisionamento de licenças, os padrões de utilização, a atividade do Tableau Bridge, o status de tarefas (sucesso/falha), o espaço em uso e o conteúdo obsoleto.</p></td></tr></tbody></table>

Dependendo do tamanho da organização e do grau de especialização de uma determinada função, as responsabilidades de monitoramento externas para o Tableau podem ser centralizadas ou divididas por equipes diferentes. Você pode descobrir que cada uma das funções organizacionais listadas abaixo equivale a uma pessoa em uma organização grande, enquanto mais de uma pessoa pode assumir diferentes funções em organizações menores. O mais importante não é o número de pessoas, e sim que cada função monitore sua respectiva área.

<table class="table--plain"><colgroup><col style="width: 130px;"><col></colgroup><thead><tr><th><p>Nome da função</p></th><th><p>Responsabilidades de monitoramento</p></th></tr></thead><tbody><tr><td><p>Administrador de sistemas</p></td><td><p>O administrador de sistemas monitora a infraestrutura e a utilização de recursos do Tableau Server ou a atividade e a disponibilidade de agrupamento do Tableau Bridge. <br></p></td></tr><tr><td><p>Administrador de banco de dados</p></td><td><p>O administrador de banco de dados monitora a infraestrutura de banco de dados quanto à utilização de recursos e auxilia com modelagem, estruturação e otimização de fontes de dados que se conectam ao Tableau.<br></p></td></tr><tr><td><p>Administrador de segurança e conformidade</p></td><td><p>O administrador de segurança e conformidade monitora o cumprimento das políticas de segurança dos dados e de segurança da empresa, além de exigências regulatórias externas como contas/senhas e de informações de identificação pessoal.</p></td></tr><tr><td><p>Administrador de rede</p></td><td><p>O administrador de rede monitora as comunicações e a conectividade da rede, incluindo SSL, VPN, Tableau Bridge e rede móvel para acessar o Tableau.</p></td></tr><tr><td><p>Administrador de cliente</p></td><td><p>O administrador de cliente monitora a instalação do software cliente, incluindo versões, drivers de banco de dados, o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, o Tableau Prep Builder, o Tableau Mobile e o Tableau Bridge.</p></td></tr><tr><td><p>Administrador de dispositivos móveis</p></td><td><p>O administrador de dispositivos móveis monitora a instalação, a utilização e as versões do aplicativo Tableau Mobile.</p></td></tr></tbody></table>

Seja qual for o tamanho da implantação, o desempenho é uma responsabilidade compartilhada entre administradores e usuários. Isso torna tanto o monitoramento quanto a avaliação igualmente importantes para o sucesso global.

- Para o Tableau Server, um administrador de sistemas pode ser responsável pelo hardware e pelo sistema operacional somente usando plataformas de monitoramento empresarial, enquanto os administradores do Tableau Server vão monitorar a integridade do Tableau Server e acompanhar as principais métricas de aplicação. Os administradores de site ou líderes de projeto do Tableau Server medirão as métricas de conteúdo em seus respectivos sites ou projetos, o que pode ter um impacto significativo no desempenho e na estabilidade do sistema. Até que as responsabilidades de medição de conteúdo e interação sejam delegadas aos administradores de site ou aos líderes de projeto, essas métricas devem ser monitoradas e medidas por um administrador do Tableau Server.
- Para o Tableau Cloud, o administrador de site do Tableau Cloud monitorará as métricas no nível do aplicativo. Os administradores de site e líderes de projeto vão medir as métricas de conteúdo em seus respectivos sites ou projetos habilitando informações administrativas e delegando responsabilidades. Até que as responsabilidades de medição de conteúdo e interação sejam delegadas aos líderes de projeto, essas métricas devem ser monitoradas e medidas por um administrador de site do Tableau Cloud.

Para mais informações sobre métricas de conteúdo e interação, consulte [Avaliação do engajamento e da adoção do Tableau pelos usuários](https://help.tableau.com/current/blueprint/pt-br/bp_measure_user_engagement.htm).