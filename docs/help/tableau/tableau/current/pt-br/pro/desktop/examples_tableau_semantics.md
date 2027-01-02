---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e02b70b10c937524211e0d8e49e9616f64b2b4785305065fe85fb72f0296bf64
title: Semântica do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 527d1215c0c3ba21df831feb5366f6e67c05e5667f646e5dd2bc072075f2a81b
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Semântica do Tableau

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

O Data Cloud e Tableau Next aceitam a criação de modelos semânticos usando a plataforma de [Semântica do Tableau](https://www.tableau.com/pt-br/blog/what-is-tableau-semantics).Para obter mais informações, consulte [Criar um modelo semântico no Tableau semântica](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) e [Sobre modelos semânticos](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5).

Esses modelos semânticos podem ser usados diretamente no Data Cloud e Tableau Next ou também podem ser usados como uma fonte de dados no Tableau.

O conector da Semântica do Tableau foi lançado com o Tableau Desktop 2025.2.Esse conector conecta perfeitamente o Tableau aos modelos do Tableau Semantic criados no Data Cloud ou Tableau Next e está disponível para o Tableau Desktop e o Tableau Cloud.

## Conectar no Tableau Cloud ou Tableau Desktop

Conclua as etapas a seguir para conectar-se ao modelo de Semântica do Tableau no Tableau Cloud ou o Tableau Desktop (versão 2025.2 e posteriores).Os primeiros passos são os mesmos do conector Data Cloud.

1. Abra o menu **Dados**, em seguida **Nova fonte de dados**.(Se você acabou de iniciar o Tableau Desktop, ignore esta etapa.)
2. No painel **Conectar**, na seção **A um servidor**, selecione **Semântica do Tableau**.
3. Faça login e permita o acesso quando solicitado.
    
    > [!TIP]
    > 
    > A URL da instância deve ser a URL nomeada, como `https://mycompany.my.salesforce.com`, não `login.salesforce.com` ou uma URL com “lightning”.A URL da sua instância pode ser encontrada na página Meu domínio na configuração do Salesforce.Na sua organização do Salesforce: clique no **ícone de engrenagem** (Configuração).Na caixa Localização rápida, procure e selecione **Meu domínio**.Localize o campo **URL do meu domínio atual**.
4. Selecione o Espaço de dados.

## Conectar no Tableau Server

Siga as etapas relevantes para [Conectar o Tableau Server ao Salesforce Data Cloud](https://help.tableau.com/current/server/pt-br/config_oauth_sfdc_cdp.htm).

## Usar o conector da Semântica do Tableau

Um modelo semântico, por definição, contém mais do que apenas os dados.As informações semânticas contidas no modelo também são recuperadas pelo conector usando consultas de metadados semânticos.As consultas usam uma sintaxe de consulta que não especifica como obter os dados (quais uniões, como agregar etc.), mas, em vez disso, solicita os dados necessários e deixa o restante para o modelo semântico de origem.

As extrações não estão disponíveis para a Semântica do Tableau devido ao grau de funcionalidade que depende do modelo de dados de origem.

Os conectores semânticos funcionam de maneira ligeiramente diferente dos conectores padrão.Alguns recursos do Tableau são afetados quando você usa uma fonte de dados semântica.Isso é semelhante a limitações ou diferenças na funcionalidade ao [usar fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) e se deve ao controle mantido pela tecnologia de origem.

A maioria das funcionalidades funcionará conforme o esperado, mas há alguns lugares onde os comportamentos são diferentes.Às vezes, a funcionalidade do Tableau pode ser colocada em camadas sobre o modelo semântico, mas às vezes a funcionalidade do Tableau é totalmente bloqueada.

Muitos recursos semânticos funcionam normalmente, incluindo (mas não limitado a):

- Compartimentos
- Campos calculados - com algumas limitações: ATTR e funções de usuário não estão disponíveis
- Datas personalizadas
- Duplicar um campo - com algumas limitações: editar uma cópia não está disponível para cálculos do modelo semântico
- Propriedades do campo - converter entre medida e dimensão ou contínua e discreta
- Campos geográficos
- Grupos
- Ocultar campos
- Hierarquias
- Função da imagem para campos de URL
- Organizar o painel de dados por tabelas ou pastas
- Fazer um novo alias dos membros do campo
- Renomear campos
- Classificar
- Definir cores e formas padrão
- Dividir campos

As fontes de dados que usam o conector da Semântica do Tableau podem ser publicadas no Tableau Cloud ou no Tableau Server.

### Funcionalidade em camadas

A funcionalidade do Tableau às vezes pode ser colocada em camadas sobre a fonte do modelo semântico.Isso geralmente se aplica à funcionalidade criada no modelo semântico, mas pode ser modificada no Tableau.

A funcionalidade originalmente criada no modelo semântico, mas que pode ser estendida (criada, editada ou modificada) no Tableau, inclui:

- **Descrições de campos** podem ser editadas ou criadas localmente.
- **Agregação padrão** é retirada do modelo semântico, mas pode ser alterada no Tableau.Isso afeta apenas a agregação padrão quando o campo é usado em uma visualização do Tableau.
- **Classificação padrão**, como toda classificação em uma visualização, é realizada pelo Tableau, não enviada de volta à origem.
- **Formato de número** é retirado do modelo semântico, mas pode ser alterado no Tableau.
- **Alteração de tipos de dados** pode ser permitida, dependendo da origem do campo:
    - Para campos do modelo semântico, os usuários precisam fazer quaisquer alterações nos tipos de dados na fonte em vez de no Tableau
    - Para campos criados no Tableau, o tipo de dados pode ser alterado no Tableau.
- **Parâmetros** da fonte do modelo semântico permanecem disponíveis, e novos parâmetros podem ser adicionados localmente no Tableau.

Se essas definições semânticas forem alteradas no modelo subjacente, as atualizações não serão transferidas para o Tableau porque o Tableau solicitou o controle local.Para voltar às definições do modelo de origem, limpe ou reverta a definição (como limpar a classificação ou reverter o nome do campo).Em alguns casos, como recuperar uma descrição ou parâmetro de campo, limpe a descrição do campo ou exclua o parâmetro e, em seguida, atualize ou recarregue a fonte de dados.

### Funcionalidade controlada por modelo semântico

Às vezes, as definições de modelo semântico têm precedência e bloqueiam as personalizações do Tableau.Isso geralmente se aplica à funcionalidade específica da semântica, como a alteração de tipos de dados.O Tableau respeita as definições do modelo semântico e não permite modificações locais.

Funcionalidade indisponível ao usar um conector semântico:

- **Conjuntos** não podem ser criados no Tableau, e os conjuntos criados no modelo semântico não estão disponíveis no Tableau.
- **Campos combinados** não podem ser criados no Tableau, e os campos combinados criados no modelo semântico não estão disponíveis no Tableau.
- **Alteração de tipos de dados** pode ser permitida, dependendo da origem do campo:
    - Para campos do modelo semântico, os usuários precisam fazer quaisquer alterações nos tipos de dados na fonte em vez de no Tableau
    - Para campos criados no Tableau, o tipo de dados pode ser alterado no Tableau.
- **Calendários personalizados** não estão disponíveis.
- **Medidas desagregadas** não estão disponíveis porque o conector semântico passa dados agregados para o Tableau.
- **Exibição de dados subjacentes** não está disponível porque o conector semântico passa dados agregados para o Tableau.
- **Transformação de dados** (funcionalidade), como dinamização ou mesclagem de campos incompatíveis após uma união, não está disponível.
- **Filtros de contexto** não podem ser criados, embora outros tipos de filtro possam.
- Cálculos específicos estão indisponíveis, incluindo a função **ATTR()** e as **funções de usuário**.

Algumas funcionalidades de fontes de dados como um todo também não estão disponíveis, incluindo:

- Combinação de dados
- Extração de uma fonte de dados
- Substituição de uma fonte de dados

A ausência de conjuntos tem algumas ramificações que vão além do que podemos entender como semântica ou do que está claramente relacionado aos conjuntos.Algumas funcionalidades nativas do Tableau dependem de conjuntos em segundo plano.Com conjuntos indisponíveis para conectores semânticos, algumas funcionalidades adicionais não estão disponíveis no Tableau.Isso inclui:

- Ações de filtro
    - Observe que as ações de filtro podem criar seu conjunto subjacente, mas será inválido.
- Opções de filtro Manter apenas/Excluir
- Usando uma visualização como um filtro em um painel
- Filtros de visualização na dica de ferramenta