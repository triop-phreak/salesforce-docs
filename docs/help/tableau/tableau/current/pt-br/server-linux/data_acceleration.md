---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 765d9d479cd3eb77596f1c870e8f9d8077e36d9c02ea7e7cbddc2e6df804fb27
title: Aceleração da exibição
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/data_acceleration.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/data_acceleration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae572a87994f8f91192b4410760077b1815c983cc2883b4d08a0cca4789c9adb
description: Understand View Acceleration to precompute view queries, now retired in Tableau Cloud and Server.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Aceleração da exibição

**Mudanças importantes para Aceleração de exibição e Aceleração de dados do Tableau**

O recurso Aceleração de exibição e as APIs de Aceleração de dados do Tableau foram descontinuados. Esses recursos foram descontinuados no Tableau Cloud em junho de 2026 e no Tableau Server versão 2026.2.

Os administradores e os proprietários de pastas de trabalho que têm licenças Creator ou Explorer podem acelerar as pastas de trabalho em Tableau Server. Os administradores podem suspender exibições individuais ou desativar a aceleração de seu site. A aceleração de exibição carrega exibições mais rapidamente ao pré-computar e buscar os dados da pasta de trabalho em um processo em segundo plano. Há dois gargalos em potencial ao carregar uma exibição:

1. Consulta (buscando dados da fonte de dados).
2. Renderização (criar os visuais, como desenhar formas ou renderizar um mapa).

O tempo necessário para carregar uma pasta de trabalho depende do tempo combinado necessário para executar essas duas etapas. No entanto, nem todas as exibições podem ser aceleradas. A aceleração de exibição melhora o desempenho da primeira etapa (consulta). Se a exibição estiver carregando lentamente por outros motivos que não a consulta, a aceleração da exibição não melhorará o desempenho da pasta de trabalho.

Quando os usuários criam exibições personalizadas sobre uma exibição acelerada, as dez exibições personalizadas mais usadas são pré-computadas automaticamente. Essas exibições personalizadas aceleradas não contam para o limite de exibição. As exibições personalizadas que não foram acessadas nos últimos 14 dias não serão aceleradas. Se você acelerar diretamente uma exibição personalizada, tanto a visualização original quanto a exibição personalizada serão aceleradas.

## Acelere sua exibição

1. Entre em um site no Tableau Server.
2. Na página inicial ou Explorar, navegue até a exibição que deseja acelerar.
3. Escolha o ícone Acelerar e selecione o comutador para Acelerar.

![Janela Aceleração de exibição](/tableau/current/pt-br/server-linux/pt-br/Img/view_acceleration.png)

**Observação:** desativar o comutador Acelerar impede que os usuários acelerem uma visualização, mas não remove a opção de aceleração da visualização.

Você também pode acelerar exibições na página da pasta de trabalho se uma das três formas:

1. Selecione a exibição desejada e escolha Aceleração > Ativada no menu Ações.  
    ![Página de opção de aceleração no menu Ações na pasta de trabalho](/tableau/current/pt-br/server-linux/pt-br/Img/viewacc_3.png)
2. Selecione o menu Mais opções (...) menu para a exibição desejada e escolha Aceleração > Ativada.  
    ![Página de opção de aceleração em nível de linha no menu Mais opções na pasta de trabalho](/tableau/current/pt-br/server-linux/pt-br/Img/viewacc_2.png)
3. Para acelerar todas as exibições na pasta de trabalho, escolha Aceleração > Ativada no menu Mais opções (...).  
    ![Página de opção de aceleração no menu Mais opções na pasta de trabalho](/tableau/current/pt-br/server-linux/pt-br/Img/viewacc_1.png)

**Observação:** a aceleração de exibição não está disponível no Tableau Desktop.

## Entenda por que a Aceleração de Exibição está indisponível, suspensa ou ineficaz.

### A Aceleração de exibição está indisponível

