---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd3fbfa5f252a1beb5386199fdc7347d520b89d315405b9ca38515b7c301816e
title: Formatar números e valores Nulos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53a53f6e79aed473b568e99f81a214182c6d2861fb3bd7a22d846ded5b22f076
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Formatar números e valores Nulos

Você pode especificar o formato dos valores numéricos exibidos em sua visualização, incluindo medidas, dimensões, parâmetros, campos calculados e rótulos de eixo.Ao especificar um formato numérico, você pode selecionar um conjunto de formatos padrão, como número, moeda, científico e porcentagem.Você também pode definir um formato de número personalizado com a opção de incluir caracteres especiais.

Quando uma medida contém valores nulos, você pode usar a formatação para lidar com os valores nulos de uma maneira diferente, como substituir valores nulos por zeros ou ocultá-los.

## Para Tableau Desktop

### Especificar um formato de número

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em um número na exibição e selecione Formatar.
2. No painel Formatar, clique no menu suspenso Números.
3. Selecione um formato de número.
    
    Alguns formatos requerem configurações adicionais.Por exemplo, caso Científico seja selecionado, também será necessário especificar o número de casas decimais.
    
    ![Painel de formatação com opções para selecionar a quantidade de casas decimais para números científicos.](/tableau/current/pt-br/public/desktop/pt-br/Img/numbers1.png)

Esta é uma lista dos formatos de número e das opções associadas que estão disponíveis no Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">FORMATO DE NÚMERO</td><td style="text-align: center;">OPÇÕES DE FORMATO</td></tr><tr><td><b>Automático</b>: o formato é selecionado automaticamente com base no formato especificado pela fonte de dados ou pelos dados contidos no campo.</td><td>Nenhuma.</td></tr><tr><td><b>Número (padrão)</b>: o formato se baseia na localidade selecionada.</td><td><b>Localidade</b>:o formato de número é alterado com base no local geográfico selecionado.</td></tr><tr><td><b>Número (personalizado)</b>: o formato é personalizado de acordo com a sua preferência.</td><td><p><b>Casas decimais</b>: o número de casas decimais a serem exibidas.</p><p><b>Valores negativos</b>: como os valores serão exibidos.</p><p><b>Unidades</b>: o número será exibido usando as unidades especificadas.Por exemplo, se o número for 20.000 e as unidades em milhar, o número será exibido como 20K.</p><p><b>Prefixo/Sufixo</b>: caracteres que precederão e seguirão cada número exibido.</p><p><b>Incluir separadores de milhares</b>: em que o número mostrará separadores a cada milhar (exemplo: 100.000 vs. 100000).</p></td></tr><tr><td><b>Moeda (padrão)</b>: o formato e o símbolo de moeda se baseiam na localidade selecionada.</td><td><b>Localidade</b>: formato de moeda baseado no local geográfico selecionado.</td></tr><tr><td><b>Moeda (personalizada)</b>: o formato e o símbolo de moeda são personalizados de acordo com a sua preferência.</td><td><p><b>Casas decimais</b>: o número de casas decimais a serem exibidas.</p><p><b>Valores negativos</b>: como os valores serão exibidos.</p><p><b>Unidades</b>: o número será exibido usando as unidades especificadas.Por exemplo, se o número for 20.000 e as unidades em milhar, o número será exibido como 20K.</p><p><b>Prefixo/Sufixo</b>: caracteres que precederão e seguirão cada número exibido.</p><p><b>Incluir separadores de milhares</b>: em que o número mostrará separadores a cada milhar (exemplo: 100.000 vs. 100000).</p></td></tr><tr><td><b>Científico</b>: os números são exibidos em notação científica.</td><td><b>Decimal</b>: o número de casas decimais a serem exibidas.</td></tr><tr><td><b>Porcentagem</b>: os números são exibidos como uma porcentagem com o símbolo de percentual.O valor de 1 é interpretado como 100% e 0 como 0%</td><td><b>Decimal</b>: o número de casas decimais a serem exibidas.</td></tr><tr><td><b>Personalizado</b>: o formato se baseia totalmente no que foi especificado nas opções de formato.</td><td><b>Personalizado</b>: digite o formato desejado, incluindo os caracteres especiais (opcional).Consulte “Definir um formato de número personalizado” para obter detalhes.</td></tr></tbody></table>

### Dimensionar valores automaticamente

Com o token `[scale]`, você pode formatar cadeias de caracteres de números personalizadas para dimensionar dinamicamente os valores e anexar os sufixos do Sistema internacional de unidade (SI) apropriados com base em sua magnitude.

Esse token é ideal quando um único campo abrange várias magnitudes (como milhares e milhões), o que garante que cada valor seja exibido claramente em um formato legível, evitando a necessidade de uma unidade uniforme em toda a coluna.

