---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 938d2a5aa449f4b36457fbae7f1314528495505802c47a84277917e62971b53d
title: Configurar seu dados para o Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e71c32cf391ac2bf07848db37876943e74ebf8ca6853d691433b128376b88d28
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Configurar seu dados para o Tableau Pulse

Você cria uma definição de métrica no Tableau Pulse conectando-se a uma fonte de dados publicada no Tableau Cloud. Esta fonte de dados deve ter dados de série temporal completos, bem estruturados e claramente rotulados. Siga as diretrizes neste artigo para estruturar sua fonte de dados. Para obter informações sobre como criar definições baseadas em uma fonte de dados, consulte [Criar métricas com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm).

## Requisitos gerais da fonte de dados

Certifique-se de que a fonte de dados com a qual você está trabalhando atenda aos critérios a seguir.

- É uma única fonte de dados publicada. Você não pode se conectar a uma fonte de dados inserida em uma pasta de trabalho e não pode se conectar a várias fontes de dados ou usar a combinação de dados, a menos que combine os dados antes de publicar a fonte de dados. A fonte de dados pode ser uma extração ou uma conexão em tempo real e pode usar uma conexão virtual ou conectar-se diretamente aos dados.
- Você possui as permissões de Conectar, Visualizar e Criar definições de métrica referentes à fonte de dados.
- A fonte de dados contém:
    - Uma medida a ser agregada como soma, média, mediana, máximo ou mínimo ou uma dimensão a ser agregada como contagem ou contagem (distinta).
    - Uma dimensão temporal para a série temporal da métrica. O Tableau Pulse monitora os dados ao longo do tempo, portanto, valores pontuais únicos não produzirão uma métrica válida. As granularidades aceitas para a série temporal são dia, semana, mês, trimestre e ano. Dados que exigem um nível mais baixo de granularidade (hora ou minuto) não são adequados para o Tableau Pulse.
    - Pelo menos uma dimensão que pode ser usada para filtrar os dados e informações.

O Tableau Pulse exibe os nomes e valores de dimensões que você adiciona como filtros em métricas e em texto de informações. Esses nomes e valores na sua fonte de dados devem ser fáceis de entender para outros. Para criar a melhor experiência para os espectadores, siga estas recomendações para que os nomes e valores estejam de acordo com a linguagem coloquial do Tableau Pulse.

- Use letras maiúsculas no estilo do título em vez de todas as letras maiúsculas.
- Use espaços em vez de hifens ou sublinhados para separar palavras.
- Não use caracteres especiais.
- Não use campos boolianos que aparecem como `true` ou `false`.
- Não use campos que consistam em IDs ou outras cadeias de caracteres indecifráveis.

