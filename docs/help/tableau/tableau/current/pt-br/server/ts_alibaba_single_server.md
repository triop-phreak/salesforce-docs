---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1cd2380de34954b5f247ad7cc592e1a352ac278eeae3001a23f3de9b0a0dfef
title: Autoimplantar um único Tableau Server na Alibaba Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/pt-br/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bce377c66c2bb4c05214bded65b64aa315b9f5c5da79e164580247ea9de69f5f
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Autoimplantar um único Tableau Server na Alibaba Cloud

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Você pode implantar e executar o Tableau Server em uma instância do Elastic Compute Service (ECS) da Alibaba Cloud. Realize as tarefas a seguir para instalar e configurar o Tableau Server na instância do ECS.

## Etapa 1: configurar uma VPS

Crie uma nuvem virtual privada (VPC) na qual você iniciará a instância do ECS e instale o Tableau Server. Você também criará um switch virtual (VSwitch), que facilita as comunicações entre as instâncias do ECS.

1. Faça logon no [Console da Alibaba Cloud](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm).
2. No painel da Alibaba Cloud, em **Rede**, clique em **Nuvem virtual privada**.
3. Na lista suspensa da região, selecione a região em que deseja criar recursos.
4. No console da **VPC**, clique em **Criar VPC**.
5. Na página **Criar VPC**, especifique o seguinte:
    
    1. **Nome:** Digite um nome (até 128 caracteres) para a VPC.
    2. **Bloco IPv4 CIDR:** escolha uma faixa IPv4 CIDR privada.
        
        **Observação:** o bloco CIDR IPv4 não pode ser alterado depois que a VPC é criada.
    3. **Descrição:** digite uma descrição (até 256 caracteres) para descrever sua VPC.
6. Em VSwitch, especifique o seguinte:
    
    1. **Nome:** digite um nome (até 128 caracteres) para o switch virtual (VSwitch).
    2. **Zona:** selecione uma zona de disponibilidade.
    3. **Bloco IPv4 CIDR:** escolha uma faixa IPV4 CIDR privada.
    4. **Descrição:** digite uma descrição (até 256 caracteres) para descrever sua VSwitch.
7. Depois de concluir, revise suas seleções e clique em **OK**.

## Etapa 2: criar um grupo de segurança

Crie um grupo de segurança para uso com a sua instância do ECS. O grupo de segurança é um firewall virtual que permite ou nega acesso pela Internet à sua instância do ECS.

1. No painel da Alibaba Cloud, em **Produtos e serviços**, clique em **Serviço de computação elástica**.
2. Na página **Serviço de computação elástica** , em Rede e segurança, clique em **Grupos de segurança**.
3. Na página Grupos de segurança , clique em Criar grupo de segurança.
4. Na página **Criar grupo de segurança**, especifique o seguinte:
    
    1. **Modelo:** escolha Servidor Web do Windows.
    2. **Nome do grupo de segurança** Digite um nome (até 128 caracteres) para seu grupo de segurança.
    3. **Descrição:** digite uma descrição (até 256 caracteres) para descrever seu grupo de segurança.
    4. **Tipo de rede:** selecione VPC.
    5. **VPC:** selecione a VPC que criou anteriormente.
    6. **Marca:** digite um par chave/valor para marcar o grupo de segurança para facilitar a pesquisa/filtragem mais rápida posteriormente.
5. Clique em **OK** e, na caixa de diálogo Anotações , clique em Criar regras agora.
6. Para cada uma das portas listadas na guia Entrada , clique em Modificar e, no campo Objetos de Autorização, altere o intervalo de endereços IP para corresponder à sua rede e permitir que somente o tráfego dessa rede se conecte à sua instância do ECS.

## Etapa 3: configurar uma instância do ECS

Crie uma instância do ECS onde você instalará o Tableau Server.

1. No painel da Alibaba Cloud, em **Produtos e serviços**, clique em **Serviço de computação elástica**.
2. Na página **Serviço de Computação Elástica**, clique em **Instâncias**.
3. Na página **Instâncias** , clique em Criar instância.
4. Na página Serviço de Computação Elástica (ECS), clique em Personalizar.
5. Em Método de Faturamento, clique em Assinatura.
6. Em Região, selecione a região e a zona de disponibilidade em que você criou a VPC.
7. Em Tipo de Instância, selecione Geração atual, selecione Arquitetura X86 e, na lista Instâncias, selecione ecs.g5.4xlarge.
    
    **Observação:** alguns tipos de instância podem não estar disponíveis em todas as regiões.
8. Em Imagem, selecione Imagem pública e na lista de sistemas operacionais, selecione Windows Server e uma das versões suportadas, por exemplo, 2012 R2 Data Center Edition 64bit English Edition.
9. Em Armazenamento, em Disco do sistema, selecione Disco SSD Cloud e defina o tamanho como 50 GiB.
10. Em Disco de dados, clique em Adicionar disco, selecione Disco SSD Cloud e defina o tamanho como 100 GiB.
11. Em Duração, escolha o período de tempo pelo qual deseja alugar a instância e clique em Avançar: Rede.
12. Em Rede, selecione a VPC e a VSwitch que criou anteriormente.
13. Em Grupo de segurança, selecione o grupo de segurança criado anteriormente.
14. Clique em Avançar: Configurações do sistema e especifique a senha do administrador e o nome da instância.
15. Clique em Avançar: Agrupamento, especifique as marcas ou conjuntos de implantação e clique em Avançar: Visualizar.
16. Revise suas seleções, examine os Termos de serviço e clique em **Criar pedido**.

