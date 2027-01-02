---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dfe693a30c35cf497ebffe44bf7f10f695b938a5a1540156d01dc00c12f33cd
title: Configurar o SMTP
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 047f4ba71d0aae8de5fe1867e323bed754ff7152bffcda6f20c86f3c7c8d4533
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Configurar o SMTP

Opcionalmente, você pode configurar a criptografia Secure Socket Layer (SSL) para conectar o Tableau Desktop e o Prep Builder a um servidor que usa SSL. Será necessário verificar se o certificado raiz exigido está instalado no computador em que o Tableau Desktop e o Prep estão instalados.

**Importante:** o Tableau está atualizando do OpenSSL 3.1.0 para o OpenSSL 3.4.0. Essa alteração ocorrerá em junho de 2025 para o Tableau Cloud e versão 2025.2.0 para o Tableau Desktop e o Prep. O Tableau Server começará a usar o OpenSSL 3.4.0 na versão 2025.3. Essa alteração é importante porque o OpenSSL 3.4.0 tem como padrão a segurança de nível 2, que requer chaves de 2048 bits ou mais. O Tableau vem recomendando chaves desse tamanho há anos, mas se você optar por usar a segurança de nível 1, precisará gerar e implantar novos pares de chaves. Se você estiver gerando e usando chaves de 2048 bits ou mais, conforme recomendado, nenhuma ação será necessária. Para obter mais informações sobre como gerar chaves, consulte [Gerar uma chave SSL](https://help.tableau.com/current/server/pt-br/ssl_cert_create.htm#generate-a-key) na Ajuda do Tableau Server.

Trabalhe com o departamento de TI ou o administrador do sistema para concluir essas etapas.

Para obter informações sobre como configurar o Tableau Server para usar a criptografia SSL, consulte [Configurar SSL externo](https://help.tableau.com/current/server/pt-brs/ssl_config.htm).

## Configurar SSL para o Tableau Desktop e o Tableau Prep Builder

**Windows**

1. Copie o arquivo do certificado (.crt) para o computador que está executando o Tableau Desktop ou o Tableau Prep Builder.
2. Clique duas vezes no arquivo de certificado, clique em Instalar certificado e, em seguida, clique em **Próximo**.
3. Selecione Colocar todos os certificados no seguinte armazenamento.
    
    Navegue para selecionar Autoridades de certificação raiz confiáveis e, em seguida, clique em OK > Próximo > Concluir.
4. Verifique se o arquivo de cadeia de certificados SSL está configurado no Tableau Server.
5. Aguarde até que o certificado conclua a importação e clique em OK.
6. Verifique se não há certificados duplicados para o CA do Tableau Server no armazenamento de certificados do Windows.
    
    1. No menu Iniciar, digite `certmgr`, em seguida, abra Gerenciar certificados do computador.
    2. Navegue até Autoridades de certificação raiz confiáveis\> Certificados.
    3. Se houver certificados duplicados para o Tableau Server, abra cada um deles e verifique o número de série na guia Detalhes.
    4. Exclua todos os certificados do Tableau Server com números de série que não correspondam ao certificado correto do Tableau Server.
    5. Siga as etapas 3 e 4 para quaisquer certificados duplicados do Tableau Server em Autoridades de certificação intermediárias > Certificados.

**Mac**

1. Verifique se o arquivo de cadeia de certificados SSL está configurado no Tableau Server.
2. Adicione o certificado raiz às chaves do computador para garantir que a autoridade de certificação seja confiável para o seu computador. Para obter mais informações, consulte [Adicionar certificados a um chaveiro usando o acesso às chaves no Mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) no site de suporte da Apple.
    
    **Isenção de responsabilidade**: embora façamos todos os esforços para garantir que os links para sites externos sejam precisos, atualizados e relevantes, o Tableau não pode assumir a responsabilidade pela precisão ou atualização de páginas mantidas por fornecedores externos. Entre em contato com o site externo para obter respostas para perguntas relacionadas ao conteúdo dele.