---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71ba7581af172c84bfbe3cb97b28ec16e0b75796e6984aa0cc91b53cf1a5bd7b
title: Configurar notificação de evento do servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c024f122691cd0aaae69a8d2083fc3c71bafc062762bb14a1b1b8b7cdca5254d
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Pular para o conteúdo principal](#main-content)

# Configurar notificação de evento do servidor

Um administrador do Tableau Services Manager (TSM) pode configurar o Tableau Server para permitir notificações para os seguintes eventos:

- Atualizações de conteúdo
    - Falhas na extração (habilitadas por padrão)
    - Exibições de assinatura para usuários (desabilitadas por padrão)
- Monitoramento do processos de servidor
    - Alterações do status de servidor (desabilitadas por padrão)
    - Relatórios de licença do Desktop (desabilitados por padrão)
- Espaço no driver
    - Enviar alertas por e-mail quando o espaço em disco ultrapassar ou permanecer abaixo dos limites pré-configurados (desabilitado por padrão)
    - Registro do histórico de uso (habilitado por padrão)

**Observação:** é preciso configurar o SMTP antes de configurar as assinaturas ou as notificações. Para obter mais informações, consulte [Configurar o SMTP](https://help.tableau.com/current/server-linux/pt-br/config_smtp.htm).

1. Abra o TSM em um navegador:
    
    `https://<tsm-computer-name>:8850`.
    
    Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
2. Clique em Notificações na guia Configuração e clique em Eventos.
3. Configurar definições de notificação para sua empresa:
    
    - Atualizações de conteúdo
        - Enviar e-mail sobre falhas na atualização das extrações
            
            Quando essa opção estiver ativada (o padrão), um administrador do servidor pode configurar notificações de e-mail para serem enviadas quando as atualizações de extração falharem. Essas mensagens são configuradas no nível do site. Dessa forma, mesmo que essa opção esteja ativada, as mensagens não são enviadas a menos que a opção Enviar e-mail para os proprietários de fontes de dados e pastas de trabalho quando houver falha de atualização programada estiver habilitada para um site (ela é habilitada por padrão). Para obter detalhes, consulte [Habilitar o agendamento da atualização de extração e a notificação de falha](https://help.tableau.com/current/server-linux/pt-br/schedule_enable.htm)
        - Permitir que os usuários recebam e-mail para exibições que eles assinaram
            
            Quando essa opção estiver habilitada (por padrão, ela fica desabilitada), um administrador do servidor pode configurar um site para enviar e-mails de assinatura. Essas mensagens por e-mail são configuradas no nível do site e só podem ser configuradas quando essa opção estiver habilitada. Para obter detalhes, consulte [Configurar um site para assinaturas](https://help.tableau.com/current/server-linux/pt-br/subscribe.htm).
            
            Quando os usuários inscrevem-se em uma pasta de trabalho ou exibição, um instantâneo da exibição é enviado por e-mail para eles de forma agendada, para que possam ter acesso às atualizações mais recentes sem precisar fazer logon no Tableau Server.
            
            Para permitir que os usuários anexem renderizações de PDF a e-mails de assinatura, selecione Permitir que os usuários adicionem anexos a exibições assinadas.
    - Monitoramento do processos de servidor
        - Envie e-mails para eventos de processo do Tableau Server (para cima, para baixo e falha)
            
            O Tableau Server envia uma mensagem por e-mail quando o processador de dados, o armazenamento de arquivos, o gateway ou os processos do servidor de repositório param ou reiniciam, ou quando o nó inicial do Tableau Server para ou reinicia.
            
            Caso a instalação executada seja de servidor único (todos os processos no mesmo computador), os alertas de integridade só serão enviados quando o Tableau Server estiver ativo. Nenhum alerta "inativo" é enviado. Em uma instalação distribuída configurada para failover, receber um alerta de inoperância significa que ocorreu falha no repositório ativo ou em uma instância de processador de dados, e um alerta de atividade subsequente significa que a instância passiva (repositório) ou uma segunda instância (processador de dados) do processo assumiu o controle.
            
            **Observação:** o Tableau Server foi projetado para ser autocorretivo. Se um serviço ou processo parar de responder ou falhar, o Tableau Server tentará reiniciá-lo. Isso pode levar de 15 a 30 minutos para ser concluído. Por isso, reagir imediatamente a alertas de serviço ou processo pode ser contraproducente, especialmente em uma instalação com serviços redundantes que podem lidar com solicitações durante a reinicialização.
        - Ativar o Tableau Desktop para relatórios de licenciamento
            
            Os dados de relatórios de licenciamento são originados no Tableau Desktop e enviados para o Tableau Server. Quando essa opção estiver ativada, o Tableau Server irá gerar e exibir o relatório administrativo para relatórios de licença do Desktop. Para obter informações sobre o relatório, consulte [Tableau Desktop Uso da licença](https://help.tableau.com/current/server-linux/pt-br/adminview_desktop_license_usage.htm).
        - Espaço no driver
            
            Habilitar notificações (alertas) para o espaço em disco restante no Tableau Server.
            
            - Enviar e-mails quando o espaço de unidade não utilizado cai abaixo dos limites
                
                É possível configurar o Tableau Server para enviar notificações por e-mail quando a utilização do espaço em disco em qualquer nó ultrapassar um limite ou permanecer abaixo do limite. E você pode configurar a frequência com que as notificações de limite são enviadas.
                
                Há dois limites que você deve definir, limite de Limite de aviso e Limite crítico. Eles são expressos como percentil do espaço em disco restante. O limite crítico deve ser inferior ao limite de aviso.
                
                Você também especifica a opção Enviar alerta de limite a cada . Isso determina a frequência, em minutos, de envio de avisos notificações críticas. O valor padrão é 60 minutos.
            - Grave informações de uso de espaço em disco e violações de limite para uso em exibições administrativas personalizadas
                
                Ao configurar o Tableau Server para registrar o uso do espaço em disco, as informações sobre o espaço livre são salvas no repositório e é possível exibir o histórico de uso utilizando as Exibições administrativas.
4. Clique em Salvar alterações pendentes após ter inserido as informações de configuração.
5. Clique em Alterações pendentes na parte superior da página:
    
    ![Barra de ferramentas do Tableau Server Manager indicando que há alterações pendentes.](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-pending-changes-btn.png)
6. Clique em Aplicar alterações e reiniciar.

Os vários valores de notificação descritos acima podem ser definidos individualmente com o comando [tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration_tsm.htm#TSMSet). Como alternativa, é possível construir um arquivo json e transmitir todos os valores de configuração em uma operação. Os métodos estão descritos nesta seção.

### Definir valores de notificação individualmente

A tabela a seguir mostra os pares chave/valor que mapeiam para os eventos de notificação descritos anteriormente neste tópico. Use o comando [tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration_tsm.htm#TSMSet) com a sintaxe a seguir para definir um único par chave/valor:

`tsm configuration set -k <config.key> -v <config_value>`

Por exemplo, para habilitar notificações de falhas de trabalho, execute o comando a seguir:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Opção de notificação</th><th>Chave</th><th>Valor</th></tr><tr><td>Falhas de extração ou de execução de fluxo</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Habilitar exibições de assinatura para usuários</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Habilitar anexos de PDF para assinaturas</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Tamanho máximo do anexo (MB) para notificações de assinatura</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>valor inteiro, o padrão é <code>150</code></td></tr><tr><td>Alterações do status de servidor</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Relatórios de licença</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Limites de espaço restante: habilitar notificações por e-mail</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Limites de espaço restante: porcentagem de aviso</td><td><code>storage.monitoring.warning_percent</code></td><td>valor inteiro, por exemplo <code>20</code></td></tr><tr><td>Limites de espaço restante: porcentagem crítica</td><td><code>storage.monitoring.critical_percent</code></td><td>valor inteiro, por exemplo <code>15</code></td></tr><tr><td>Definir intervalo de e-mail</td><td><code>storage.monitoring.email_interval_min</code></td><td>valor inteiro, em minutos, por exemplo, <code>25</code></td></tr><tr><td>Registrar histórico de utilização</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

Após concluir a definição de valores, é necessário executar o comando a seguir:

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

### Definir todos os valores de notificação com um único arquivo json

Para criar todas as configurações de notificações com uma única configuração, passe um arquivo json:

Copie e edite o seguinte modelo para criar um arquivo para sua configuração.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

Após salvar o arquivo, passe-o com o comando a seguir:

`[tsm settings import](https://help.tableau.com/current/server-linux/pt-br/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

Para aplicar alterações, execute o seguinte comando:

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).