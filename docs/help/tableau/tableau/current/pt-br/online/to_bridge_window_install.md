---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4205da8a17701e6746f3f25bbe04decf40aa5f1b2c60c850eb916be5dc7206f
title: Instalar o cliente Windows
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5648d8e6380a405f354b5196e21770b4fcdc9e9fb10566d6d411d5c59d66908f
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Instalar o cliente Windows

Para instalações do Windows, a Tableau recomenda a instalação do cliente Bridge em uma máquina dedicada atrás de seu firewall para que não concorra com os recursos de outros aplicativos.Apenas um cliente pode ser instalado em uma máquina.

### Requisitos do cliente Bridge

A seguir estão os requisitos de administração e acesso para o cliente Bridge.

- A IU do cliente Bridge é necessária para realizar login interativo no Tableau Cloud.
- O _Perfil de usuário_ na unidade de inicialização para armazenar o conteúdo de `My Tableau Bridge Repository.`
- O usuário de login deve ser o administrador local da máquina, ou equivalente, para executar o cliente Bridge no modo de serviço.
- Acesso ao cofre do SO específico do usuário de login atual para armazenamento:
    - Tokens de login do servidor online específicos para o usuário de login atual da sessão do Windows.
    - Credenciais de conexão de dados (informações de login simples) para solicitações de extração remota.

### Recomendações do sistema

O Bridge está disponível para o sistema operacional Windows.Você também pode instalar o cliente em uma máquina virtual.Para obter informações sobre quais versões do Windows são aceitas e outras recomendações, revise [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm).[Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm)

## Instalação do Bridge

Siga o procedimento abaixo para instalar o cliente do Bridge no Windows.Você não precisa de uma chave do produto do Tableau para instalar ou usar o cliente.