Embora as Unidades de exibição (como Milhares, milhão ou bilhões) imponham uma única unidade fixa em todos os valores em um campo, o token `[scale]` aplica o dimensionamento dinâmico por valor individual.

- **Unidades de exibição**: melhor para impor unidades uniformes em todos os números.
- **Token `[scale]`**: melhor para formatação adaptável, em nível de valor em um único campo.

#### Como o token `[scale]` funciona

Aplicando `[scale]` a um formato personalizado aciona o seguinte processo:

- O Tableau avalia cada ponto de dados individualmente.
- Os valores são divididos por potências de 1.000, conforme apropriado.
- A saída é anexada com um sufixo SI correspondente.

#### Exemplos de formatação de valor escalonado

Usando 0.0`[scale]`:

- 12 renderizações como 12,0
- 1.000 renderizações como 1,0k
- 1.500.000 renderizações como 1,5M
- 2.300.000.000 renderizações como 2,3G
- 0,004 é renderizado como 4,0m

#### Usar `[scale]` em uma cadeia de caracteres de valor personalizada

1. Clique com o botão direito (ou pressione Control + clique no macOS) no número de destino na sua exibição e escolha Formatar.
2. Vá para o painel Formatar, abra o menu suspenso Números e selecione Personalizado.
3. Insira o token `[scale]` na caixa de entrada Formatar (por exemplo, `0.0[scale]`).

#### Observações importantes sobre sufixos e unidades

- `[scale]` utiliza prefixos SI padrão, incluindo `k`, `M`, `G` e `T` para números maiores e `m`, `µ` e `n` para números menores.
- Os prefixos de unidade SI são diferentes dos rótulos Unidades de exibição padrão.Por exemplo, 1.000.000.000 é exibido usando `G` (giga) em vez de `B` (bilhões).
- A marca `[scale]` é digitada diretamente na cadeia de texto de formatação do número personalizado.

### Definir um formato de número personalizado

Para aplicar um formato de número personalizado à sua visualização:

1. Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em um número na exibição e selecione Formatar.
2. No painel Formatar, clique no menu suspenso Números e selecione Personalizar.
3. No campo Formato , defina suas preferências de formatação usando a seguinte sintaxe:`Positive number format;Negative number format;Zero values`.

Ao definir seu código de formato de número, lembre-se de que:

- Você pode especificar a formatação para até três tipos de números na seguinte ordem: números positivos, números negativos e zeros.
- Cada tipo de número deve ser separado por um ponto e vírgula (;).
- Se você especificar apenas um tipo de número, o formato desse tipo será usado para todos os números.
- Se você especificar dois tipos de números, o formato do primeiro tipo será aplicado a números positivos e zeros, enquanto o formato do segundo tipo será aplicado a números negativos.
- Se você ignorar tipos em seu código de formato de número, deverá incluir um ponto e vírgula (;) para cada um dos tipos ausentes.

#### Exemplos de formatos de números personalizados

Consulte a tabela a seguir para obter exemplos de códigos de formato de número personalizado comumente usados que você pode usar em sua visualização.

A sintaxe tem três partes: `<positive number format>;<negative number format>;<zero format>` separados por ponto e vírgula.

<table class="table--plain"><tbody><tr><td style="text-align: center;">CASO DE USO</td><td><p style="text-align: center;">SINTAXE DO CÓDIGO DE NÚMERO</p></td><td style="text-align: center;">SAÍDA DE EXEMPLO</td></tr></tbody><tbody><tr><td>Mostrar apenas valores positivos</td><td><p>#,##; ;</p><p>(observe um espaço em branco após o 2º e 3º ponto e vírgula)</p></td><td>Valores positivos: 1.234<br>Valores negativos: (somente o espaço em branco é exibido)<br>Valores zero: (somente o espaço em branco é exibido)</td></tr><tr><td>Mostrar apenas valores negativos</td><td>;-#,##;</td><td>Valores positivos: (nada é exibido)<br>Valores negativos: -1.234<br>Valores zero: (nada é exibido)</td></tr><tr><td>Mostrar apenas valores zero</td><td>;;0;</td><td>Valores positivos: (nada é exibido)<br>Valores negativos: (nada é exibido)<br>Valores zero: 0</td></tr><tr><td>Ocultar valores zero</td><td>#,###;-#,###;;</td><td>Valores positivos: 1.234<br>Valores negativos: -1.234<br>Valores zero: (nada é exibido)</td></tr><tr><td>Mostrar valores negativos entre parênteses</td><td>#,###;(#,###);;</td><td>Valores positivos: 1.234<br>Valores negativos: (1.234)<br>Valores zero: (nada é exibido)</td></tr><tr><td>Adicionar um prefixo de caractere a um valor</td><td>$#,###.##;-$#,###.##;$0;</td><td>Valores positivos: $1.234,56<br>Valores negativos: -$1.234,56<br>Valores zero: $0</td></tr><tr><td>Adicionar um sufixo de caractere a um valor</td><td>#%;-#%;0%;</td><td>Valores positivos: 12%<br>Valores negativos: -34%<br>Valores zero: 0%</td></tr><tr><td>Adicionar descritores de texto</td><td>"$"#,#" Excedente";"$"-##" Escassez"; "$"0;</td><td>Valores positivos: $1.234 Excedente<br>Valores negativos: $-1.234 Escassez<br>Valores zero: $0</td></tr></tbody></table>

