---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fafe8d451e11d4494d78ba4150a40335dbf6ded9b8aa45e073cd69ba01f9f595
title: Autoimplantar um único Tableau Server no Microsoft Azure
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41dede30f1526bd3835dfe8c32e432cdcb620ed8fc9d75a55183873ec1f5123b
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Autoimplantar um único Tableau Server no Microsoft Azure

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Você pode instalar e executar o Tableau Server em uma máquina virtual (VM, virtual machine) do Microsoft Azure. O Tableau Server é uma solução online para compartilhamento, distribuição e colaboração de conteúdo criado no Tableau.

Execute as seguintes tarefas para instalar e executar o Tableau Server em uma máquina virtual do Microsoft Azure:

## Etapa 1: configurar uma VM do Azure

Crie uma máquina virtual do Microsoft Azure onde o Tableau Server será instalado.

1. Entre no [portal do Microsoft Azure](https://portal.azure.com/) (https://portal.azure.com).
2. No painel do Microsoft Azure, clique em**Novo**.
3. Em **Azure Marketplace**, selecione **Calcular** e, em seguida, na folha **Nova**, clique em **Ver todos.**
4. Na folha **Calcular**, escolha **Windows Server** e, em seguida, na folha **Windows Server**, escolha **Datacenter do Windows Server 2016**.
5. Na folha **Datacenter do Windows Server 2016**, revise as informações. Na lista suspensa **Selecionar um modelo de implantação**, selecione **Gerenciador de recursos** e, em seguida, clique em **Criar**.
6. Na folha **Criar máquina virtual** - **Noções básicas**, especifique as informações a seguir:
    
    1. **Nome:** insira um nome para sua máquina virtual (VM). O nome deve ter no máximo 15 caracteres.
    2. **Tipo de disco da VM:** escolha SSD.
    3. **Nome de usuário:** insira seu nome de usuário. Esse nome de usuário será usado para fazer logon na VM usando o RDP (Remote Desktop Protocol).
    4. **Senha:** insira sua senha. Você usará essa senha para fazer logon na VM usando o RDP.
    5. **Assinatura:** a assinatura do Azure à qual a VM deve estar associada.
    6. **Grupo de recursos:** escolha **Criar novo** e, em seguida, insira o nome de um novo grupo de recursos para hospedar os recursos da VM.
    7. **Localização:** a localização do novo grupo de recursos.
7. Na parte inferior da folha **Noções básicas**, clique em **OK**.
8. Na folha **Criar máquina virtual** - **Escolher um tamanho**, clique em **Ver tudo** para ver todos os tamanhos de máquinas virtuais disponíveis.
9. Selecione uma VM que atenda aos [requisitos de sistema](https://help.tableau.com/current/server/pt-br/ts_azure_virtual_machine_selection.htm) do Tableau Server. Por exemplo, escolha o tamanho **DS13\_V2** e, em seguida, clique em **Selecionar**.
10. Na página **Criar máquina virtual** - **Configurações**, em **Rede**, clique em **Grupo de segurança de rede (firewall)**.
11. Na folha **Criar grupo de segurança de rede**, clique em **Adicionar uma regra de entrada**.
12. Em seguida, crie regras de entrada que permitem tipos específicos de tráfego da Internet na VM. Na folha **Adicionar uma regra de segurança de entrada**, na caixa da lista suspensa **Serviço**, escolha **HTTP**.
13. Na caixa **Prioridade**, atribua uma prioridade à regra, por exemplo, 100. Os números baixos são processados primeiro. Por exemplo, uma prioridade de regras de 100 será processada antes de uma prioridade de regras de 110.
14. Na caixa **Nome**, insira um nome para a regra de entrada, por exemplo, HTTP Port-80, e clique em **OK**.
15. Repita as etapas 11 a 14 para criar uma segunda regra para o serviço HTTPS com prioridade 101.
16. Quando concluído, a caixa de diálogo **Criar grupo de segurança de rede** deverá incluir três regras para permitir o acesso a RDP, HTTP e HTTPS. Clique em **OK**.
17. Na folha **Criar máquina virtual** - **Criar**, em **Resumo**, reveja as configurações e clique em **Criar**.
    
    Depois que o processo de implantação da VM for concluído e ela estiver em execução, clique no bloco da VM no Painel do Azure.
18. Em **Configurações**, clique em **Discos**.
    
    **Observação:** a VM foi provisionada com apenas um disco. Recomendamos adicionar um segundo disco e instalar o Tableau Server no seu próprio disco.
19. Na folha **Discos**, em **Discos de dados**, clique em **Adicionar discos de dados**. Na coluna **Nome**, na lista suspensa **Não há discos gerenciados disponíveis**, escolha **Criar disco**.
20. Na folha **Criar disco gerenciado**, no campo **Nome**, insira um nome para o disco.
21. Defina o campo **Tamanho (GiB)** para **128**, **512** ou **1024** e, em seguida, clique em **Criar**.
    
    **Observação:** mesmo que o campo **Tamanho** permita qualquer número, o Azure arredondará o armazenamento provisionado para um desses valores com base em três opções atuais de tamanho de disco do Armazenamento premium. Recomenda-se selecionar pelo menos **512** GiB, o que fornecerá uma quantidade minimamente aceitável de IOPS e taxa de transferência.
22. Na coluna **Hospedar armazenamento em cache**, selecione **Nenhum** e clique em **Salvar**.

## Etapa 2: conectar à VM do Azure

Use o RDP (Remote Desktop Protocol) de um computador com o Microsoft Windows para conectar-se a uma VM do Azure executando o Microsoft Windows. Caso esteja se conectando de um computador com o Linux, você poderá usar [rdesktop](http://www.rdesktop.org/) para se conectar à VM do Azure com o Microsoft Windows em execução. Para obter mais informações, consulte [Como se conectar e fazer logon em uma máquina virtual do Azure executando o Windows](https://docs.microsoft.com/pt-br/azure/virtual-machines/windows/connect-logon) no site do Microsoft Azure.

1. No Painel do Azure, clique no bloco da VM e, em seguida, em **Conectar** para baixar e usar o arquivo RDP para a VM.
    
    **Observação:** é possível salvar o arquivo RDP para conectar-se à VM a qualquer momento.
2. Clique duas vezes no arquivo RDP. Caso veja um aviso de que o publicador da conexão remota não pode ser identificado, clique em **Conectar**.
3. Na caixa de diálogo **Segurança do Windows**, insira o nome e a senha especificados anteriormente ao criar a instância e clique em **OK**.
    
    **Observação:** caso já esteja conectado a um domínio do Windows, a caixa de diálogo poderá oferecer opções para se conectar como o usuário de domínio. Neste caso, insira as credenciais em **Outro usuário**. No campo de senha, selecione o computador local como o domínio.

## Etapa 3: adicionar um segundo disco à VM do Azure

Você deve configurar o disco de dados adicionado antes que o Windows Server o reconheça. Você instalará Tableau Server neste disco na [Autoimplantar um único Tableau Server no Microsoft Azure](#Step4).

1. Na VM do Azure com Microsoft Windows, clique com o botão direito do mouse no botão **Iniciar** e escolha **Executar**.
2. Abra o **Gerenciamento de disco**. Digite **diskmgmt.msc** e, em seguida, pressione **Enter**.
3. Na caixa de diálogo **Inicializar disco**, clique em **OK**.
4. Clique com o botão direito do mouse em Disco 2 e escolha **Novo volume simples**.
5. No **Assistente de novo volume simples**, clique em **Próximo** em cada tela e aceite os valores padrão até chegar à tela final e, em seguida, clique em **Concluir**.
6. Quando solicitado a formatar o disco, clique em **Formatar disco** e, em seguida, na caixa de diálogo **Formatar novo volume**, clique em **Iniciar**.

## Etapa 4: instalar o Tableau Server na VM do Azure

Instalar o Tableau Server na máquina virtual (VM) do Microsoft Azure é semelhante a instalá-lo em qualquer outro servidor.

**Observação:**

- Você pode selecionar a autenticação local ou a autenticação do Active Directory. No entanto, se selecionar a autenticação do Active Directory, ele deverá estar configurado no Azure. Para obter mais informações, consulte [Instalar uma réplica do controlador de domínio do Active Directory em uma rede virtual do Azure](https://azure.microsoft.com/pt-br/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/) na documentação do Microsoft Azure.
- O usuário Run As deve ser um usuário local na instância do servidor.

1. Copie o programa de instalação do Tableau Server no disco de dados adicionado à VM fazendo o seguinte:
    
    - Copie o programa de instalação do Tableau Server no disco de dados adicionado à VM fazendo o seguinte:
        
        - **Baixe o instalador diretamente**. Enquanto estiver conectado à VM, abra um navegador, vá até a [página de download do Tableau Server](http://www.tableau.com/pt-br/products/server/download) e baixe a versão de 64 bits do Tableau Server.
            
            **Observação:** a configuração de segurança padrão aprimorada no Windows Server determina que o Internet Explorer esteja sempre configurado como Alto para a zona da Internet e não pode ser alterado para essa zona. Dessa forma, ao navegar para sites públicos usando o Internet Explorer, é necessário adicioná-los à lista de sites confiáveis.
        - **Copie o instalador para a VM**. Caso já tenha uma cópia do instalador do Tableau Server em seu computador, copie-a para o disco em que a VM foi adicionada. Crie uma pasta na VM onde deseja colocar o instalador. No computador, faça upload do arquivo de instalação do Tableau Server (por exemplo, TableauServer-64bit-10.5.exe) para a VM.
    - **Copie o instalador para a VM**. Caso já tenha uma cópia do instalador do Tableau Server em seu computador, copie-a para a VM. Crie uma pasta na VM onde deseja colocar o instalador. No computador, faça upload do arquivo de instalação do Tableau Server (por exemplo, TableauServer-64bit-10.5.exe) para a VM.
2. Execute o instalador do Tableau Server na VM para iniciar o processo de instalação do servidor. O processo de instalação funciona da mesma forma que em qualquer outro servidor. Para obter mais informações, consulte [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server/pt-br/install_config_top.htm).

## Etapa 5: acessar a VM do Azure de um navegador remoto

Certifique-se de que os usuários possam acessar a máquina virtual (VM) do Azure onde o Tableau Server foi instalado.

1. No portal do Microsoft Azure, navegue até a página **Visão geral** da VM. Observe o endereço IP público associado à VM.
2. (opcional) Para dar à VM um nome de host público, clique no endereço IP público.
3. Em outro computador (não na VM), abra um navegador.
4. No navegador, digite o endereço IP ou o nome DNS do Tableau Server instalado na VM.
    
    Exemplos:
    
    `http://13.64.47.61` ou `http://tableauonazure.westus.cloudapp.azure.com`
5. Se não conseguir se conectar à instância, consulte [Solução de problemas do Tableau Server no Microsoft Azure](https://help.tableau.com/current/server/pt-br/ts_azure_troubleshooting.htm).

## Etapa 6: publicar dados para o Tableau Server na VM do Azure

Depois de configurar o Tableau Server na máquina virtual (VM) do Microsoft Azure, os usuários da empresa poderão publicar pastas de trabalho e fontes de dados para o Tableau Server na VM. O processo funciona da mesma maneira que ocorre se o Tableau Server estiver instalado no local, exceto que os usuários devem entrar no servidor executado na VM.

Antes de permitir que os usuários façam publicações, verifique se cada um deles foi criado com a função no site de Publisher (Publicador) no Tableau Server e se têm permissões para Publisher (Publicador). Para obter mais informações, consulte [Adicionar usuários ao Tableau Server](https://help.tableau.com/current/server/pt-br/users_add.htm).

Para publicar pastas de trabalho e fontes de dados no Tableau Server, os usuários devem entrar no servidor usando o endereço IP (ou nome do host DNS opcional) criado para a VM (por exemplo, `http://13.64.47.61` ou `http://tableauonazure.westus.cloudapp.azure.com`) e usar o nome de usuário e a senha atribuídos. Para obter mais informações, consulte [Como publicar pastas de trabalho no Tableau Server](https://help.tableau.com/current/pro/desktop/pt-br/help.htm) na documentação do Tableau.

## Etapa 7: gerenciar licenças do Tableau Server ao encerrar ou excluir a VM do Microsoft Azure

Verifique se a máquina virtual (VM) do Microsoft Azure usa um endereço MAC estático ou uma ID estática da VM. Se a VM do Microsoft Azure não estiver usando um endereço MAC estático ou uma ID estática da VM, você deve desativar a licença do Tableau Server antes de interromper a instância. Caso contrário, o Tableau Server pode ficar sem licença quando você desligar a VM do Microsoft Azure, que exige a reativação da licença ao reiniciar a VM. Além disso, ao interromper a VM usando o portal do Azure, os recursos são desalocados e as cobranças param de acumular, exceto para o armazenamento. No entanto, caso interrompa a VM encerrando o sistema operacional, os recursos não serão desalocados pelo Azure e as cobranças continuarão sendo acumuladas.

Excluir uma VM desaloca todos os seus recursos, incluindo armazenamento externo. Você pode excluir a VM quando não for mais necessária. Sempre desative sua licença do Tableau Server antes de interromper e excluir a VM.

Antes de excluir a VM, faça o seguinte:

1. Faça logon em sua VM.
2. Crie um backup do Tableau Server e copie o arquivo `.tsbak` para outro local, que será acessível depois que a VM não estiver mais disponível. Para obter mais informações, consulte [Executar um backup e uma restauração completos do Tableau Server](https://help.tableau.com/current/server/pt-br/backup_restore.htm).
3. Use o comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMDeactivate) para desativar sua chave do produto do Tableau Server. Agora você pode interromper e excluir sua VM.