Calendários, metas e limites personalizados exigem que dados adicionais sejam adicionados à sua fonte de dados. Para obter informações sobre como configurar sua fonte de dados para esses recursos, consulte [Requisitos para calendários personalizados](#ds-requirement-calendar) e [Requisitos para limites e metas de fonte de dados](#ds-requirement-goals).

## Requisitos para calendários personalizados

Defina um calendário personalizado no Tableau Pulse se sua organização não usar um calendário gregoriano padrão. Por exemplo, você pode definir um calendário alinhado com o [calendário 4-5-4 da Federação Nacional do Varejo](https://nrf.com/resources/4-5-4-calendar).

Um calendário personalizado deve ser definido em sua fonte de dados e todos os campos do calendário devem pertencer à mesma tabela. O calendário personalizado não precisa pertencer à mesma tabela que seus dados métricos. Se o calendário personalizado estiver em uma tabela separada, crie uma relação entre essa tabela e a tabela de dados métricos.

Não adicione segurança em nível de linha ou filtros de fonte de dados que removem datas da tabela de calendário. Se você adicionar um filtro à tabela de transações em sua fonte de dados, certifique-se de que o escopo do filtro esteja definido para essa tabela apenas e não para essa tabela e tabelas relacionadas. Para obter informações sobre como definir o escopo para filtros de fonte de dados, consulte [Criar um filtro de fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/filtering_datasource.htm#create-filter).

Cada linha do calendário personalizado representa uma data e contém esses campos.

- Data de referência

- A data gregoriana padrão que você está mapeando para o calendário personalizado
- Tipo de dados: data
- Exemplo: 1º de janeiro de 2025

- Dia do ano

- Tipo de dados: número (dimensão contínua)
- Exemplo: 333

- Semana do ano

- Tipo de dados: número (dimensão contínua)
- Exemplo: 48

- Mês do ano

- Tipo de dados: número (dimensão contínua)
- Exemplo: 11

- Nome do mês

- Tipo de dados: cadeia de caracteres
- Exemplo: Dezembro

- Trimestre

- Tipo de dados: número (dimensão contínua)
- Exemplo: 4

- Ano

- Tipo de dados: número (dimensão contínua)
- Exemplo: 2024

O formato das datas no Tableau varia de acordo com a localidade definida pelo usuário, e alguns campos não são usados em todas as localidades. Por exemplo, localidades definidas como japonês ou chinês mostram o "mês do ano" em vez do "nome do mês".

Depois de adicionar o calendário personalizado à sua fonte de dados, você configura o calendário como parte da definição de métrica. Para obter mais informações, consulte [Definir um calendário personalizado](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#custom-calendar).

### Validação do calendário personalizado

Certifique-se de que o calendário personalizado esteja completo e consistente e não ignore nenhuma data ou número. Siga estas diretrizes para garantir que seu calendário personalizado seja válido.

- Todos os campos estão presentes para cada data de referência.
- Os campos são do tipo de dados correto.
- A primeira entrada na tabela é a primeira data de referência.
- As datas de referência estão em ordem cronológica.
- A data de referência inclui todos os dias do ano, mesmo que não haja dados comerciais para esse dia.
- O dia do ano, a semana do ano, o mês do ano e o trimestre do ano começam com 1 e aumentam em 1 sem números omitidos.
- São 7 dias em uma semana. Se um ano terminar com uma semana parcial, o ano seguinte deve começar com uma semana parcial, de modo que as 2 semanas somem 7 dias. Por exemplo, se a semana 53 de um ano tiver apenas 2 dias, a semana 1 do ano seguinte deverá conter 5 dias para formar uma semana de 7 dias, e a semana 2 conterá os dias 6 a 12.
- O nome do mês é o mesmo para cada número de mês em todos os anos no calendário.
- São 4 trimestres em um ano.
- Cada trimestre começa e termina com um mês completo. Os meses não podem ser divididos em trimestres.
- Os dados contêm os 2 anos civis anteriores. As métricas com uma comparação com o ano anterior usam essas datas para determinar a comparação correta.
- Os dados estão completos até o final de um ano personalizado. Se os dados futuros forem inseridos em um novo ano personalizado, inclua o conjunto completo de datas para esse ano, mas não inclua mais de 4 anos após o final do ano personalizado atual.

O Tableau Pulse valida os campos no calendário personalizado. Se houver um problema com seu calendário personalizado, você verá um erro que vai ajudar a solucionar problemas do calendário.

| Problema | Exemplo de mensagem de erro |
| --- | --- |
| Data de referência ignorada | Há uma data de referência ignorada para a data antes de 1º de fevereiro de 2026. O calendário personalizado deve incluir todas as datas em um ano. |
| Data de referência duplicada | Há uma entrada duplicada para 1º de fevereiro de 2026. Cada data de referência deve aparecer apenas uma vez. |
| Dia do ano ignorado | Há um dia do ano ignorado em 1º de fevereiro de 2026. O dia do ano deve aumentar em 1 sem números ignorados. |
| Semana do ano ignorada | Há uma semana do ano ignorada em 1º de fevereiro de 2026. A semana do ano deve aumentar em 1 sem números ignorados. |
| Semana do ano incompleta | Há uma semana do ano incompleta para a semana anterior a 1º de fevereiro de 2026. Uma semana deve ter 7 dias. |
| Não há dias suficientes no ano para que a semana do ano seja possível | A semana do ano em 1º de fevereiro de 2026 não é válida. Uma semana deve ter 7 dias. |
| Mês do ano ignorado | Há um mês do ano ignorado em 1º de fevereiro de 2026. O mês do ano deve aumentar em 1 sem números ignorados. |
| Nome do mês inconsistente | Há um nome de mês inconsistente em 1º de fevereiro de 2026. O nome do mês deve ser o mesmo para cada mês do ano correspondente. |
| Nome do mês ausente | Não há nome de mês em 1º de fevereiro de 2026. Todos os campos são obrigatórios para cada data de referência. |
| Nome do mês duplicado | O nome do mês em 1º de fevereiro de 2026 já está em uso para outro número de mês. O nome do mês deve corresponder a um único número de mês. |
| Trimestre ignorado | Há um trimestre ignorado em 1º de fevereiro de 2026. O trimestre deve aumentar em 1 sem números ignorados. |
| Trimestres insuficientes | Há menos de 4 trimestres para o ano que termina em 31 de janeiro de 2026. Um ano deve ter 4 trimestres. |
| Trimestre extra | Há mais de 4 trimestres em um ano que começa em 31 de janeiro de 2026. Um ano deve ter 4 trimestres. |
| Não há meses suficientes no ano para que o trimestre seja possível | O trimestre que começa em 1º de fevereiro de 2026 não é válido. O trimestre não pode ser superior ao mês do ano. |
| Ano ignorado | Há um ano ignorado em 1º de fevereiro de 2026. O ano deve aumentar em 1 sem números ignorados. |
| O campo não começa em 1 | O primeiro dia, a primeira semana, o primeiro mês ou o primeiro trimestre do ano tem um valor diferente de 1 para o ano que começa em 1º de fevereiro de 2026. Esses campos devem começar com 1 no início de um ano. |
| O valor é menor que 1 | O dia, a semana, o mês ou o trimestre do ano é 0 ou um valor negativo em 1º de fevereiro de 2026. Este campo deve começar com 1. |
| O calendário termina antes da data atual | O calendário personalizado termina em 30 de novembro de 2025 e não cobre o período atual. Inclua as datas de referência até o final do ano atual do calendário personalizado. |

### Exemplo de calendário personalizado

Para entender como estruturar seu calendário personalizado, [baixe um exemplo de calendário personalizado](http://help.tableau.com/samples/pt-br/pulse/pulse_custom_calendar.csv). A tabela abaixo mostra dez linhas do exemplo de calendário personalizado.

| Data de referência | Dia do ano | Semana do ano | Mês do ano | Nome do mês | Trimestre | Ano |
| --- | --- | --- | --- | --- | --- | --- |
| 01/01/2025 | 333 | 48 | 11 | Dezembro | 4 | 2024 |
| 02/01/2025 | 334 | 48 | 11 | Dezembro | 4 | 2024 |
| 03/01/2025 | 335 | 48 | 11 | Dezembro | 4 | 2024 |
| 04/01/2025 | 336 | 48 | 11 | Dezembro | 4 | 2024 |
| 05/01/2025 | 337 | 49 | 12 | Janeiro | 4 | 2024 |
| 06/01/2025 | 338 | 49 | 12 | Janeiro | 4 | 2024 |
| 07/01/2025 | 339 | 49 | 12 | Janeiro | 4 | 2024 |
| 08/01/2025 | 340 | 49 | 12 | Janeiro | 4 | 2024 |
| 09/01/2025 | 341 | 49 | 12 | Janeiro | 4 | 2024 |
| 10/01/2025 | 342 | 49 | 12 | Janeiro | 4 | 2024 |

## Requisitos para limites e metas de fonte de dados

Há duas maneiras de definir metas e limites: manualmente ou como parte da fonte de dados. Uma meta ou um limite manual é simplesmente um número estático inserido para uma métrica individual, portanto, não há requisitos de fonte de dados. Um limite ou uma meta de fonte de dados é definida no nível de definição. Essas metas ou limites usam um campo de sua fonte de dados para mostrar um valor dinâmico nas métricas com base nessa definição. Para obter mais informações, consulte [Configurar limites e metas de fonte de dados](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#ds-goal) e [Definição de limites e metas manuais com o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_goals.htm).

Se você quiser incluir um limite ou uma meta de fonte de dados como parte de uma definição de métrica, há considerações adicionais sobre a fonte de dados.

- Inclua o campo que especifica os valores da meta ou do limite como parte da fonte de dados à qual a definição se conecta. As definições de métricas se conectam a apenas uma única fonte de dados, portanto, você não pode se conectar a uma fonte de dados separada para esses dados.
- Se os dados de meta ou limite estiverem em uma tabela separada dos dados de definição principal, crie uma relação entre as duas tabelas. Se você unir as tabelas em vez de relacioná-las, a fonte de dados poderá acabar com valores de meta ou limite duplicados. Para obter informações sobre a criação da de dados, consulte [Usar relações para análise de dados de várias tabelas](https://help.tableau.com/current/online/pt-br/datasource_multitable_normalized.htm).
- Se você quiser que uma meta ou um limite mais detalhado apareça quando os usuários aplicarem filtros dimensionais em métricas, inclua esse nível de granularidade nos seus dados. Caso contrário, o Tableau Pulse exibe o valor total da meta ou do limite para uma dimensão, mesmo que os dados sejam filtrados para um subconjunto de valores.

Essas duas tabelas mostram fontes de dados de exemplo com objetivos de granularidade diferente. Se não houver dados de meta ou de limite para cada linha, por exemplo, no caso em que há apenas uma meta mensal, inclua esse valor apenas uma vez. Não duplique o valor em cada linha.

Metas diárias para cada valor em uma dimensão
| Data | Executivo de contas | Vendas | Meta de vendas (diária) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 600 |
| 01/06/2025 | Jane Johnson | 505 | 700 |
| 01/06/2025 | Laura Rodriguez | 623 | 650 |
| 02/06/2025 | Fred Suzuki | 678 | 600 |
| 02/06/2025 | Jane Johnson | 527 | 700 |
| 02/06/2025 | Laura Rodriguez | 656 | 650 |
| 03/06/2025 | Fred Suzuki | 607 | 600 |
| 03/06/2025 | Jane Johnson | 753 | 700 |
| 03/06/2025 | Laura Rodriguez | 558 | 650 |

 Metas mensais para cada valor em uma dimensão
| Data | Executivo de contas | Vendas | Meta de vendas (mensal) |
| --- | --- | --- | --- |
| 01/06/2025 | Fred Suzuki | 658 | 15000 |
| 01/06/2025 | Jane Johnson | 505 | 17000 |
| 01/06/2025 | Laura Rodriguez | 623 | 16000 |
| 02/06/2025 | Fred Suzuki | 678 |  |
| 02/06/2025 | Jane Johnson | 527 |  |
| 02/06/2025 | Laura Rodriguez | 656 |  |
| 03/06/2025 | Fred Suzuki | 607 |  |
| 03/06/2025 | Jane Johnson | 753 |  |
| 03/06/2025 | Laura Rodriguez | 558 |  |