Existem várias maneiras de personalizar o formato do número para atender às suas necessidades.Para obter mais orientações e exemplos de código, consulte [Revisrar as diretrizes para personalizar um formato de número](https://support.microsoft.com/pt-br/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) na Base de Conhecimento da Microsoft.

**Observação:** há pequenos desvios entre as opções descritas pela Microsoft e as disponíveis no Tableau.Por exemplo, os formatos de número personalizados que alinham o texto nas colunas não são relevantes no Tableau.Além disso, os formatos de número personalizados para o texto do código de cores não são aplicáveis porque você pode aplicar cores ao texto usando o cartão Marcas.(Para obter mais informações sobre a aplicação da cor, consulte [Controlar a aparência das marcas na exibição](https://help.tableau.com/current/pro/desktop/pt-br/viewparts_marks_markproperties.htm).)Certifique-se de usar apenas formatos de número personalizados que se aplicam ao Tableau.

#### Incluir caracteres especiais em um formato de número personalizado

Um dos benefícios da formatação de número personalizada é a capacidade de incluir caracteres ou símbolos especiais.Os símbolos podem facilitar a compreensão rápida de comparações entre medidas e cálculos em sua visualização.

Por exemplo, digamos que você queira mostrar uma comparação mensal dos lucros de três dos produtos mais vendidos da sua empresa.Em vez de usar o rótulo padrão para mostrar que o lucro desses produtos mudou +5%, -2% e 0% do rótulo do mês passado, você pode definir o formato de número personalizado da seguinte forma para mostrar essas alterações como ▲5%,▼ 2% e ►0.

![Formato de número personalizado definido usando caracteres especiais](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomNumberFormatCode.png)

### Definir o formato de número padrão para um campo

Clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em um campo no painel Dados e selecione Propriedades padrão > Formato de número.

Na caixa de diálogo subsequente, especifique um formato de número para ser usado sempre que o campo for adicionado à exibição.O formato de número padrão é salvo com a pasta de trabalho.Também é exportado quando você exporta as informações de conexão.

**Observação:** a formatação de números usando o painel Formatar substitui qualquer formatação que você possa ter aplicado em outro lugar.

### Formatar uma medida como moeda

A exibição na imagem a seguir mostra o lucro ao longo do tempo.Observe que os valores do lucro no eixo vertical não estão formatados como moeda.

![](/tableau/current/pt-br/public/desktop/pt-br/Img/FormattingNumbersDates_InitialView.png)

**Para formatar os números como moeda:**

1. Clique com o botão direito do mouse no eixo Lucro e escolha **Formatar**.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/FormattingNumbersDates_FormatAxis.png)
2. Na guia Eixo do painel Formatar, em Escala, selecione a lista suspensa **Números** e, em seguida, selecione uma das seguintes opções:
    
    **Moeda (Padrão)** para adicionar um sinal de dólar e duas casas decimais para os números.
    
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Moeda (personalizada)** para especificar o número de casas decimais, como tratar os valores negativos, as unidades, se um prefixo ou sufixo e separadores de caractere devem ser incluídos.

### Usar a localidade para especificar formatos de número

Por padrão, o Tableau usa as configurações de região e idioma do seu computador para formatar números.Mas uma das opções é definir explicitamente uma localidade diferente no painel **Formatar**.

As etapas seguintes mostram como definir o franco suíço, usando a mesma exibição da seção anterior.

1. Clique com o botão direito do mouse no eixo Lucro e escolha **Formatar**.
2. Na guia Eixo, em Escala, selecione a lista suspensa **Números** e, em seguida, **Moeda (padrão)**.
3. Na lista suspensa **Localidade**, os itens aparecem no formato **Idioma (país)**.Para este exemplo, selecione **Alemão (Suíça)**.A exibição atualiza para mostrar os números das vendas como francos suíços, formatados para o idioma alemão.

**Dica:** é possível alterar a configuração de moeda padrão, de modo que toda vez que a medida de Lucro for arrastada para uma exibição, ela usará as configurações desejadas.No painel Dados, clique com o botão direito em **Lucro** (ou outra medida monetária) e selecione **Propriedades padrão** > **Formato de número**.Em seguida, formate o campo conforme mostrado acima.

### Formatar valores nulos

Quando uma medida contém valores nulos, geralmente eles serão plotados em uma exibição como zero.No entanto, às vezes, isso altera a exibição e você acaba suprimindo todos os valores nulos de uma vez.Você pode formatar cada medida para manipular valores nulos de uma única forma.

**Para formatar valores nulos para um determinado campo:**

1. Clique com o botão direito do mouse na exibição que tem valor nulo (ou clique pressionando a tecla Control no Mac) e escolha Formatar.
2. Vá para a guia **Painel**.
3. Na área Valores especiais, especifique se o campo deve mostrar o valor nulo usando um indicador no canto inferior direito da exibição, plotá-los em um valor padrão (como zero para campos numéricos), ocultar os valor, mas conectar linha, ou ocultar e quebrar a linha para indicar que o valor nulo existe.
    
    ![Painel de formatação com opções sobre como mostrar valores nulos.](/tableau/current/pt-br/public/desktop/pt-br/Img/nullvalues3.png)
4. Se o texto for especificado no campo **Texto,** ele aparecerá na exibição para valor nulo quando os rótulos de marca estiverem ativados.Consulte [Mostrar e ocultar rótulos de marca](https://help.tableau.com/current/pro/desktop/pt-br/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Observação**: a área Valores especiais não está disponível para dimensões ou medidas discretas.

## Para Tableau Server ou Tableau Cloud

### Especificar um formato de número

Ao criar uma exibição na Web, é possível especificar o formato de número de um campo usado na exibição.

1. No modo de criação na Web, clique com o botão direito do mouse na exibição e selecione **Formatar número**.
    
    ![Menu de contexto de medição com opção para formatar números.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_numbers_web1.png)
2. Na caixa de diálogo exibida, selecione um formato de número.
    
    Alguns formatos fornecem cadeias de caracteres adicionais.Por exemplo, ao selecionar Moeda, você também pode especificar o número de casas decimais, bem como as unidades e a necessidade de incluir ou não separadores, como vírgulas.
    
    Neste exemplo, Vendas tem formatação de Moeda com as casas decimais e unidades de milhares (k).Os números de vendas na exibição são atualizados com essas definições.Os rótulos e dicas de ferramenta são atualizados também.
    
    ![Um menu suspenso com opções para formatar números como automáticos, número padrão, número personalizado, moeda padrão, moeda personalizada, porcentagem, científicos ou personalizados.](/tableau/current/pt-br/public/desktop/pt-br/Img/format_numbers_web2.png)
    
    Esta é uma lista dos formatos de número e das opções associadas que estão disponíveis no Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">FORMATO DE NÚMERO</td><td style="text-align: center;">OPÇÕES DE FORMATO</td></tr></tbody><tbody><tr><td><b>Automático</b>: o formato é selecionado automaticamente com base no formato especificado pela fonte de dados ou pelos dados contidos no campo.</td><td>Nenhuma.</td></tr><tr><td><b>Número (personalizado)</b>: o formato é personalizado de acordo com a sua preferência.</td><td><p><b>Casas decimais</b>: o número de casas decimais a serem exibidas.</p><p><b>Unidades</b>: o número será exibido usando as unidades especificadas.Por exemplo, se o número for 20.000 e as unidades em milhar, o número será exibido como 20K.</p><p><b>Incluir separadores</b>: se o número mostrará separadores a cada milhar (exemplo: 100.000 vs. 100000).</p></td></tr><tr><td><b>Moeda (personalizada)</b>: o formato e o símbolo de moeda são personalizados de acordo com a sua preferência.</td><td><p><b>Casas decimais</b>: o número de casas decimais a serem exibidas.</p><p><b>Unidades</b>: o número será exibido usando as unidades especificadas.Por exemplo, se o número for 20.000 e as unidades em milhar, o número será exibido como 20K.</p><p><b>Incluir separadores</b>: se o número mostrará separadores a cada milhar (exemplo: 100.000 vs. 100000).</p></td></tr><tr><td><b>Porcentagem (Personalizado)</b>: os números são exibidos como uma porcentagem com o símbolo de percentual.O valor de 1 é interpretado como 100% e 0 como 0%</td><td><b>Casas decimais</b>: o número de casas decimais a serem exibidas.</td></tr><tr><td><b>Científico (Personalizado)</b>: os números são exibidos em notação científica.</td><td><b>Casas decimais</b>: o número de casas decimais a serem exibidas.</td></tr></tbody></table>