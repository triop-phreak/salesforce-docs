---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f09281166d654e9e398aca6ba93e57fd1e57d7fdfd30cbd5d58c7e301c75a11
title: Google Analytics 4
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f382e8dded85e8b399d477f1452ce8d2c184960376979582508b1ec4ca4dae45
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Google Analytics 4

**Observação:** o Tableau cumpre a [Política de dados do usuário de serviços de API do Google](https://developers.google.com/terms/api-services-user-data-policy) e os Requisitos de uso limitado ao usar ou transferir informações de APIs do Google para outros aplicativos.

Este artigo descreve como conectar o Tableau ao Google Analytics 4 e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Endereço de e-mail e senha do Google Analytics

## Recomendação

### Configurar um cliente OAuth personalizado para usar as políticas de TI da sua empresa

Você pode controlar totalmente sua configuração OAuth de acordo com suas próprias políticas de TI com um cliente OAuth personalizado. A opção de usar seu próprio cliente OAuth faz com que você não fique preso aos ciclos de lançamento do Tableau e à agenda de rotação do cliente OAuth do Tableau. Para obter informações sobre como configurar seu próprio cliente OAuth, consulte [Configurar OAuth personalizado para um site.](https://help.tableau.com/current/server/pt-br/config_oauth_google.htm#custom)

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em **Conectar**, selecione **Google Analytics 4** na lista de **Conectores adicionais.**
2. Selecione **Instalar e reiniciar o Tableau** para instalar o conector.
3. Após a reinicialização do Tableau, em **Conectar**, selecione **Google Analytics 4** na lista de Conectores instalados.
4. Entre com seu endereço de e-mail e sua senha do Google.
5. Marque a caixa de permissão para permitir que o Tableau acesse e baixe seus dados do Google Analytics.
6. Siga as etapas na janela de diálogo do Google Analytics 4 para concluir a conexão.

1. Selecione uma **Conta** e **Propriedade**.
2. Em **Intervalo de datas,** selecione um intervalo de datas padrão ou datas específicas.

O intervalo de datas pode ser datas de início e término fixas, relativas a uma data de início fixa ou relativas à data de atualização (ou seja, a data atual em que a conexão é criada ou atualizada).

4. Adicione dimensões e métricas (medidas).
    
    **Observação:** algumas dimensões e medidas não podem ser usadas juntas. Para obter mais informações, consulte [Guia de referência de dimensões e métricas](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) no site de desenvolvedores do Google.
5. Revise seus atributos de conexão e selecione **Conectar**.

1. (Opcional) Na página **Fonte de dados**, selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau.
    
    Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
2. Selecione a guia Planilha para iniciar sua análise. Depois de selecionar a guia de planilha, o Tableau importa os dados criando uma extração.

**Observação:** o Tableau só é compatível com extrações do Google Analytics 4. Você pode atualizar os dados atualizando a extração. Para obter mais informações, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm).

## Solucionar problemas do Google Analytics 4

### Tipos de relatórios

O conector do Google Analytics 4 depende dos recursos básicos de relatórios principais da API de dados do Google Analytics. Relatórios de coorte, dinâmicos, em tempo real e de funil não são compatíveis no momento.

## Cotas

O uso do conector do Google Analytics 4 está sujeito às cotas da API de dados do Google Analytics na categoria de cota principal. Detalhes adicionais podem ser encontrados no [Guia da API de dados do Google Analytics](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/public/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

[5 dicas para obter mais do Google Analytics](https://www.tableau.com/pt-br/learn/whitepapers/5-tips-get-more-google-analytics) - leia o whitepaper do Tableau (é necessário fazer o registro ou logon).