---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e98a3201909cf3a21d8742082ed78826f0c6af592b9c060859a01b28fa456cb
title: Fontes de dados combináveis
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b85a0d79aa9fa73cb8790e7847b45d68584c053178848d7c44046a5119e1b2fd
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Fontes de dados combináveis

A partir do Tableau 2026.2, você pode compor fontes de dados publicadas (PDS) e estender e publicar uma fonte de dados publicada.

- **Componha fontes de dados publicadas**: relacione várias fontes de dados publicadas em seu modelo de dados e use o resultado combinado como uma nova fonte de dados publicável, deixando as fontes de dados originais intactas.
- **Publique uma fonte de dados publicada estendida**: conecte-se a uma fonte de dados publicada, substitua definições semânticas (como renomear campos ou criar novos cálculos) e publique a versão modificada como uma nova fonte de dados.

## Exemplo da livraria

Considere duas PDSs existentes, (1) _Vendas da livraria_ e (2) _Livro, Edição e Publicador_.Imagine que cada livreiro tem sua própria fonte de dados de vendas, _Vendas da livraria_, e a fonte de dados _Livro, Edição e Publicador_ é mantida de forma centralizada pelo depósito.

Se você for um livreiro local, poderá se conectar a _Vendas da livraria_ na sua loja e a _Livro, Edição e Publicador_ no armazém.Na guia Fonte de dados, a interface do usuário coloca contêineres ao redor de cada fonte de dados individual para dar maior clareza.Você pode criar um relacionamento entre as fontes de dados para criar a nova fonte de dados composta, _Vendas detalhadas_.

![um modelo de dados chamado Vendas detalhadas com duas PDSs conectadas por um noodle de relacionamento](/tableau/current/pt-br/pro/desktop/pt-br/Img/pds_detailedsales.png)

Se você abrir uma planilha e alterar a semântica no painel Dados, estará **estendendo** a fonte de dados _Vendas detalhadas_.Por exemplo, você pode criar um campo calculado para **Preço de venda** com a fórmula `[Price]*(1-[Discount])`.**Preço** vive na tabela Edição de _Livro, Edição e Publicador_ e **Desconto** vive na união Vendas de _Vendas de livrarias_.

Para compartilhar sua nova fonte de dados com outras pessoas em sua loja, você pode publicar seu trabalho como uma fonte de dados própria composta e estendida.

## Publicar uma fonte de dados publicada estendida

No Tableau 2026.2 e posterior, você pode publicar suas substituições semânticas em uma PDS em vez de manter essas modificações em uma pasta de trabalho como uma fonte de dados local.

1. Conecte-se com uma fonte de dados publicada.
2. Faça suas modificações, ou seja, adicione cálculos, faça conjuntos ou altere nomes e propriedades de campos.No contexto da extensão das fontes de dados, elas são chamadas de **substituições**.
3. Publique sua versão da fonte de dados, usando um nome exclusivo e descritivo.

## Compor uma fonte de dados publicada

No Tableau 2026.2 e posterior, várias fontes de dados publicadas podem estar relacionadas entre si em uma pasta de trabalho ou no bloco de notas de uma nova fonte de dados publicada.Melhor ainda, o modelo de dados contendo vários PDSs pode ser publicado como uma nova fonte de dados publicada.

1. Conecte-se com uma fonte de dados publicada.
2. Na tela da guia Fonte de dados, use o botão **Adicionar fonte de dados publicada** para conectar-se a fontes de dados publicadas adicionais.
    
    **Nota**: a composição só é suportada entre fontes de dados publicadas.Você não pode compor um arquivo simples local diretamente em uma fonte de dados publicada.Publique o arquivo simples primeiro e use-o como uma fonte de dados publicada.
3. Configure uma relação entre tabelas nas fontes de dados.
4. (Opcional) Estenda as fontes de dados conforme desejado, ou seja, altere nomes de campos ou crie cálculos.
5. (Opcional) Publique com um nome exclusivo e descritivo.

## Herança e atualização de dados

**Tipo de conexão**

Ao usar uma fonte de dados publicada em uma fonte de dados estendida ou composta, pense cuidadosamente se deseja se conectar em tempo real ou fazer uma extração.

