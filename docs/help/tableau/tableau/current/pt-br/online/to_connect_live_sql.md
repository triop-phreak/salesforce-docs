---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b08a1c1635ec04c74d5d2d762ff991ec2fda2d050de2a2e7355bee555d7d6069
title: "Tableau Cloud: permitir conexões em tempo real com dados baseados em SQL na nuvem"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac51fdec6e2c52b846b7c37cb1180e0257f5d805f59e465c6cfc52d3db173946
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Permitir conexões em tempo real com dados hospedados em uma plataforma de nuvem

Você tem muitas opções para gerenciar os dados subjacentes às suas pastas de trabalho do Tableau Cloud. Você pode escolher como manter os dados atualizados com base nas necessidades do seu negócio. Dependendo da fonte de dados, você pode aproveitar uma conexão ativa ou criar uma extração e definir um cronograma de extração para manter os dados atualizados. Você também pode incorporar credenciais ou exigir que os usuários forneçam credenciais para acessar os dados quando abrirem visualizações que se conectam ao conteúdo.

Se você mantiver os dados relacionais em uma plataforma de nuvem, poderá usar conexões em tempo real com esses dados ao publicar pastas de trabalho e fontes de dados no Tableau Cloud. Ao usar uma conexão em tempo real, você não precisa publicar uma extração estática dos dados.

## Habilitar conexões criptografadas

Criptografar as conexões com o SSL é uma opção para as fontes de dados subjacentes. Você pode habilitar a criptografia SSL para conexões com seus dados SQL hospedados ao criar a conexão no Tableau Desktop. Conclua as etapas a seguir para habilitar conexões criptografadas.

> [!TIP]
> 
> **Observação**: verifique se o Tableau Cloud está na lista autorizada do seu provedor de dados (lista de permissões).

1. No Tableau Desktop, conecte-se aos dados.
2. Na caixa de diálogo Conexão com o servidor, selecione a caixa de seleção Exigir SSL.
3. Para PostgreSQL, conexões compatíveis com SQL Server e outras conexões que não têm a opção de incorporar certificados na fonte de dados, clique em OK para concluir.
    
    Para obter algumas das conexões compatíveis, o texto vinculado aparece embaixo da caixa de seleção Exigir SSL. Isso indica que é possível especificar um arquivo de certificado alternativo para uso, como um certificado assinado automaticamente.
4. (Opcional) Use um certificado automático ou outro certificado personalizado para se conectar a este dado com SSL.
    
    1. Selecione o texto do link que aparece.
        
        ![](/tableau/current/pt-br/online/pt-br/Img/to_connect_live_sql1.png)
    2. Na caixa de diálogo Configurar e usar o certificado SSL, especifique o arquivo **.pem** do certificado.
        
        Por exemplo, para conexões MySQL aos dados hospedados no Amazon RDS, aponte para o arquivo de certificado autoassinado da Amazon [neste endereço](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Certificados não confiáveis

Se estiver usando certificados que não são confiáveis para o Tableau Cloud, como certificados autoassinados ou certificados assinados pela CA interna da sua empresa, você pode ter problemas para se conectar do Tableau Online. Tente uma das seguintes soluções:

- Se o seu conector permitir a incorporação de certificados personalizados, use-o. (Este é o método usado na seção anterior)
- Obtenha novos certificados para seu banco de dados que são assinados por uma CA pública confiável.
- Use o [Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm), que é o proxy de conexão do Tableau. Você pode configurar seus certificados para serem confiáveis na máquina que executa o Bridge, usando arquivos TDC, arquivos de propriedades ou instalando seus certificados no Windows System Trust Store.

### Conectores compatíveis

Consulte a guia "Tableau Cloud" no tópico [Criadores: conectar-se a dados na Web](https://help.tableau.com/current/online/pt-br/creator_connect.htm#connector_list) para obter a lista de conectores compatíveis.

Para obter mais informações sobre os recursos compatíveis por conector, consulte o tópico específico do conector na seção [Conectores suportados](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) da Ajuda do usuário do Tableau.

**Observação**: nem todos os conectores nessa lista são compatíveis com o Tableau Prep Conductor. Para ver a lista de conectores suportados, abra Tableau Prep Builder e expanda o painel Conectar .

## Consulte também

- [Exemplos de conectores](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#exampleconnections_overview.htm) na Ajuda do Tableau