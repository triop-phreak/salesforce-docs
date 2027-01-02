---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b65705f63ab29deb98b737d42d79b9a1833162f2f219cdabeba4d487731fa41
title: Instalar e configurar nós adicionais
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/install_additional_nodes.md
canonical_url: https://help.tableau.com/current/server/pt-br/install_additional_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab96da5779804d5a9955b3d7d63c5dc13668f8192cd9e3ed1981990ef23f8fb9
description: Install and configure additional Tableau Server nodes for redundancy and capacity.
---
[Pular para o conteúdo principal](#main-content)

# Instalar e configurar nós adicionais

Depois de instalar o Tableau Server em um computador (ou nó), o servidor estará pronto para uso, mas não possui redundância. Caso haja um problema com um processo ou com o computador em si, o Tableau Server pode ficar indisponível. Alem disso, todos os processos estão em execução em um único computador, então pode ocorrer disputa por recursos neste computador.

É possível estender a instalação do Tableau Server ao adicionar o Tableau aos nós adicionais, criando uma instalação distribuída. Este artigo descreve as etapas gerais para a instalação do Tableau Server em nós adicionais e supõe que o Tableau em já esteja instalado no nó inicial. Para obter mais informações sobre a instalação do Tableau no nó inicial, consulte [Instalar o TSM](https://help.tableau.com/current/server/pt-br/setup.htm).

Se você estiver instalando o Tableau Server em vários nós, será necessário instalar e configurar um nó de cada vez. Isso facilita a solução de problemas que talvez você possa encontrar.

**Importante**: você deve adicionar e configurar nós adicionais quando puder concluir completamente o processo ao aplicar alterações pendentes. Adicionar um nó sem concluir, aplicando alterações pendentes, pode fazer com que os usuários não possam entrar no Tableau Server.

## Local da instalação

A localização da instalação do Tableau Server deve ser a mesma em todos os nós de um cluster. Isso é válido para instalações na localização padrão ou em localização não padrão.

### Gerar o arquivo bootstrap do nó

1. Abra o TSM em um navegador:
    
    `https://<tsm-computer-name>:8850`
    
    Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm).
2. Clique na guia Configuração e, na caixa Adicionar um nó, clique em Baixar arquivo bootstrap.
    
    ![Uma lista de processos e o número de instâncias em uma implantação do Tableau Server.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-linux-generate-bootstrap.png)
    
    O arquivo bootstrap é criado e copiado no computador local.
    
    As credenciais inseridas são incluídas no arquivo bootstrap, por padrão. Se você não quiser credenciais inseridas no arquivo bootstrap, desmarque a opção Incluir credenciais temporárias no arquivo. Se você quiser desabilitar completamente a capacidade de incluir credenciais inseridas nos arquivos bootstrap de nó, defina uma opção de configuração para o servidor. Consulte [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#pwdlessbootstrap) para obter mais detalhes.

### Instalar e configurar um nó adicional

Antes de começar, verifique se o arquivo bootstrap do nó está correto. Por exemplo, se tiver executado o `[tsm security regenerate-internal-tokens](https://help.tableau.com/current/server/pt-br/cli_security_tsm.htm#regenerate-tokens)` depois de gerar um arquivo bootstrap, a inicialização falhará.

1. Copie o instalador original usado no primeiro computador, juntamente ao arquivo bootstrap gerado e coloque-os em um local acessível do novo computador no qual o Tableau Server está sendo adicionado. Isso pode ser um compartilhamento de rede montado, ou diretamente no computador.
2. Se estiver executando um firewall local, será necessário configurar as regras de firewall para todos os nós no cluster. Para obter mais informações, consulte [Configuração do firewall local](https://help.tableau.com/current/server/pt-br/requ.htm#firewall).
3. No novo nó, execute o programa de instalação do Tableau Server. Esse deve ser o mesmo programa de instalação executado no nó inicial para instalar o Tableau Server. Aceite os termos do contrato de licença e clique em **Avançar**.
4. O local de instalação deve ser o mesmo em todos os nós.
    
    Insira o local de instalação ou clique em Procurar para navegar até o local de instalação. Clique em **Próximo** para continuar.
    
    ![](/tableau/current/pt-br/server/pt-br/Img/tsm-install-path.png)
5. Durante a instalação, você será solicitado a selecionar um tipo de instalação.
    
    Selecione Incluir nó adicional ao cluster do Tableau Server existente Clique em Próximo para continuar.
    
    ![](/tableau/current/pt-br/server/pt-br/Img/tsm-install-type-additional.png)
6. A opção **Usar ATR para ativação do produto** definida para o Nó 1 será selecionada automaticamente:
    
    **Importante:** a partir da versão 2025.1.0, esta tela não será mais exibida. O serviço ATR é usado por padrão. Se você quiser usar o serviço de licenciamento legado, deverá instalar o Tableau Server a partir da linha de comando usando o `ACTIVATIONSERVICE` alterne para especificar a opção não padrão. Para obter mais informações, consulte [Instalar switches e propriedades do Tableau Server](https://help.tableau.com/current/server/pt-br/silent_installer_flags.htm)
    
    ![](/tableau/current/pt-br/server/pt-br/Img/tsm-install-activation-type-additional.png)
    
    Clique em **Instalar** para continuar.
    
    Se o prompt do Windows Defender Firewall for exibido, clique em Permitir acesso. Pode ser necessário fazer isso várias vezes para que a instalação seja concluída.
7. No instalador, depois que os arquivos do Tableau Server forem copiados, você será solicitado a fornecer o arquivo bootstrap e o nome e a senha do administrador do TSM:
    
    ![Uma janela de configuração com campos em branco para o arquivo de Bootstrap, o nome de usuário do TSM e a senha do TSM.](/tableau/current/pt-br/server/pt-br/Img/tsm-installer-node-config.png)
    
    Insira o local do arquivo de inicialização ou clique em Procurar para navegar até o local. Se o arquivo de bootstrap não incluir credenciais inseridas ou se essas credenciais expiraram, digite o nome de usuário e a senha do administrador do TSM. Essas credenciais devem ser as do usuário usado durante o processo de instalação no nó inicial.
    
    Clique em Próximo para continuar.
8. Uma janela do navegador é aberta e você é solicitado a fazer logon no TSM. Insira o nome de usuário e a senha do administrador do TSM.
    
    Se nenhuma janela do navegador for aberta automaticamente, abra uma janela e navegue até o TSM:
    
    `https://<tsm-computer-name>:8850`
9. No TSM, clique em Configuração.
    
    Uma mensagem é exibida, informando que o nó foi adicionado:
    
    ![Mensagem indicando que um novo nó foi adicionado a um cluster no Tableau Server.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-node-added.png)
10. Clique em Continuar.

### Configurar o nó adicional com o controlador de cluster

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850
    
    Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm).
2. Clique na guia Configuração. Uma mensagem deve informar que o novo nó foi adicionado.
    
    ![Mensagem indicando que um novo nó foi adicionado a um cluster no Tableau Server.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-node-added.png)
    
    Clique em Continuar para descartar a mensagem.
3. O Controlador de cluster faz parte da topologia mínima e já está selecionado. Cada nó deve executar o Controlador de cluster.
    
    Se você quiser definir apenas a topologia mínima para o nó, vá para a Etapa 4 abaixo. Você pode fazer isso se estiver incluindo nós adicionais e não estiver pronto para configurar esse nó além do mínimo.
    
    Se quiser incluir processos adicionais na topologia mínima, especifique os processos que deverão ser executados no nó. Faça isso selecionando os processos desejados ou especificando o número de processos que devem ser executados no nó.
    
    Por exemplo, para adicionar um Gateway e duas instâncias do Processador em segundo plano no nó:
    
    1. Selecione Gateway.
    2. Defina a contagem do Processador em segundo plano como 2.
        
        Adicionar o processador em segundo plano a um nó também adicionará uma instância do processador de dados caso ainda não exista uma no nó.
    
    Os processos específicos e as contagens de processos definidos dependerão do ambiente e das necessidades organizacionais. Ao adicionar um outro processo, alguns processos são adicionados automaticamente. Para obter mais informações, consulte [Configurar nós](https://help.tableau.com/current/server/pt-br/config_nodes.htm) e [Processos do Tableau Server](https://help.tableau.com/current/server/pt-br/processes.htm).
    
    **Observação:** a interface de usuário na Web do TSM limita a um máximo de 8 instâncias de processos que permitem selecionar o número de instâncias. Para configurar mais instâncias, use a linha de comando e o comando `TSM topology set-process` . Para obter mais informações, consulte [tsm topology set-process](https://help.tableau.com/current/server/pt-br/cli_topology_tsm.htm#TSMSetProcess).
4. Clique em Alterações pendentes na parte superior da página:
    
    ![Barra de ferramentas do Tableau Server Manager indicando que há alterações pendentes.](/tableau/current/pt-br/server/pt-br/Img/tsm-ui-pending-changes-btn.png)
    
    Se você estiver configurando um cluster de três ou mais nós, um aviso de ensemble do Serviço de coordenação será exibido. Você pode continuar. Você implantará um ensemble do Serviço de coordenação em uma etapa separada.
5. Clique em Aplicar alterações e reiniciar e Confirmar para confirmar uma reinicialização do Tableau Server.
    
    Depois que o Tableau Server reiniciar, o nó é incluído com a topologia mínima necessária e qualquer processo adicional configurado por você.

**Observação:** esse método de instalação a partir da linha de comando requer que você defina as variáveis de ambiente do Windows em cada nó adicional para o nome de usuário e senha de um administrador no nó inicial. Para obter um método de automação alternativo da instalação do Tableau Server sem a inclusão de credenciais codificadas, consulte [Instalação automatizada do Tableau Server](https://help.tableau.com/current/server/pt-br/automated_install_windows.htm).

### Gerar o arquivo bootstrap do nó

Para instalar o Tableau Server em mais computadores, use o mesmo instalador usado no nó inicial e o arquivo "bootstrap" gerado no nó inicial.

**Importante**: o arquivo do bootstrap contém uma cópia do arquivo do repositório de chaves principal, usado para criptografar os segredos da configuração. O arquivo também pode ter credenciais inseridas válidas por um período predeterminado (consulte [tabadmincontroller.auth.expiration.minutes](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#tabadminctrlrauthexpire)) e servir como um cookie de sessão. Recomendamos fortemente que você tome medidas adicionais para proteger o arquivo bootstrap.

1. Após instalar o Tableau Server no nó inicial, gere o arquivo bootstrap do nó.
2. No nó inicial, abra um prompt de comando como um administrador.
3. Digite este comando para gerar o arquivo bootstrap:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json`
    
    As credenciais inseridas são incluídas no arquivo bootstrap, por padrão. Se você não quiser que o arquivo bootstrap inclua credenciais, use a opção `-nec` ou `--no-embedded-credentials`:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json --no-embedded-credentials`.
    
    Se você quiser desabilitar completamente a capacidade de incluir credenciais inseridas nos arquivos bootstrap de nó, defina uma opção de configuração para o servidor. Consulte [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#pwdlessbootstrap) para obter mais detalhes.

### Instalar e configurar um nó adicional

1. Copie o instalador original usado no primeiro computador, juntamente ao arquivo bootstrap gerado e coloque-os em um local acessível do novo computador no qual o Tableau Server está sendo adicionado. Isso pode ser um compartilhamento de rede montado, ou diretamente no computador.
2. Se estiver executando um firewall local, será necessário configurar as regras de firewall para todos os nós no cluster. Para obter mais informações, consulte [Configuração do firewall local](https://help.tableau.com/current/server/pt-br/requ.htm#firewall).
3. No novo nó, execute o programa de instalação do Tableau Server. Esse deve ser o mesmo programa de instalação executado no nó inicial para instalar o Tableau Server.
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 EMBEDDEDCREDENTIAL=1 BOOTSTRAPFILE="path\\bootstrapfile"
    
    Para obter mais informações sobre os switches que você pode usar com o Programa de instalação, consulte [Instalar switches e propriedades do Tableau Server](https://help.tableau.com/current/server/pt-br/silent_installer_flags.htm).

### Configurar o nó adicional

**Observação:** este exemplo básico ilustra como configurar a topologia em um nó. Para um exemplo mais detalhado sobre como trabalhar em vários nós, consulte [Exemplo: Instalar e configurar um cluster HA de três nós](https://help.tableau.com/current/server/pt-br/distrib_ha_install_3node.htm).

No nó inicial (original), defina a topologia para o nó rescem adicionado. A topologia determina quais processos devem ser executados no nó e quantas instâncias de cada processo devem ser executadas. A topologia para o nó dependerá do ambiente e das necessidades organizacionais. Veja abaixo exemplos de configuração da topologia.

1. No nó inicial (original), abra um prompt de comando.
2. Obtenha o node-id do novo nó:
    
    tsm topology list-nodes -v
    
    A opção `-v` lista os nós e processos em execução. Você pode identificar o nó recém adicionado porque ele não apresentará nenhum processo.
3. Especifique os processos individuais que devem ser executados neste nó:
    
    Execute essa ação com o segunte comando:
    
    `tsm topology set-process -n <nodeID> -pr <processname> -c <n>`
    
    É obrigatório adicionar uma instância do Controlador de cluster em cada nó.
    
    Por exemplo, para adicionar o Controlador de cluster, duas instâncias do Processador em segundo plano e um Gateway ao node2:
    
    tsm topology set-process -n node2 -pr clustercontroller -c 1
    tsm topology set-process -n node2 -pr backgrounder -c 2
    tsm topology set-process -n node2 -pr gateway -c 1
    
    Os processos específicos e as contagens de processos definidos dependerão do ambiente e das necessidades organizacionais. Ao adicionar um outro processo, alguns processos são adicionados automaticamente. Para obter mais informações, consulte [Configurar nós](https://help.tableau.com/current/server/pt-br/config_nodes.htm) e [Processos do Tableau Server](https://help.tableau.com/current/server/pt-br/processes.htm).
4. Aplique a configuração do nó. Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply).
    
    `tsm pending-changes apply`
    
    Um aviso sobre a implantação de um ensemble do Serviço de coordenação será exibido se você tiver implantado um cluster de três ou cinco nós. Se esse for o único aviso, é possível substituí-lo com segurança usando a opção `--ignore-warnings` para aplicar as alterações de configuração apesar do aviso.
    
    ```
    tsm pending-changes apply --ignore-warnings
    ```

## Instalar drivers

É necessário instalar drivers para que o Tableau Server possa se conectar aos dados que executam as extrações. Instale os drivers em nós que estejam executando qualquer um dos seguintes processos:

- VizQL Server (vizqlserver)
- Servidor de aplicativos (vizportal)
- Servidor de dados (dataserver)
- Processador em segundo plano (backgrounder)

### Drivers e exibições administrativas

Se quiser usar as exibições administrativas integradas no Tableau Server, também é necessário instalar o driver do PostgreSQL em qualquer nó que estiver executando algum dos processo acima.

Para obter mais informações, consulte [Drivers de banco de dados](https://help.tableau.com/current/server/pt-br/dbdriver.htm).

## Instalar o agente Resource Monitoring Tool do Tableau

Se estiver usando o Resource Monitoring Tool para monitorar o Desempenho do Servidor Tableau, ao adicionar um novo nó, também deve instalar o Resource Monitoring Tool. Para obter mais informações, consulte [Alterações de topologia do Tableau Server](https://help.tableau.com/current/server/pt-br/rmt-tableau-server-topology-changes.htm).