No exemplo anterior, se o depósito adicionasse novos títulos à fonte de dados _Livro, Edição e Publicador_, quando esses títulos irão aparecer na fonte de dados _Vendas detalhadas_ depende do tipo de conexão.

- Se você se conectou em tempo real, à medida que o depósito atualiza sua fonte de dados, _Vendas detalhadas_ reflete os novos dados sempre que são recarregados ou atualizados.
- Se você fez uma extração, _Vendas detalhadas_ contém uma extração de _Livro, Edição e Publicador_, não uma nova extração de sua fonte de dados subjacente.Ao procurar os novos títulos em _Vendas detalhadas_, lembre-se de quando _Livro, Edição e Publicador_ for atualizado.

**Substituições**

Quando você estende uma fonte de dados, está colocando as alterações em camadas na PDS subjacente, não alterando a fonte diretamente.Se você substituir atributos da fonte de dados subjacente, ou seja, se renomeou um campo, por exemplo, uma atualização na fonte de dados subjacente não irá desfazer as alterações.

A qualquer momento é possível abrir o menu da fonte de dados local e revisar as substituições feitas.

![o menu de fonte de dados mostrando a opção de revisar substituições](/tableau/current/pt-br/pro/desktop/pt-br/Img/pds_reviewoverridesmenu.png)

A caixa de diálogo **Revisar substituições** fornece um resumo do que foi adicionado, alterado ou modificado de alguma forma.Você pode selecionar várias substituições para redefinir com um único clique.

![uma caixa de diálogo Revisar substituições de exemplo, mostrando substituições adicionadas, alteradas e ocultas](/tableau/current/pt-br/pro/desktop/pt-br/Img/pds_reviewoverridesdialog.png)

No Tableau 2026.2, a caixa de diálogo Revisar substituições rastreia:

- Renomear campos
- Criar cálculos
- Criar grupos
- Criar compartimentos
- Combinar campos
- Ocultar campos

**Observação**: o roteiro inclui planos para substituições adicionais, como modificar descrições de campos; mudanças entre discreto/contínuo e medida/dimensão; tipo de dados; início do ano fiscal; e padrões para classificação, cor e forma.No entanto, elas não são rastreadas nas substituições a partir do Tableau 2026.2.

## Detalhes de terminologia

Uma **fonte de dados publicada (PDS)** é uma fonte de dados publicada no Tableau Cloud ou no Tableau Server e autônoma.PDSs podem ser criadas na Web ou publicadas pelo Tableau Desktop.As fontes de dados publicadas podem ser estendidas e compostas.“Estender” remete à substituição (ou seja, adicionar ou alterar) definições semânticas.“Compor” envolve a combinação de várias fontes de dados publicadas.

Uma fonte de dados local é a fonte de dados tal como existe em uma pasta de trabalho.Uma fonte de dados local pode ser um arquivo simples, uma conexão direta ou virtual com um banco de dados ou uma conexão com uma fonte de dados publicada.**Estender** acontece dentro da fonte de dados local.O novo comportamento no Tableau 2026.2 é a capacidade de publicar a fonte de dados estendida em vez de manter as extensões localmente na pasta de trabalho como uma fonte de dados local.

Uma **fonte de dados composta** é uma fonte de dados cujo modelo de dados contém duas ou mais fontes de dados publicadas.Antes do Tableau 2026.2, a combinação de fontes de dados publicadas só era possível de planilha em planilha com a combinação de dados, que só podia ser publicada como uma pasta de trabalho e não uma PDS.No Tableau 2026.2 e posterior, você pode relacionar fontes de dados publicadas entre si e publicar o resultado como uma nova fonte de dados.

## Acesso a fonte de dados

Quando for trabalhar com fontes de dados estendidas ou compostas, você deve ter acesso a todas as fontes de dados envolvidas.Não existe acesso parcial a uma fonte de dados composta.Ou seja, se um usuário não tiver permissão para se conectar à fonte de dados _Vendas da livraria_ do exemplo anterior, ele estará completamente impossibilitado de acessar a fonte de dados composta _Vendas detalhadas_.

## Limites de dependência

