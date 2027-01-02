---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0093feb5d09e80ea99d47d4b4c5163de04a418c65b215c09f1fdfc8bf0a9ff3
title: Ativar o Tableau Server off-line
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/activate_off.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/activate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01e1383de873e9a8296fa64e17e25d8931b34d21cc992f40d803050f1a9ac934
description: Activate Tableau Server on an offline computer by generating and uploading a product key request file.
---
[Pular para o conteúdo principal](#main-content)

# Ativar o Tableau Server off-line

Ao instalar o Tableau Server, você deve ativar pelo menos uma chave do produto, mas recomendamos que você ative todas as licenças do Tableau Server encontradas no Portal do cliente do Tableau. Isso ativa o servidor e especifica o número de níveis de licença que você pode atribuir aos usuários. Para ativações off-line no Tableau Server com ATR, você pode usar a ID de ativação off-line ou o nome da chave do produto listado no campo ID de ativação off-line no Portal do cliente do Tableau. Para obter informações sobre como encontrar a chave certa, consulte o artigo de conhecimento [Encontrar a chave correta para ativar no Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1).

Pode haver momentos em que você precise ativar licenças depois que o Tableau Server for instalado, por exemplo, se adicionar capacidade ao servidor ou obter uma nova chave do produto. Caso não tenha a chave do produto, você pode obtê-la no [Centro de contas do cliente do Tableau](http://myaccount.tableau.com/).

**Observação:** a ativação de qualquer chave de produto após o Tableau Server já ter sido iniciado exigirá a reinicialização do Tableau Server para que as alterações entrem em vigor.

Na maioria dos casos, você pode ativar sua chave diretamente no Tableau, seja durante a instalação, ou posteriormente, usando a página de licenças do Tableau Services Manager (TSM), mas há algumas circunstâncias que não permitem que você faça isso. Por exemplo, se o computador não estiver conectado à Internet ou tiver um firewall que restringe o acesso fora da intranet. Nesses casos, você precisa fazer uma ativação off-line.

O Tableau Server em um contêiner oferece suporte apenas à ativação de licença usando o Server ATR. A ativação off-line não é suportada.

### Ativação off-line e gerenciamento de licenças baseado em logon (LBLM)

A partir do Tableau Server versão 2023.1.0, a ativação off-line tem suporte para LBLM quando seu servidor está configurado para usar o serviço de autorização para execução (ATR). Você só pode configurar o Tableau Server para usar o serviço ATR durante uma nova instalação. Os clientes de atualização com instalações de servidor existentes precisam instalar uma nova instância do Tableau Server versão 2023.1.0 ou posterior e restaurar um backup da instalação existente para essa nova instância.

Para obter mais informações sobre esse processo, consulte [Utilização de uma abordagem azul/verde para atualizar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server-upgrade-blue-green.htm).

Para obter mais informações sobre o serviço ATR, consulte [Ativar o Tableau Server usando o serviço ATR (Autorização para execução)](https://help.tableau.com/current/server-linux/pt-br/atr_service.htm).

### Ativação offline e licenças de assinatura atualizáveis (USL)

A ativação offline de licenças de assinatura atualizáveis requer etapas especiais. Para obter detalhes, consulte [Ativação de USL em ambientes offline ou desconectados](https://help.tableau.com/current/server-linux/pt-br/license_usl.htm#USLActivatingOffline).

Há dois cenários nos quais você pode precisar fazer uma ativação off-line:

- Ativação off-line durante a instalação: para concluir uma ativação off-line ao instalar o Tableau Server.
- Ativação off-line de licenças após a instalação: para concluir uma ativação off-line após o servidor ser instalado estar funcionando.

## Visão geral de ativação off-line

A ativação off-line do Tableau Server depende do seu método de ativação (com ou sem o serviço de autorização para execução, ATR).

**Observação**: ao usar ATR e ativar uma licença USL para Tableau Server, você pode usar o **Nome da chave** do Produto ou o **ID de ativação off-line**. Recomendamos usar o Nome da chave porque você não precisa determinar o ID de ativação off-line.

A ativação off-line _sem_ ATR envolve as seguintes etapas:

1. Gere um arquivo de solicitação de ativação off-line.
2. Copie o arquivo de solicitação de ativação offline para um computador com acesso à Internet.
3. Carregue o arquivo de solicitação de ativação off-line no [site de ativação do Tableau](https://www.tableau.com/pt-br/support/activation).
4. Baixe o arquivo de resposta de ativação offline resultante do site . Você usará este arquivo para ativar o Tableau Server

### Mudanças no nome do arquivo de ativação off-line

A partir do Tableau Server versão 2023.1, o sistema de licenciamento do Tableau oferece suporte a duas tecnologias de licenciamento subjacentes. Do ponto de vista administrativo, a única diferença de configuração entre os dois sistemas são os tipos de arquivo que são gerados e consumidos para ativação offline. A tecnologia de licenciamento é determinada durante a instalação inicial do Tableau Server e não pode ser alterada após a instalação.  
  
Estamos nos referindo à versão legada (e ainda suportada) da tecnologia de licenciamento como FlexNet. A versão mais recente da tecnologia é chamada ATR. Para obter mais informações, consulte [Ativar o Tableau Server usando o serviço ATR (Autorização para execução)](https://help.tableau.com/current/server-linux/pt-br/atr_service.htm). A tabela a seguir descreve a nomenclatura de nomenclatura de arquivo para cada tecnologia. A tabela também inclui a referência genérica.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>Nome de arquivo genérico</th><th>Nomes de arquivos do Server ATR</th><th>Nomes do arquivo FlexNet</th></tr><tr><td>OfflineAtivationRequest</td><td>OfflineActivationRequestFile_yyyyMMdd.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineAtivationResponse</td><td>OfflineAtivaçãoLicenciamentoAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**Observação:** Como esta documentação oferece suporte a várias versões do Tableau Server, usaremos a referência de nome de arquivo genérico (OfflineActivationRequest e OfflineActivationResponse) para o restante deste tópico. Você pode identificar a tecnologia de licenciamento usada pela instalação do Tableau Server de acordo com o tipo de arquivo gerado nas etapas a seguir.

Se você tentar ativar a chave do produto a partir da página de licenças TSM e vir uma caixa de diálogo que diz que a ativação on-line não está disponível, você pode ativar a chave off-line. O processo de ativação off-line deve ser concluído uma vez para cada chave do produto.

1. Clique em Ativar licença off-line.
    
    ![Uma caixa de diálogo informando que a ativação online não está disponível e oferecendo métodos de solução de problemas.](/tableau/current/pt-br/server-linux/pt-br/Img/server_setup_offline_activate02.png)
2. Crie um arquivo de solicitação de ativação off-line (OfflineActivationRequest) para a chave do produto.
    
    Crie um arquivo OfflineActivationRequest que você carregará no site de ativação do Tableau. Se a chave do produto não for pré-preenchida no formulário, digite a chave e clique em Criar um arquivo off-line para gerar um arquivo OfflineActivationRequest no computador local.
    
    ![Como criar, fazer upload e enviar um arquivo off-line.](/tableau/current/pt-br/server-linux/pt-br/Img/server_setup_offline_activate04.png)
    
    Copie o arquivo OfflineActivationRequest em um computador com acesso à Internet. Você precisa carregar esse arquivo no site de ativação do Tableau para gerar um arquivo de resposta de ativação.
3. Carregue e envie o arquivo OfflineActivationRequest.
    
    Você carregará e enviará o arquivo OfflineActivationRequest para o site de ativação do Tableau. Isso gera automaticamente um arquivo de ativação (OfflineActivationResponse) que você pode baixar e copiar novamente no computador com o Tableau Server.
    
    1. No computador onde você copiou o arquivo OfflineActivationRequest, abra um navegador e acesse [http://www.tableau.com/pt-br/support/activation](http://www.tableau.com/pt-br/support/activation) para abrir a página Ativação de suporte do Tableau.
    2. Na página Ativação off-line, clique em Escolher o arquivo para selecionar o arquivo OfflineActivationRequest.
    3. Clique em Upload do arquivo de ativação para enviar o arquivo para o site de ativação do Tableau.
    4. Clique no link `here` para baixar o arquivo OfflineActivationResponse para o seu computador.
        
        ![Mensagem de sucesso de ativação do Offlice.](/tableau/current/pt-br/server-linux/pt-br/Img/server_setup_offline_activate08.png)
    5. Copie o arquivo OfflineActivationResponse para o computador em que o Tableau Server está instalado.
4. Faça upload do arquivo de OfflineAtivationResponse.
    
    No computador com o Tableau Server, clique em Upload do arquivo de ativação para carregar o arquivo OfflineActivationResponse no Tableau Server. Ao fazer isso com êxito, o botão Ativar chave do produto é habilitada.
    
    ![Um formulário que orienta você a enviar um arquivo de ativação.](/tableau/current/pt-br/server-linux/pt-br/Img/server_setup_offline_activate09.png)
5. Clique em Ativar a chave do produto para concluir a ativação offline.
6. (Pule esta etapa se estiver instalando o Tableau Server pela primeira vez.) 
    
    Reinicie o Tableau Server para que as alterações de licenciamento entrem em vigor.

### Etapa 1. Fazer logon no Tableau Services Manager

Antes de dar continuidade, você deve fazer logon no Tableau Services Manager (TSM). Para fazer logon no TSM, execute o comando a seguir:

`[tsm login](https://help.tableau.com/current/server-linux/pt-br/cli_login.htm) -u <username>`

#### E se eu não conseguir fazer logon?

A conta usada para configurar o resto da instalação deve ser membro do grupo `tsmadmin` criado durante a inicialização. Para visualizar as contas do usuário no grupo `tsmadmin`, execute o comando a seguir:

`grep tsmadmin /etc/group`

Se a conta do usuário não estiver no grupo `tsmadmin`, execute o comando a seguir para adicioná-la:

`sudo usermod -G tsmadmin -a <username>`

Após adicionar o usuário ao grupo `tsmadmin`, execute o comando `tsm login`.

### Etapa 2. Gere um arquivo de solicitação de ativação off-line.

1. No nó inicial, abra uma sessão do terminal.
2. Digite este comando para obter o seu arquivo de ativação off-line: 
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    Você pode obter sua chave do produto no [Portal do cliente do Tableau](http://customer.tableau.com). O diretório de destino já deve existir. Para identificar a chave a ser usada para ativações off-line, consulte o artigo do Knowledge [Encontrar a chave correta para ativar no Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1).
    
    **Observação**: ao usar ATR e ativar uma licença USL para Tableau Server, você pode usar o **Nome da chave** do Produto ou o **ID de ativação off-line**. Recomendamos usar o Nome da chave porque você não precisa determinar o ID de ativação off-line.
3. Copie o arquivo de ativação off-line (OfflineActivationRequest) do diretório de destino para um computador com acesso à Internet.

### Etapa 3. Carregue a solicitação de ativação off-line no site de ativação do Tableau

1. No computador com acesso à Internet, acesse a página [Ativações de produto](http://www.tableau.com/pt-br/support/drivers/activation) do Tableau.
2. Conclua as instruções para carregar o arquivo OfflineActivationRequest.
    
    Isso cria um arquivo de resposta de ativação (OfflineActivationResponse).
3. Baixe o arquivo OfflineActivationResponse no site de ativação do Tableau.

### Etapa 4. Inicializar ou ativar a sua licença

1. Copie o arquivo OfflineAtivationResponse para um local acessível no seu computador com Tableau Server.
2. Execute o seguinte comando: 
    
    tsm licenses activate -f <path-and-activation-file> 
    
    **Observação:** ao usar o ATR para ativar o Tableau Server, `<path-and-activation-file>` deve apontar para o arquivo OfflineActivationResponse `.zip` empacotado. Não descompacte o arquivo OfflineActivationResponse antes de executar este comando.
3. (Pule esta etapa se estiver instalando o Tableau Server pela primeira vez.) 
    
    Reinicie o Tableau Server para que as alterações de licenciamento entrem em vigor: 
    
    tsm restart
4. (Opcional) Para verificar se todas as licenças estão ativadas, você pode executar este comando:
    
    tsm licenses list
    
    Se você concluiu as etapas acima, deverá ver uma mensagem de sucesso:
    
    Activation successful.
    
    O Tableau Server está ativado. Se precisar de mais ajuda, entre em contato com o [Suporte técnico do Tableau](http://www.tableau.com/pt-br/support/request).