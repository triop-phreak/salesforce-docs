---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ee413f61c022072d11e606cae046053c5600acd581963305ae83d6af514f9a1
title: Definição de limites e metas manuais com o Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd2fbc2489912e2a7d96029501436c0a16bebe6c347ed13829ac96ed829b0d33
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Definição de limites e metas manuais com o Tableau Pulse

O Tableau Pulse permite que você monitore métricas importantes e receba atualizações exatamente onde você está trabalhando, por e-mail ou Slack. Se você definir uma meta ou um limite no Tableau Pulse, poderá monitorar o desempenho de uma métrica em relação a esse valor. Para metas, o Tableau Pulse mostra o progresso de uma métrica em direção ao valor da meta. Se as informações do ritmo para atingir a meta estiverem ativadas, você também verá se a métrica deve atingir a meta até o final do período. Para limites, o Tableau Pulse mostra o quão distante a métrica está do valor limite.

Há duas maneiras de definir metas e limites no Tableau Pulse: como parte da fonte de dados ou manualmente. Limites e metas de fonte de dados são determinados em uma definição de métrica. Essas metas e limites dependem de um campo da sua fonte de dados para mostrar um valor dinâmico que pode ser filtrado. Para saber mais sobre os limite e as metas de fonte de dados, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal).

Um limite ou uma meta manual é definida em uma métrica individual e é um único número estático. Se você definir um limite ou uma meta manual em uma métrica que tenha um limite ou uma meta de fonte de dados, o valor manual substituirá o valor da fonte de dados. O limite ou a meta manual que você cria fica visível para qualquer pessoa que visualize a métrica.

## Criar um limite ou uma meta manual

Quando você cria um limite ou uma meta manual, ela é baseada nos filtros aplicados à métrica atual. Por exemplo, uma métrica mensal tem um valor de meta mensal.

1. Abra uma métrica no seu e-mail ou resumo do Slack ou na página inicial do Tableau Pulse.
2. No canto superior direito, selecione o menu Ações (...).
3. Selecione Definir meta ou limite. Se existir um limite ou uma meta de fonte de dados, a opção será Substituir meta ou limite.
4. Em Tipo, escolha se deseja definir uma meta ou um limite.
5. Insira o valor. Você pode inserir números positivos, números negativos ou 0.
6. Se você estiver definindo um limite, para o Intervalo desfavorável, selecione se acima ou abaixo do limite é desfavorável. O intervalo desfavorável é sombreado em vermelho no gráfico da métrica. Quando o valor da métrica agregada cruza esse intervalo, os seguidores recebem um alerta. Para obter mais informações, consulte [Obter alertas do Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_alerts.htm).
7. Para alterar o rótulo de meta ou limite, em **Rótulo de meta personalizado**, insira um nome. Esse rótulo personalizado aparece no indicador, no gráfico e nas informações de progresso da meta.
8. Selecione Salvar.

Depois que um limite ou uma meta manual for criada, você vai vê-la nos resumos do Tableau Pulse e na página inicial do Tableau Pulse.

![Uma métrica do Tableau Pulse que atingiu 53,6% da meta de 30,0 mil. Faltam 9 dias para atingir essa meta.](/tableau/current/pt-br/online/pt-br/Img/Pulse_goals.png)

Para alterar o valor, volte para a página Exploração de informações, selecione o menu Ações (...) e selecione Editar meta ou limite. Você também pode selecionar Excluir na caixa de diálogo Definir limite ou meta manual. A edição ou exclusão altera a meta ou o limite para todos os usuários que seguem essa métrica.

## Gerenciar quem pode criar, editar ou excluir um limite ou uma meta manual

Por padrão, todos os usuários podem criar, editar e excluir limites e metas manuais. Se você tiver acesso para editar a definição da métrica, poderá restringir quem pode modificar limites e metas manuais. Para obter informações sobre as configurações de permissões para definições de métricas, consulte [Restringir a edição para definições e limites e metas manuais](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#edit-permissions).

## Entender as limitações

Não é possível definir limites ou metas manuais para métricas filtradas até o último período completo. Isso inclui métricas com um intervalo de datas de ontem, semana passada, mês passado, último trimestre e ano passado.

Se uma definição de métrica for editada, todas as métricas baseadas nessa definição também serão atualizadas. Por exemplo, se uma definição for editada para usar uma medida ou dimensão Tempo diferente, os limite e as metas manuais existentes permanecerão, mesmo que os dados da métrica tenham sido alterados. Revise quaisquer limites ou metas manuais preexistentes para confirmar se ainda fazem sentido com os dados atualizados da métrica.