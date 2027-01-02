---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d43b341a75decc09840ca1b503ca0b734e23fb475e1216ad15539708a9f33be
title: Amazon S3
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_amazons3.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_amazons3.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bcd177624571273d03e7baa5498516cc058d40174fa02ab84bb3aa560bb0611
description: Connect Tableau to the driverless Amazon S3 connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Amazon S3

Este artigo descreve como conectar o Tableau ao conector Amazon S3 sem driver e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete as seguintes informações de conexão:

- A região da AWS do seu bucket S3.
- O nome do bucket S3.
- Sua chave de acesso AWS IAM para seu bucket S3 (ID da chave e chave de acesso secreta).

### Permissões

Certifique-se de que seu usuário de AWS IAM tenha permissões de leitura para seu bucket S3.

### Recomendações

Estas recomendações podem ajudar a aumentar o desempenho.

- O cliente está executando em um ambiente AWS (por exemplo, Tableau Server instalado em uma instância do EC2 ou usando o Tableau Cloud).
- O acesso à mesma região tem melhor desempenho do que o suporte de bucket entre regiões. Buckets com múltiplas regiões podem gerar custos adicionais devido às taxas de saída de dados.

### Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em **Conectar**, selecione **Amazon S3** na lista de **Conectores adicionais****.**
2. Selecione **Instalar e reiniciar o Tableau** para instalar o conector.
3. Após a reinicialização do Tableau, acesse **Conectar**e selecione **Amazon S3** na lista de conectores instalados.
4. Insira a região do bucket, o nome do bucket, a ID da chave de acesso e a chave de acesso secreta.
5. Selecione **Fazer logon**.
6. No conteúdo do seu bucket, selecione um arquivo ao qual deseja se conectar.
7. Selecione **Conectar.**

### Configurar a fontes de dados

Conclua as etapas a seguir para configurar a fonte de dados.

1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página.
2. Insira um nome de fonte de dados exclusivo para uso no Tableau.
3. Arraste um ou mais arquivos aos quais deseja se conectar do painel esquerdo para o canvas.
4. Para iniciar sua análise, selecione a guia Planilha 1.

### Unir linhas de dados

Você pode unir linhas de arquivos no seu bucket S3. Para obter mais informações sobre a união de linhas, consulte [Unir linhas de dados](https://help.tableau.com/current/pro/desktop/pt-br/union.htm).

**Uniões de linhas curinga**

Para realizar uma união com curinga em arquivos de subpastas, a pasta raiz ou o bucket deve ter pelo menos um arquivo incluído na união que corresponda à estrutura dos arquivos nas subpastas. Esse é o primeiro arquivo ao qual você se conecta ao criar a união de linhas.

A união de linhas curinga funciona para arquivos CSV, mas não é compatível com arquivos Excel.

### Problemas conhecidos e limitações

As seções a seguir têm problemas conhecidos e limitações que podem afetar o seu sucesso ao usar o conector Amazon S3.

**Observação:** esse conector não é compatível com a Criação na Web do Tableau Prep ou com conexões virtuais.

**Problemas conhecidos e limitações da autenticação**

- Somente a autenticação de chave secreta/chave de acesso do usuário do Amazon IAM sem token de sessão é compatível.

**Publicar problemas conhecidos e limitações**

- Pastas de trabalho e fontes de dados devem ser publicadas usando a opção de autenticação 'Senha inserida'. 'Avisar usuário' não é compatível no momento.

**Problemas conhecidos e limitações da união de linhas**

- Somente o Tableau Desktop é compatível com uma união de linhas curinga.
- A Criação na Web oferece suporte apenas à união de linhas manual definida pelo usuário (arrastar arquivos).
- A união de linhas curinga não oferece suporte a arquivos Excel.

**Problemas conhecidos e limitações do tipo de arquivo**

- Arquivos Parquet, .csv, .gz compactados e do Excel são compatíveis no momento.
- Todos os dados são, por design, importados em formato de cadeia de caracteres.
- Apenas a codificação UTF-8 é compatível.
- Você não pode unir linhas ou unir colunas em vários tipos de arquivo em uma única conexão (por exemplo, Parquet e .csv juntos).
- Atualmente, apenas arquivos .csv delimitados por vírgulas são compatíveis.
- O limite de tamanho do arquivo é 15 GB.
- O conjunto de resultados cumulativos de uma união de colunas ou união de linhas não pode exceder 15 GB.
- Atualmente, os arquivos do Excel não podem exceder ~100 mb devido a problemas de desempenho com o analisador de arquivos do Excel no conector.

**Problemas conhecidos e limitações adicionais do arquivo Parquet**

- Os arquivos Parquet devem estar no formato descrito em nossa [Documentação da API do Hyper](https://tableau.github.io/hyper-db/docs/sql/external/formats/#external-format-parquet).
- Colunas aninhadas e, portanto, os tipos aninhados MAP e LIST não são compatíveis.
- Os tipos BSON, UUID e ENUM não são compatíveis.
- O tipo físico FIXED\_LEN\_BYTE\_ARRAY sem qualquer tipo lógico ou convertido não é compatível.
- O tipo DECIMAL só é compatível até 8 bytes (18 dígitos decimais). Considere usar o dobro se precisar de mais de 18 dígitos decimais.
- Os tipos TIME\_MILLIS e TIME\_NANOS não são compatíveis. Considere usar TIME\_MICROS em vez disso.
- A codificação obsoleta BIT\_PACKED não é compatível. Nenhum arquivo Parquet recente deve usar essa codificação, pois ela está obsoleta há mais de meia década.
- A codificação DELTA\_LENGTH\_BYTE\_ARRAY e a recente codificação BYTE\_STREAM\_SPLIT não são compatíveis, pois não são escritas por nenhuma biblioteca.
- As compactações compatíveis são SNAPPY, GZIP, ZSTD e LZ4\_RAW.

**Conexão com dados em regiões da China**

A partir da versão 2.1.4 do conector Amazon S3, é possível conectar-se aos dados nas regiões AWS China, com estas limitações:

- O Tableau Desktop, Tableau Server e Tableau Cloud podem se conectar a arquivos do Excel sem restrições.
- Arquivos CSV e parquet não são acessíveis no Tableau Desktop e no Tableau Cloud.
- O Tableau Server pode ser configurado para acessar arquivos CSV e parquet usando este comando TSM:
    
    tsm configuration set -k hyper.external\_allow\_custom\_endpoints -v 1 --force-keys

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [Otimização do Amazon Redshift e implantação do Tableau Software para obter um melhor desempenho](https://www.tableau.com/pt-br/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - whitepaper do Tableau (é necessário registro ou logon)
- [Explore as análises de Big Data com o Amazon Redshift](https://www.tableau.com/pt-br/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - webinar sob demanda do Tableau (é necessário fazer o registro ou logon)