Há alguns cenários em que a aceleração não está disponível para uma exibição.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problemas</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Resolução</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A exibição não tem dados históricos do tempo necessário para executar consultas.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Cada vez que uma exibição é carregada, leva alguns minutos para que os dados de visualização fiquem disponíveis. Para uma exibição recém-criada, carregue-a e aguarde alguns minutos antes de tentar acelerá-la.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">O tempo histórico necessário para executar consultas para a exibição é inferior a 2 segundos.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A aceleração não é aceita para tais exibições porque não melhorará significativamente o desempenho da exibição.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A exibição não tem credenciais inseridas.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para pré-calcular os dados, o Tableau precisa se conectar automaticamente à fonte de dados em segundo plano sem qualquer interação do usuário. Como resultado, a aceleração de dados só é compatível com pastas de trabalho com credenciais de conexão inseridas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A exibição tem funções baseadas no usuário ou tem uma fonte de dados com funções baseadas no usuário.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Atualmente, o Tableau não oferece suporte à aceleração dessas exibições. Exemplos de funções baseadas no usuário são USERDOMAIN() e USERNAME().</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">O proprietário da exibição está inativo.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Para pré-calcular os dados, o proprietário deve ser um usuário ativo. O Tableau não oferece suporte à aceleração de uma exibição se seu proprietário estiver inativo. <a href="https://help.tableau.com/current/server/pt-br/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Alterar a propriedade</a> para um usuário ativo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A política de atualização de dados da exibição é inferior a 2 horas.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O custo pode ser alto para acelerar exibições que são atualizadas com tanta frequência, e o Tableau não quer sobrecarregar o desempenho do seu site. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/data_freshness_policy.htm" target="_blank">Definir uma política de atualização de dados</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">O local atingiu o limite de exibições que podem ser aceleradas.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><a href="https://help.tableau.com/current/server/pt-br/data_acceleration.htm#manage-view-acceleration-on-your-site" target="_blank">Atualizar configurações do site</a> para aumentar o número máximo de exibições que podem ser aceleradas ou escolha Sem limite.</td></tr></tbody></table>

### A Aceleração de exibição está suspensa

Existem alguns cenários em que a aceleração está suspensa.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problemas</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Resolução</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">A aceleração da exibição foi suspensa.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><a href="https://help.tableau.com/current/server/pt-br/data_acceleration.htm#view-and-manage-accelerated-workbooks" target="_blank">Reativar a aceleração da exibição</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Existem trabalhos de aceleração em segundo plano em execução para pré-calcular os dados da exibição.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Se os trabalhos falharem regularmente, a exibição será suspensa automaticamente. Os trabalhos poderão falhar se:</p><ul><li>As credenciais de uma exibição expirarem. <a href="https://help.tableau.com/current/server/pt-br/manage_stored_credentials.htm#update-saved-credentials" target="_blank">Atualizar as credenciais da visualização</a>.</li><li>O proprietário da visualização ficar inativo. <a href="https://help.tableau.com/current/server/pt-br/owner.htm#change-the-owner-of-a-content-resource" target="_blank">Alterar a propriedade</a> para um usuário ativo.</li><li>A fonte de dados da exibição tiver sido excluída. Entre em contato com o proprietário da exibição para atualizar a fonte de dados.</li><li>A tarefa de pré-calcular os dados demorar muito e expirar. A Aceleração da exibição tem um tempo de execução máximo de 30 minutos. Entre em contato com o proprietário da visualização para otimizar a pasta de trabalho.</li></ul></td></tr></tbody></table>

### A Aceleração de exibição está ineficaz

A aceleração de exibição reduz o tempo necessário para executar consultas de uma exibição. Se o tempo necessário para executar consultas não for o gargalo para o tempo de carregamento da exibição, você não notará uma melhoria significativa no desempenho durante o carregamento da exibição. Da mesma forma, uma exibição geralmente contém muitas consultas. Você não pode acelerar consultas com funções transitórias, como now() ou usando filtros de data relativa. Se uma exibição tiver uma consulta de longa duração com funções transitórias, você não notará uma melhoria no desempenho durante o carregamento da exibição.

## Atualizar exibições aceleradas

### Atualização baseada em eventos de exibições aceleradas

Nas pastas de trabalho com uma extração, todas as exibições aceleradas serão atualizadas quando a atualização da extração for concluída. Quando uma pasta de trabalho é republicada ou renomeada, todas as exibições aceleradas da pasta de trabalho são atualizadas.

