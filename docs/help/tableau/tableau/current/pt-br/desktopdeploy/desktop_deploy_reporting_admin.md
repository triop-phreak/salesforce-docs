---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb8feef0fa97f09c464e16e2a9af098be6750a2983dc87fcfc7bf46301da26d4
title: Gerenciar o uso da licença do Tableau Desktop
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_reporting_admin.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3abf60ddba1fbe7d2873dfc5f6fa8a23134d6a93873f554ad0991f5f98eb3581
description: Configure Tableau Desktop license usage reporting to send data to Tableau Server.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar o uso da licença do Tableau Desktop

Configure relatórios de uso da licença do Tableau Desktop para coletar informações de uso de instâncias individuais do Tableau Desktop e enviá-las a uma instância do Tableau Server designada por você. Use as informações coletadas para ajudar a gerenciar as licenças do Tableau Desktop na sua organização. Para obter informações sobre como rastrear o uso de licenças do servidor, consulte [Exibir licenças do servidor](https://help.tableau.com/current/server/pt-br/view_licenses.htm) na ajuda do Tableau Server.

O Tableau fornece as seguintes ferramentas para ajudá-lo a monitorar e gerenciar o licenciamento e o uso em sua organização.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Ferramenta</td><td>Descrição</td></tr><tr><td>Portal do cliente</td><td><p>Na página do <a href="http://customer.tableau.com/" target="_blank">Portal do cliente</a> no site do Tableau, é possível comprar, gerenciar e visualizar informações de registro para as chaves de produto atribuídas aos usuários. Gerencie sua conta do Tableau em nome da sua organização, baixe pacotes de instalação do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e abra e gerencie as interações de caso atuais e anteriores com a equipe de suporte técnico do Tableau.</p><p>O portal não fornece dados de uso detalhados. No entanto, você pode determinar quem fez as instalações do Tableau na sua empresa, de acordo com os registros de usuário disponíveis no portal.</p></td></tr><tr><td>Relatórios do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>No <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (versão 10.0 e posterior), é possível configurar os relatórios do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> para comunicar informações de uso a uma instância do Tableau Server em execução na sua organização. Esse recurso é apenas para clientes que usam chaves de produto e não para clientes que usam o <span class="mc-variable Variables.IBA_lowercase variable">gerenciamento de licenças baseadas em logon</span>.</p><p>Os relatórios do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> coletam informações de uso de instâncias individuais do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e enviam essas informações para o Tableau Server, onde você pode usar as exibições administrativas para rastrear e informar o uso.</p><p>Ao configurar o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> para reportar as informações de uso, você também pode validar se os pares de registro da chave de produto mostrados no portal correspondem aos pares de usuários do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ativados na sua organização. Para obter mais informações, consulte <a href="#enable" class="xref">Habilitar e configurar os relatórios do Tableau Desktop</a>. Para obter informações sobre como rastrear o uso de licenças do servidor, consulte <a href="https://help.tableau.com/current/server/pt-br/view_licenses.htm" target="_blank">Exibir licenças do servidor</a> na ajuda do Tableau Server.</p></td></tr><tr><td>Suporte para desktop virtual</td><td><p>Configure o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (versão 10.5 e posterior) para desativar uma licença de forma automática após um tempo predeterminado. Esse recurso foi projetado para ser compatível com empresas que usam desktops virtuais não persistentes que podem ser reciclados frequentemente causando uma nova solicitação de ativação.</p><p>Ao configurar as instâncias do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> para retornos de ativação automática, se uma VM&nbsp;for reciclada ou um computador tiver sua imagem recriada, qualquer licença ou concessão ativada do <span class="mc-variable Variables.IBA_lowercase variable">gerenciamento de licenças baseadas em logon</span> nessa VM&nbsp;ou nesse computador será retornada automaticamente após um período predefinido, com a opção de ativá-la em um computador diferente.</p><p>Para obter informações sobre como configurar o Suporte para desktop virtual, consulte <a href="https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_license_deactivate.htm" class="xref">Configurar o Suporte de desktop virtual</a></p></td></tr><tr><td>Relatório de uso de licenças baseadas em logon</td><td><p>É possível exibir o uso de licenças baseadas em logon para <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ou Tableau Server. O relatório mostra ativações, licenças de criador em uso, licenças de criador que não estão em uso e quando uma licença de criador foi usada pela última vez. Para obter mais informações sobre como ativar o gerenciamento de licenças baseadas em logon, consulte <a href="https://help.tableau.com/current/server/pt-br/license_lblm.htm" target="_blank">Gerenciamento de licenças baseadas em logon</a>.</p></td></tr></tbody></table>

## Habilitar e configurar os relatórios do Tableau Desktop

Os relatórios do Tableau Desktop ficam desabilitados por padrão. Para usar o recurso, é necessário fazer o seguinte:

1. Habilite os relatórios no Tableau Server.
2. Configurar as instalações do Tableau Desktop para comunicação com uma ou mais instâncias do Tableau Server.

### Etapa 1: Habilitar os relatórios no Tableau Server

Um administrador do TSM do Tableau Server pode habilitar os relatórios usando a interface na Web do TSM ou a partir de uma linha de comando, usando a CLI do TSM. Você pode fazer isso usando um dos procedimentos listados abaixo.

#### Usar a interface na Web do TSM

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850. Para obter mais informações, consulte [Fazer logon na interface do usuário da Web do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm).
2. Clique em Notificações na guia Configuração e depois clique em Eventos.
3. Em **Monitoramento da integridade do servidor**, marque a caixa **Permitir relatórios de licença do Tableau Desktop**. Isso configura o Tableau Server para relatórios no Desktop.
4. Clique em Salvar alterações pendentes após ter inserido as informações de configuração.
5. Clique em Alterações pendentes na parte superior da página:
    
    ![Barra de ferramentas do Tableau Server Manager indicando que há alterações pendentes.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/tsm-ui-pending-changes-btn.png)
6. Clique em Aplicar alterações e reiniciar.

#### Usar a CLI do TSM

Para habilitar relatórios no Tableau Server, use os seguintes comandos `tsm` em cada instância do Tableau Server com as quais o Tableau Desktop vai se comunicar:

tsm configuration set -k features.DesktopReporting -v true 
tsm pending-changes apply 
tsm restart

Para obter mais informações sobre como usar o `tsm`, consulte [Referência da linha de comando do tsm](https://help.tableau.com/current/server-linux/pt-br/tsm.htm) na Ajuda do Tableau Server.

### Etapa 2: Configurar o Desktop para relatórios

Você pode configurar o Tableau Desktop para relatar informações sobre licenças de duas maneiras:

**Durante a instalação ou a reinstalação (apenas Windows)**

- Para instalações do Tableau em computadores Windows, é possível usar as propriedades de comando do instalador para especificar uma instância do Tableau Server e, assim, gerar relatórios e definir uma frequência diferente para o intervalo de relatório.
- A propriedade `REPORTINGSERVER` define uma ou mais instâncias do Tableau Server para onde as informações dos relatórios de licenciamento são enviadas. Para especificar uma instância do Tableau Server, use a URL que seria normalmente usada para conectar ao servidor, inclusive a porta, se não for a porta padrão 80.
    
    Se o Tableau Server usar SSL, é necessário introduzir a URL com `https://`, em outras ocasiões use `http://`.
- A propriedade `SCHEDULEREPORTINTERVAL` define o intervalo, em segundos, que o Tableau usará na geração de relatórios para o servidor ou servidores.

**Exemplo**

O comando a seguir instala o Tableau Desktop e o configura para reportar para duas instâncias do Tableau Server em um intervalo de duas horas.

Uma instância (`http://mytableau`) usa a porta padrão e não usa SSL. A outra instância (`https://mytableau02`) usa SSL e a porta padrão 443.

tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 SCHEDULEREPORTINTERVAL=7200 REPORTINGSERVER="https://mytableau02,http://mytableau"

Para obter mais informações sobre o uso de propriedades da linha de comando, consulte [Instalar com a linha de comando](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_automate.htm).

**Após a instalação**

- Adicione uma chave de registro do Windows (`ReportingServer`) ou um valor de arquivo `.plist` do Mac (`com.tableau.ReportingServer.plist`) com o endereço de uma ou mais instâncias do Tableau Server para onde deseja enviar as informações de licenciamento.
- É possível configurar a instância do Tableau Desktop para envio de informações dos relatórios em até seis servidores diferentes. É possível, também, editar o registro ou o arquivo .plist para especificar um intervalo de frequência de relatório não-padrão.
    
    Para obter mais informações, consulte [Habilitar relatórios do Tableau Desktop após a instalação](#update) neste tópico.

Se você atualizar o registro ou o arquivo .plist após a instalação do Tableau Desktop, será necessário reiniciar o Tableau Desktop para que as alterações sejam feitas.

## Habilitar relatórios do Tableau Desktop após a instalação

Se a empresa já tiver implantado o Tableau Desktop e deseja usar os relatórios do Desktop, atualize a chave de registro ou o valor do arquivo `.plist` em cada computador onde o Tableau Desktop está instalado.

### Windows

1. Como administrador do computador que executa o Tableau Desktop, faça um backup do arquivo de registro antes de alterá-lo.
2. Abra o Editor de registro e expanda `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`. Em seguida, edite o registro para criar uma nova chave chamada `ReportingServer` com estes valores:
    
    - **Nome**: adicione um valor de cadeia de caracteres chamado `Server`.
    - **Dados**: adicione a URL, ou as URLs, das instâncias do Tableau Server que receberão os dados de relatório da instância do Tableau Desktop. Inclua o protocolo (`http` ou `https`) e o número da porta, se necessário. Separe vários endereços com uma vírgula (,). Você pode incluir até seis endereços. Qualquer endereço após o sexto será ignorado.
        
        Por exemplo, o valor `Server` a seguir configura o Tableau Desktop para gerar relatórios para duas instâncias do Tableau Server. A primeira, `https://mytableau02`, é configurada para SSL e escuta na porta padrão 443. A segunda, `http://mytableau`, não usa SSL e escuta na porta padrão, 80.
        
        `https://mytableau02,http://mytableau`
    - **Nome**: adicione um valor de cadeia de caracteres chamado `ScheduleReportInterval`.
    - **Dados**: adicione um intervalo, em segundos, no qual deseja que o Tableau Desktop gere relatórios para o servidor.
        
        Por exemplo, um valor `ScheduleReportInterval` de `14400` configura o Tableau Desktop para gerar relatórios a cada quatro horas.
    
    A ilustração abaixo mostra como as chaves `Server` e `ScheduleReportInterval` aparecem no editor de registros.

![As chaves Server e Schedule Report Interval no editor do registro.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/license_reporting_server.png)

4. Reinicie o Tableau para que as alterações tenham efeito.

### Mac

#### Atualizar o arquivo .plist em /Library/Preferences

1. Faça um backup do arquivo `.plist` antes de alterá-lo.
2. Torne o local `/Library/Preferences` visível ao executar o comando a seguir:
    
    `defaults write com.apple.finder AppleShowAllFiles YES`
3. Crie um arquivo `com.tableau.ReportingServer.plist` em `/Library/Preferences` com uma chave `Server` definida como o endereço do servidor para o qual deseja que a instância do Tableau Desktop gere relatórios e uma chave `scheduleReportInterval` definida como a frequência em segundos em que o Tableau Desktop deve gerar relatórios para os servidores.
    
    **Exemplo**:
    
    Um arquivo `.plist` configurado para enviar informações a cada quatro horas para dois servidores, `https://mytableau02` e `http://mytableau`.
    
    <?xml version="1.0" encoding="UTF-8"?>
    <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
    <plist version="1.0">
      <dict>
        <key>Server</key>
        <string>https://mytableau02,http://mytableau</string>
        <key>scheduleReportInterval</key>
        <string>14400</string>
      </dict>
    </plist>
4. Reinicie o Tableau para que as alterações tenham efeito.

#### Atualizar o arquivo .plist na linha de comando

1. Faça um backup do arquivo `.plist` antes de alterá-lo.
2. Abra um prompt Terminal como Administrador e use os comandos a seguir para definir o endereço do servidor no qual deseja que a instância do Tableau Desktop gere relatórios e um -string `scheduleReportInterval` para definir a frequência em segundos em que o Tableau Desktop deve gerar relatórios para os servidores.
    
    **Exemplo**:
    
    Enviar informações a cada quatro horas para dois servidores, `https://mytableau02` e `http://mytableau`:
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer Server -string "https://mytableau02,http://mytableau"`
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer scheduleReportInterval -string "14400"`
    
    **Importante:** não copie e cole os exemplos acima no Terminal. Digite-os manualmente para evitar obter um erro.
3. Reinicie o Tableau para que as alterações tenham efeito.

## Exibir o uso do Tableau Desktop e as informações de expiração no Tableau Server

Depois de você configurar as instâncias do Tableau Desktop para gerar relatórios, ele envia informações de uso para o Tableau Server. Se você tiver habilitado a geração de relatórios no Tableau Server, será possível usar a exibição administrativa de Uso da licença do Tableau Desktop para ver os dados de uso da licença.

![Uma tabela com informações de expiração sobre licenças perpétuas, licenças de teste e licenças de prazo.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/adminview_desktop_expiration.png)

A exibição administrativa de Uso da licença do Tableau Desktop pode responder perguntas como:

- Quais tipos de licenças estão instaladas na sua empresa.
- Quais usuários têm licenças do Tableau.
- Quais licenças são usadas com maior e menor frequência.
- Quais licenças estão expiradas ou prestes a expirar.
- Quando serão as renovações de manutenção na sua organização.

Você também pode usar a exibição administrativa para identificar uso intensivo e pode determinar se os usuários específicos não têm usado o Tableau e podem necessitar de treinamento adicional.

Para obter mais informações, consulte [Uso da licença do Desktop](https://help.tableau.com/current/server/pt-br/adminview_desktop_license_usage.htm) e [Vencimento da licença do Desktop](https://help.tableau.com/current/server/pt-br/adminview_desktop_license_expiration.htm) na Ajuda do Tableau Server.

## Exibir uso de licenças baseadas em logon

Você pode visualizar o uso de licenças baseadas em logon no Tableau Cloud ou Tableau Server. O relatório mostra usuários, hosts, função do usuário, produto, versão, ativações, licenças de Creator em uso, licenças de Creator que não estão em uso e quando uma licença de Creator foi usada pela última vez. É possível exibir os dados dos últimos 30 dias até no máximo 183 dias.

Para visualizar a exibição administrativa de Uso de licença Gerenciamento de licenças baseadas em logon:

1. No Tableau Cloud ou Tableau Server, no painel de navegação, clique em Status do site.
    
    ![Página de status do site que exibe uma lista de painéis que monitoram a atividade do site.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/lblm.png)
2. Na página Status do site, clique em Uso de licenças baseadas em logon.
3. Opcional. Na tela do relatório, você pode alterar a janela de tempo para mostrar quando as licenças foram usadas pela última vez, filtrar ações, filtrar o nome do usuário e classificar por colunas.
    
    ![Exemplo de um relatório de uso de gerenciamento de licenças baseado em logon.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/lblm_usage_report.png)