1. Baixe o instalador da página [Downloads](https://www.tableau.com/pt-br/support/releases/bridge) no site do Tableau.Recomendamos baixar a versão mais recente listada na página para aproveitar as últimas atualizações de segurança e recursos.
2. Execute o instalador.Você pode instalar o cliente usando uma conta de serviço compartilhada do Windows.
    
    A conta usada para executar o cliente é a que está conectada ao Windows no momento da configuração.
    
    Se o cliente estiver configurado com uma conta de usuário local individual, você não poderá alterar a conta para uma conta de serviço compartilhado sem reinstalar o Bridge.Para alterar a conta, desinstale o Bridge como usuário atual, faça login na conta de serviço compartilhado, reinstale e configure o Bridge.
    
    Para o modo de Serviço, a conta de usuário do Windows deve ser membro do grupo Administradores local na máquina.Além disso, para atualizar as fontes de dados baseadas em arquivos, a conta seja de domínio com acesso à unidade compartilhada da rede onde os dados do arquivo estão hospedados.
3. Quando solicitado, aceite o contrato de licença para continuar.
4. (Opcional) Personalize a instalação clicando em Personalizar .Você pode alterar qualquer uma das seguintes opções:
    
    - **Local da instalação**: é possível especificar um local diferente para instalar o cliente.A menos que o administrador do Windows tenha alterado explicitamente as configurações de perfil padrão do usuário, os diretórios TEMP e os perfis de usuário residirão na unidade do sistema (por exemplo, C:), mesmo se o cliente Bridge estiver instalado em uma unidade separada (por exemplo, D:).Essa é uma consideração importante para o planejamento de capacidade e desempenho do disco rígido.Para obter mais informações, consulte [Planejamento do espaço em disco para Windows](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm#disk-windows).
    - **Criar um atalho para a área de trabalho**: se não quiser criar automaticamente um atalho para a área de trabalho no Bridge, desmarque a caixa de seleção.
    - **Criar um atalho para o menu Iniciar**: se não quiser adicionar automaticamente um atalho para o menu Iniciar no Bridge, desmarque a caixa de seleção
    - **Ativar relatório de erros:** se o Bridge tiver um problema e for fechado inesperadamente, os arquivos de despejo e registros da falha serão gerados e enviados para o Tableau.Para desativar esta opção, desmarque essa caixa de seleção durante a instalação.Você também pode desativar essa opção (ou ativá-la novamente) no cliente após a instalação.Para obter mais informações, consulte [Relatórios de erros](#error_reports).
5. Clique em Instalar para iniciar a instalação do cliente.

Depois que o cliente for instalado, você poderá iniciá-lo clicando duas vezes no atalho do Bridge na área de trabalho ou no Tableau Desktop (se estiver instalado na mesma máquina do Bridge).

### Sobre Meu repositório do Tableau Bridge

Como parte da instalação do Bridge, é criada uma pasta nomeada **Meu repositório do Tableau Bridge** na máquina onde o cliente está instalado.Essa pasta do repositório contém subpastas importantes, como **Logs** e **Configuração**, que o Bridge precisa para funcionar adequadamente.

A pasta é criada na pasta Documentos: _\\Users\\<user>\\Documents\\Meu repositório do Tableau Bridge_.

**Importante:** recomendamos fortemente não precisam altere a pasta que o Bridge usa como repositório.

## Atualizar o Bridge

Manter-se atualizado com a versão mais recente do Bridge garante que você aproveite novos recursos, atualizações de segurança e correções de desempenho.Dependendo do seu ambiente e das necessidades de redundância, escolha um dos três métodos de atualização abaixo.

### Método 1: atualização paralela (recomendado)

Use este método para pools com um único cliente Bridge quando precisar minimizar o tempo de inatividade e garantir um estado de fallback.Isso envolve a instalação da nova versão em hardware separado.

**Para realizar uma atualização paralela:**

1. **Instalar o novo cliente**: instale o cliente mais recente do Tableau Bridge em uma nova máquina (consulte a seção [Instalar o Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm)).
2. **Ingressar no pool**: adicione este novo cliente ao mesmo pool do cliente existente.(Consulte [Configurar pools](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm)).
3. **Interromper o cliente antigo**: na máquina antiga, interrompa o cliente do Bridge:

- Se estiver em execução no **Modo de serviço**: altere o modo para **Aplicativo** no canto inferior esquerdo para garantir que o serviço pare completamente.
- Selecione **Configurações** > **Sair**.

1. **Validar**: monitore a integridade dos seus trabalhos do Bridge para garantir que o novo cliente esteja estável.
2. **Desativar**: assim que a estabilidade for confirmada, remova o cliente antigo do pool:

- Abra as configurações do pool no Tableau Cloud, identifique a máquina antiga e clique em **Excluir**.

- **Limpeza**: aguarde o período limite de atualização de extração expirar (o padrão é 24 horas) antes da desativação ou reutilização do hardware antigo.

### Método 2: fazer upgrade de um pool com vários clientes

Se seu pool já contiver vários clientes ativos, a redundância inerente do pool permite fazer upgrade no local sem hardware adicional.

**Para fazer upgrade com segurança:**

1. **Fazer upgrade de um cliente**: selecione uma máquina no pool e siga as etapas de **Upgrade não paralelo** abaixo.
2. **Isolar para testes**: assim que fizer upgrade do primeiro cliente e ele estiver novamente on-line, interrompa temporariamente os outros clientes (mais antigos) no pool para forçar os trabalhos por meio da nova versão.

**Observação:** para pará-los, alterne do modo **Serviço** para o modo **Aplicativo**, em seguida, selecione **Configurações** > **Sair**.

1. **Monitorar**: valide a integridade dos trabalhos do Bridge no cliente que fez upgrade.
2. **Complete o pool**: após confirmar a estabilidade, repita o processo de atualização nas máquinas restantes do pool.

### Método 3: atualização não paralela (máquina única)

Se não puder usar hardware separado e precisar fazer upgrade na máquina existente, siga estas etapas.

**Aviso:** Os trabalhos do Bridge não serão executados durante este processo, e você não terá uma comparação lado a lado para estabilidade.

**Para fazer upgrade em uma única máquina**:

1. **Sair do cliente atual**: \* Se estiver em execução no **modo Serviço**, alterne primeiro para o modo **Aplicativo** para interromper o serviço em segundo plano.

- Selecione **Configurações** > **Sair**.

1. **Instalar a atualização**: execute o instalador da nova versão do Tableau Bridge.Substituirá a versão existente, mantendo sua configuração.
2. **Reiniciar**: após a instalação, o cliente será iniciado automaticamente.Se usou anteriormente o **Modo de serviço**, alterne o botão de volta para **Serviço**.

### Verificação pós-atualização

Independentemente do método usado, sempre verifique o seguinte após uma atualização:

- **Modo**: certifique-se de que o cliente esteja no modo correto (Serviço x Aplicativo).
- **Status**: confirme se o cliente exibe “Conectado” e “Pronto” na interface do Bridge.
- **Tempos limite**: para clientes removidos, consulte seu [dataSourceRefreshSettings](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm) se personalizou o tempo limite padrão de 24 horas.

## Relatórios de erros

Você pode ajudar a melhorar o Bridge enviando automaticamente os relatórios de erros para o Tableau.Os relatórios de erros são compostos por arquivos de despejo da falha que são enviados para o Tableau quando o cliente do Bridge precisa fechar inesperadamente (falha).Esses arquivos são usados ​​pelo Tableau para identificar e resolver problemas que podem causar o fechamento inesperado do cliente.

**Importante:** desative esta opção se os seus dados estiverem sujeitos a regulamentos de privacidade.

### O que há em um relatório de erros

O pacote criptografado é composto dos seguintes arquivos: arquivos de despejo de falha e núcleo e arquivos de manifesto relacionados à falha.

Os arquivos podem conter dados que incluem:

- Informações específicas da máquina.Por exemplo: hardware, sistema operacional, domínio etc.
- Instantâneo do conteúdo da memória no momento da falha.Por exemplo: quais fontes de dados tinham extrações atualizadas, quais tinham consultas em tempo real etc.
- Informações que o Bridge estava processando no momento da falha, incluindo informações de identificação do cliente que podem ser usadas para corrigir o erro.Por exemplo: quem está usando o Bridge com qual site, o nome do cliente no qual o usuário está conectado etc.

Para obter mais informações sobre como o Tableau trata informações confidenciais, consulte a [política de privacidade do Tableau](https://www.tableau.com/pt-br/privacy) no site do Tableau.

### Configurar relatórios de erros automáticos

Você pode configurar o Bridge para enviar relatórios de erros automaticamente em um dos dois locais: durante o processo de instalação do cliente ou após a instalação diretamente no cliente.

#### Ativar a opção de relatórios automáticos de erros durante a instalação do cliente

Durante a instalação, a opção para enviar automaticamente relatórios de erros do cliente é selecionada por padrão.No entanto, você pode remover a seleção.

![Uma tela de instalação do Tableau Bridge com opções para criar atalhos na área de trabalho e habilitar relatórios de erros.](/tableau/current/pt-br/online/pt-br/Img/bridge_installer_error_reporting_WOdriver.png)

#### Desativar a opção de relatórios automáticos de erros no cliente

Se você decidiu usar a configuração padrão durante o processo de instalação e decidir posteriormente que não deseja permitir que os relatórios de erros sejam enviados automaticamente, é possível modificar a opção no menu do cliente.

![O menu de configurações do Tableau Bridge oferece a opção de enviar relatórios de erros.](/tableau/current/pt-br/online/pt-br/Img/bridge_send_error_reports.png)

## Instalar o Bridge da linha de comando

Se você for um administrador local na máquina, é possível instalar o cliente do Bridge na linha de comando.

### Sintaxe da linha de comando geral

A sintaxe para executar o instalador do Bridge da linha de comando é a seguinte:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Algumas observações sobre a sintaxe:

- O arquivo `tableau<installer_name>.exe` é o instalador do cliente para o produto e a versão que você está instalando.
- As opções especificam como o processo de instalação deve ser executado.Por exemplo, se deve exibir a saída durante a instalação e se deve criar arquivos de registro.
- As configurações de propriedades especificam as configurações que o instalador deve fazer durante o processo de instalação.

#### Exemplo de comando do instalador

O exemplo a seguir mostra um comando do instalador com algumas opções e configurações de propriedade.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

Você deve executar o comando do diretório em que o arquivo .exe está localizado ou especificar um caminho completo para o local do arquivo .exe na máquina.Não execute o instalador em um diretório compartilhado na sua rede.Em vez disso, baixe o arquivo .exe para um diretório na máquina em que deseja instalar o cliente.

### Opções e propriedades do instalador

Você pode especificar uma ou mais opções na linha de comando para o instalador.

#### Opções do instalador

Algumas observações sobre as opções: 

- Cada opção é prefixada com uma barra (/).
- As opções devem estar antes das propriedades.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Opção</th><th>Descrição</th></tr><tr><td><code>quiet</code></td><td>Executa o instalador sem mensagens (de status ou de progresso de instalação)&nbsp;e sem precisar de interação do usuário.O cliente não é iniciado depois que a instalação é concluída.</td></tr><tr><td><code>passive</code></td><td>Executa o instalador e exibe as caixas de diálogo e o status de instalação.Não solicita informações do usuário.O cliente é iniciado depois que a instalação é concluída.</td></tr><tr><td><code>norestart</code></td><td>Suprime qualquer tentativa de reiniciar.Como padrão, o instalador avisará a você antes da reinicialização, a menos que seja executado em modo silencioso.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Registra informações de instalação no caminho e arquivo especificados.Especifique o caminho e o nome de arquivo, por exemplo,<code>/log "c:\logs\logfile.txt"</code>.O arquivo de registro padrão é o diretório <code>%TEMP%</code> do sistema.</td></tr><tr><td><code>repair</code></td><td>Execute o instalador para reparar uma instalação existente do Bridge.</td></tr><tr><td><code>h</code></td><td>Opções de listas de ajuda e propriedades do instalador.</td></tr></tbody></table>

#### Propriedades do instalador

Você também pode incluir uma ou mais propriedades na linha de comando para o instalador.

Algumas observações sobre as propriedades:

- Todas essas propriedades podem ser usadas para a instalação inicial o do cliente.Elas não podem ser usadas para atualizar configurações após a instalação inicial.
- Os nomes da propriedade diferenciam letras maiúsculas de minúsculas.
- Não há espaços em ambas as extremidades do sinal de igual.
- Cada conjunto de propriedade está delimitado por um espaço.
- As propriedades devem ser usadas depois das opções.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Propriedade</th><th>Descrição</th><th>Valor</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Aceita o Contrato de licença do usuário final (EULA).Se você não definir esta opção para <code>1</code>, o Bridge não poderá ser instalado usando o modo silencioso.</td><td>1=Aceitar<br>0=Não aceitar (padrão)</td></tr><tr><td><code>CRASHDUMP</code></td><td>Você pode definir essa opção como "1" para ajudar a melhorar o Bridge, enviando relatórios de erros para o Tableau automaticamente quando houver falha do cliente.Para obter mais informações, consulte <a href="#error_reports" class="xref">Relatórios de erros</a>.</td><td>1=Sim (padrão)<br>0=Não</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Cria um atalho na área de trabalho.</td><td>1=Sim (padrão)<br>0=Não</td></tr><tr><td><code>DRIVERDIR</code></td><td>Especifique um diretório de instalação (diferente do padrão) para os drivers de banco de dados.Esta opção cria o diretório e uma entrada no registro HKEY_LOCAL_MACHINE\.O local padrão dos drivers é C:\Arquivos de programas\Tableau\Drivers.</td><td>Um caminho como o <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Especifica um diretório de instalação diferente do padrão.</p><p>Se você especificar um diretório personalizado para o local de instalação e planejar instalar versões futuras nesse mesmo local, será necessário especificar uma subpasta específica da versão a ser instalada.Caso contrário, será necessário desinstalar a versão anterior primeiro.</p><p>Instalações lado a lado de várias versões no mesmo subdiretório não são aceitas.</p></td><td>Um caminho como o <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>É possível definir essa opção como "1" para evitar que o novo aplicativo abra automaticamente ao concluir o processo de instalação.Essa opção se aplica ao manual Instalação.Essa opção não se aplica a instalações silenciosas, já que o Tableau Bridge não abre automaticamente ao usá-la.</td><td>1=Sim<br>0=Não (padrão)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Crie uma entrada do Tableau Bridge no menu Iniciar do Windows.</td><td>1=Sim (padrão)<br>0=Não</td></tr></tbody></table>

## Desinstalar o Bridge

Embora não seja necessário desinstalar versões anteriores do cliente do Bridge ao instalar uma versão mais recente, é possível desinstalar o Bridge 2018.2 e posteriores, caso não precise mais na máquina.

O método primário para desinstalar o cliente é por meio do Painel de controle do Windows.

Como alternativa, você pode usar o procedimento a seguir para desinstalar o Bridge da linha de comando.

1. Abra o prompt de comando como um administrador.
2. No local em que o .exe estiver instalado, execute o comando a seguir:
    
    `tableau<installer_name>.exe /uninstall /quiet`