## Etapa 4: conectar-se à instância do ECS

Após criar sua instância do ECS, é necessário conectá-la e prepará-la para instalar o Tableau Server. Para obter mais informações sobre como se conectar a uma instância do ECS, consulte [Conectar-se a instâncias](https://www.alibabacloud.com/help/doc-detail/71529.htm) no site da Alibaba.

1. No painel da Alibaba Cloud, em **Produtos e serviços**, clique em **Serviço de computação elástica**.
2. Na página **Serviço de Computação Elástica**, clique em **Instâncias**.
3. Na lista de instâncias, selecione sua instância e clique em **Conectar**.
4. Se solicitado, digite suas credenciais da VNC.
5. Digite o nome de logon e a senha do Microsoft Windows e pressione Enter.

## Etapa 5: instalar o Tableau Server na sua instância do ECS

Instalar o Tableau Server na instância do ECS é semelhante a instalá-lo em qualquer outro servidor.

1. Copie o programa de instalação do Tableau Server na sua VM executando um dos seguintes procedimentos:
    
    - **Baixe o instalador diretamente**. Enquanto estiver conectado à VM, abra um navegador, vá até a [página de download do Tableau Server](http://www.tableau.com/pt-br/products/server/download) e baixe a versão de 64 bits do Tableau Server.
        
        **Observação:** a configuração de segurança padrão aprimorada no Windows Server determina que o Internet Explorer esteja sempre configurado como Alto para a zona da Internet e não pode ser alterado para essa zona. Dessa forma, ao navegar para sites públicos usando o Internet Explorer, é necessário adicioná-los à lista de sites confiáveis.
    - **Copiar o instalador para a VM**. Caso já tenha uma cópia do instalador do Tableau Server em seu computador, copie-a para a VM. Crie uma pasta na VM onde deseja colocar o instalador. No computador, faça upload do arquivo de instalação do Tableau Server (por exemplo, TableauServer-64bit-10.5.exe) para a instância.
2. Execute o instalador do Tableau Server na VM para iniciar o processo de instalação do servidor. O processo de instalação funciona da mesma forma que em qualquer outro servidor. Para obter mais informações, consulte [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server/pt-br/install_config_top.htm).

## Etapa 6: acessar o Tableau Server de um navegador remoto

Certifique-se de que os usuários possam acessar a instância do Alibaba Cloud ECS em que o Tableau Server foi instalado.

1. No console Serviços de computação elástica, clique em **Instâncias**, selecione sua instância na lista e localize o endereço IP externo.
2. Em outro computador (não na instância), abra um navegador.
3. No navegador, digite o endereço IP externo do Tableau Server instalado na instância. Por exemplo, `http://13.64.47.61`.
4. Faça logon usando as credenciais do usuário administrador criado ao final do processo de instalação. Após entrar, você verá a página Conteúdo do Tableau Server.

## Etapa 7: publicar dados para o Tableau Server na instância do ECS

Depois de configurar o Tableau Server em uma instância do ECS, os usuários de sua empresa poderão publicar pastas de trabalho e fontes de dados no servidor. O processo funciona da mesma maneira que faria se o Tableau Server estivesse instalado no local, exceto que os usuários devem fazer logon no servidor que executa a instância do ECS.

Antes de permitir que os usuários façam publicações, verifique se cada um deles foi criado com a função no site de Publisher (Publicador) no Tableau Server e se têm permissões para Publisher (Publicador). Para obter mais informações, consulte [Adicionar usuários ao Tableau Server](https://help.tableau.com/current/server/pt-br/users_add.htm).

Para publicar pastas de trabalho e fontes de dados no Tableau Server, os usuários devem fazer logon no servidor usando o endereço IP do servidor em nuvem e as credenciais atribuídas anteriormente. Para obter mais informações, consulte [Como publicar pastas de trabalho no Tableau Server](https://help.tableau.com/current/pro/desktop/pt-br/help.htm).

## Etapa 8: gerenciar licenças do Tableau Server

Não é necessário gerenciar sua licença do Tableau Server se interromper a instância do ECS usando o console da Alibaba Cloud, ou de dentro da própria instância. Quando você [interrompe uma instância](https://www.alibabacloud.com/help/doc-detail/25441.htm) usando o console ECS, a instância ainda pode receber encargos.

Excluir uma instância desaloca todos os seus recursos, incluindo armazenamento externo. Você pode excluir sua instância quando não precisar mais dela. Sempre desative sua licença do Tableau Server antes de interromper e excluir a instância.

Antes de excluir a instância, faça o seguinte:

1. Faça logon em sua instância.
2. Crie um backup do Tableau Server, em seguida copie o arquivo `.tsbak` em outro local, como o [Serviço de armazenamento de objeto da Alibaba Cloud](https://www.alibabacloud.com/help/doc-detail/31817.htm), que será acessível depois que a VM não estiver mais disponível. Para obter mais informações, consulte [Executar um backup e uma restauração completos do Tableau Server](https://help.tableau.com/current/server/pt-br/backup_restore.htm).
3. Use o comando [tsm licenses deactivate](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMDeactivate) para desativar sua chave do produto do Tableau Server. Agora você pode interromper e excluir sua VM.