Fontes de dados compostas ou estendidas são criadas em outras fontes de dados publicadas, formando uma cadeia de dependências.Para garantir o desempenho e a confiabilidade, o Tableau limita o número de fontes de dados publicadas das quais uma fonte de dados composta ou estendida pode depender, bem como o nível de aninhamento permitido.

- **Dependências totais**: o número de fontes de dados publicadas na linhagem upstream de uma fonte de dados (ela própria, somada a todas as PDS das quais ela se baseia).
    
    - Se a mesma fonte de dados publicada aparecer várias vezes na cadeia de dependência de PDS, o Tableau vai contá-la uma vez para cada uso.Uma fonte de dados que reutiliza a mesma PDS upstream em vários lugares pode atingir o limite de dependências total, mesmo quando o número de PDS distintas for menor.
- **Profundidade de aninhamento**: o comprimento da cadeia mais longa de fontes aninhadas.Uma fonte de dados criada diretamente em uma fonte de dados publicada tem uma profundidade de 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Limite</td><td>Padrão</td><td>Mensagem de erro</td><td>Verificado quando</td></tr><tr><td>Fontes de dados por fonte de dados composta</td><td>500</td><td>Excesso de fontes de dados nesta fonte de dados composta.</td><td>Você abre ou usa uma fonte de dados composta, incluindo o carregamento de uma pasta de trabalho usando a fonte de dados.</td></tr><tr><td>Dependências totais</td><td>100</td><td>A publicação de uma fonte de dados com mais de 100 dependências de PDS não é aceita.</td><td>Você publica uma fonte de dados composta.</td></tr><tr><td>Profundidade de aninhamento</td><td>20</td><td>A publicação de uma fonte de dados com mais de 20 camadas aninhadas não é aceita.</td><td>Você publica uma fonte de dados composta.</td></tr></tbody></table>

É importante observar que esses limites de dependência são proteções de engenharia, e a maioria das fontes de dados nunca vai alcançá-los.

### Por que os limites de publicação são menores do que os limites gerais

Manter os limites de publicação (100/20) menores do que o limite geral (500) evitará erros se uma fonte upstream adicionar suas próprias dependências posteriormente.Esse buffer ajuda a manter as fontes downstream funcionando, mesmo quando ocorrem complexidades upstream.

### Limitações de fontes de dados publicadas compostas

**Extrações**

No Tableau 2026.2, apenas fontes de dados compostas em tempo real podem ser publicadas como um ativo de fonte de dados independente.No entanto, é possível publicar uma pasta de trabalho contendo uma fonte de dados composta e extraída.A extração deve ser realizada no Tableau Desktop porque a extração de fontes de dados compostas na Web não está disponível nesta versão.Essas limitações de extração estão dentro do roteiro de correção em versões futuras.

**Conexões de dados**

Nem todos os conectores de dados são compatíveis com fontes de dados compostas.As fontes de dados combináveis não estão disponíveis em cubos ou conexões usando procedimentos armazenados.Além disso, como pré-requisito para suportar fontes de dados combináveis, um conector deve aceitar uniões cruzadas de banco de dados, uniões de colunas à esquerda e expressões de nível de detalhe (LODs).

Os conectores de dados incompatíveis específicos incluem:

- Firebird 3
- Google Analytics
- JSON (porque JSON é aceito apenas como uma única tabela)
- Microsoft SQL Server Analysis Services
- Odata
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP Connector

**Uniões de colunas entre banco de dados em fontes de dados compostas**

No Tableau 2026.2, as uniões de colunas entre bancos de dados são usadas em fontes de dados compostas em todos os casos, mesmo se as PDSs usarem as mesmas conexões e credenciais de banco de dados.Otimizações de desempenho para evitar esse comportamento em conexões idênticas estão no roteiro para versões futuras.

**Credenciais inseridas**

Na primeira versão de fontes de dados combináveis (junho e julho de 2026), as credenciais inseridas não são retidas para fontes de dados publicadas em fontes de dados compostas.Em vez disso, os usuários são solicitados a fornecer o nome de usuário e a senha do banco de dados, apesar das credenciais inseridas da fonte de dados subjacente.Esse problema foi resolvido no Tableau Cloud 2026.2.5 e posterior, e na versão de manutenção 2026.2.1 e posterior do Tableau Server e do Tableau Desktop.