### Atualização baseada em agendamento de exibições aceleradas

Os agendamentos para atualização de exibições aceleradas só poderão ser configurados se uma pasta de trabalho tiver pelo menos uma fonte de dados ativa.

As exibições aceleradas para pastas de trabalho que utilizam fontes de dados ativas são atualizadas com base nas políticas de atualização de dados da pasta de trabalho. Se não houver um agendamento definido para atualização dos dados, a política padrão de atualização de dados será usada. Para obter mais informações, consulte [Editar uma política de atualização de pasta de trabalho dados](https://help.tableau.com/current/online/pt-br/data_freshness_policy.htm#edit-a-workbook-data-freshness-policy).

## Gerenciar a aceleração de exibição em seu site

Por padrão, a aceleração de visualização é permitida.

1. Entre em um site no Tableau Server.
2. No painel esquerdo, escolha Configurações.
3. Na guia Geral, role até a seção Aceleração de exibição.
4. Marque a caixa de seleção para permitir que criadores e exploradores acelerem as exibições em suas pastas de trabalho. Desmarque a caixa de seleção para desativar a Exibição acelerada para o site.  
    **Observação:** desmarcar a caixa de seleção impede que os usuários acelerem as visualizações em suas pastas de trabalho, mas não remove a opção de aceleração de suas visualizações.
5. Insira o número máximo de visualizações que podem ser aceleradas para seu site ou escolha Sem limite.  
    ![Configurações de Aceleração de exibição](/tableau/current/pt-br/server-linux/pt-br/Img/admin_view_acceleration.png)

## Exibições aceleradas recomendadas

Com base no tempo de consulta e no uso de uma pasta de trabalho, a Tableau às vezes recomenda a aceleração para melhorar o desempenho de exibições e painéis mais lentos e populares. Se a aceleração estiver disponível para uma exibição, os usuários poderão recomendar a aceleração para uma exibição a cada 30 dias.

Quando um usuário acessa uma exibição, ele vê a opção Recomendar aceleração para o administrador de site ou proprietário da pasta de trabalho.

![Janela Aceleração de exibição. A aceleração reduz o tempo de carregamento inicial para exibições com consultas de execução longa. Envie uma recomendação ao proprietário da pasta de trabalho para acelerar essa exibição. Botão Recomendar aceleração](/tableau/current/pt-br/server-linux/pt-br/Img/view_acceleration_recommend.png)

Quando o administrador de site ou o proprietário da pasta de trabalho acessa a mesma exibição, ele vê a opção de acelerar a exibição e vê quantos usuários recomendaram a aceleração.

![Janela Aceleração de exibição. A aceleração reduz o tempo de carregamento inicial para exibições com consultas de execução longa. Aceleração recomendada por 1 visualizador](/tableau/current/pt-br/server-linux/pt-br/Img/view_acceleration_recommended.png)

### Gerenciar exibições recomendadas para aceleração

Como administrador de site, você pode ver quando o Tableau recomendou a aceleração para uma exibição:

1. Entre no site do Tableau.
2. No painel esquerdo, escolha Tarefas .
3. Na coluna Status de aceleração, verifique as exibições com um status Recomendado. Você também pode usar o Filtro no painel do lado direito para filtrar exibições com um status de Recomendado.

Recomendações personalizadas para aceleração como um proprietário ou administrador de uma pasta de trabalho:

1. Entre no site do Tableau.
2. No canto superior direito da página, escolha o ícone do menu da conta.
3. Selecione Meu conteúdo.
4. Selecione a guia Desempenho.
5. Na coluna Ações, escolha Acelerar.

## Suspenda automaticamente a aceleração para economizar recursos

Para conservar recursos, os administradores podem suspender automaticamente a aceleração para exibições que apresentam falhas consistentes. Os administradores podem definir um limite para o número de vezes que uma tarefa de aceleração pode falhar por dia, semana ou mês antes que a aceleração seja suspensa automaticamente.

1. Entre no site do Tableau.
2. No painel esquerdo, escolha Configurações.
3. Na guia Geral, role até a seção Aceleração de exibição.
4. Em Suspender automaticamente exibições aceleradas para economizar recursos, marque Permitir suspensão automática.
5. Insira o número de acelerações com falha que ocorrem em um período, antes que a aceleração da exibição seja suspensa.
6. Selecione o intervalo de tempo para amostragem: dia, semana ou mês.  
    Por exemplo, se você inserir 25 como o número e Semana como o período, a aceleração da exibição será suspensa se a exibição falhar mais de 25 vezes em um período de 7 dias.
7. Escolha Salvar.  
    
    ![Caixa de diálogo para definir o número máximo de falhas para aceleração](/tableau/current/pt-br/server-linux/pt-br/Img/viewacc_4_Server.png)

## Visualizar e gerenciar pastas de trabalho aceleradas

1. Entre no site do Tableau.
2. No painel esquerdo, escolha Tarefas .
3. Selecione a guia Exibições aceleradas.
4. Escolha o menu Ações (...) para Retomar ou Suspender aceleração para a exibição ou exibições selecionadas.
![Guia Exibições aceleradas da página Tarefas](/tableau/current/pt-br/server-linux/pt-br/Img/admin_acceleration_tasks.png)

## Gerenciar notificações de aceleração de exibição

Os administradores podem gerenciar se devem receber notificações para exibições que são suspensas automaticamente.

1. Entre no site do Tableau.
2. No painel esquerdo, escolha Configurações.
3. Na guia Geral, role a página até a seção Gerenciar notificações.
4. Para receber notificações de exibições suspensas automaticamente, marque a caixa Aceleração de visualizações.
5. Escolha Salvar.

Quando as exibições são suspensas automaticamente, as notificações são enviadas aos administradores do site e do servidor. A notificação inclui informações sobre por que a exibição foi suspensa e a hora em que a exibição foi suspensa. Selecione notificação para ir para a guia Exibições aceleradas da página Tarefas. Nessa página, os administradores podem filtrar o Status de aceleração para localizar exibições que foram suspensas automaticamente.

## Compreender o contexto do usuário para pré-computação

A pré-computação de pastas de trabalho aceleradas é realizada com o contexto do usuário de apenas um usuário. Este usuário é:

- o proprietário da pasta de trabalho (se não houver filtros de usuário na pasta de trabalho ou na fonte de dados, ou se houver filtros de usuário na fonte de dados, mas a fonte de dados for uma fonte de dados publicada).  
    \-ou-
- o usuário selecionado para a geração de miniaturas na última vez que a pasta de trabalho foi publicada (se houver filtros de usuário na pasta de trabalho, e a fonte de dados não for uma fonte de dados publicada).

## Entender o custo da aceleração de exibição

Habilitar esse recurso aumenta a carga de computação e o número de trabalhos nos processos do processador em segundo plano do Tableau Server porque a aceleração de dados busca os dados necessários de fontes de dados em um processo em segundo plano. Um trabalho em segundo plano para pré-computar os dados de uma pasta de trabalho habilitada é executado se o seguinte acontecer:

- A fonte de dados publicada e a pasta de trabalho é republicada (isso inclui o salvamento da criação na Web).
- Uma extração usada pela pasta de trabalho é atualizada.

Os administradores devem levar em consideração esses custos antes de habilitar a Aceleração de exibição para muitas pastas de trabalhos, ou agendar trabalhos de aceleração com muita frequência.

- As pastas de trabalho que estão sendo muito editadas e republicadas podem não ser adequadas porque cada republicação aciona uma pré-computação. Recomendamos a aceleração para pastas de trabalho publicadas para consumo.
- Se uma pasta de trabalho usar várias extrações, a atualização acionará a pré-computação dos dados. Assim, atualizações frequentes de extrações para pastas de trabalho habilitadas podem causar um pico na carga do trabalho em segundo plano, especialmente dado que, , por padrão, os trabalhos de Aceleração de , exibição são executados após a atualização bem sucedida da extração.
- Os dados pré-computados para pastas de trabalho são armazenados como exibições materializadas no Hyper.