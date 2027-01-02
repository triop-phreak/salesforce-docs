---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 142a15be07fd86dc924594b3449196415fa48fecf7b4605b4721180625d16fd4
title: Solucionar problemas na instalação do Tableau Desktop ou do Tableau Prep Builder
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd1939bbb71812191d0d502c7c81c0dcbac6c5c36a960d2aebe82bcff3ddac8d
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas na instalação do Tableau Desktop ou do Tableau Prep Builder

Quando você instala o Tableau Desktop ou o Tableau Prep Builder, a instalação nem sempre pode ocorrer conforme planejado. Neste artigo, você pode encontrar informações sobre como solucionar problemas que possa encontrar e sugestões sobre como resolvê-los.

## Pesquisar a Base de dados de conhecimento de suporte

Para ajudar você a encontrar a resposta para suas perguntas rapidamente, você pode pesquisar na Base de dados de conhecimento do Tableau. A Base de dados de conhecimento contém técnicas de solução de problemas que você pode usar para corrigir problemas, descreve problemas conhecidos que foram resolvidos e fornece respostas para perguntas frequentes.

1. Para pesquisar artigos de solução de problemas, acesse a [Base de dados de conhecimento](https://www.tableau.com/pt-br/support/knowledgebase).
2. Digite uma descrição.
3. Na página Suporte, escolha Base de dados de conhecimento na guia Origem.

![Um formulário com campos para filtrar resultados por produto, versão, fonte e tópico.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/desktop_deploy_kb_choose.png)

## Reparar uma instalação (somente Windows)

Um reparo de uma instalação é o processo de instalação de uma nova compilação da mesma versão sobre a instalação existente. Reparar uma instalação mantém o software em estado de funcionamento substituindo os arquivos alterados e reinstalando os arquivos ausentes.

Para executar um reparo de uma instalação:

1. Vá para Painel de controle > Programas > Programas e recursos.
2. Selecione o programa Tableau na lista.
3. Clique com o botão direito do mouse em Desinstalar/Alterar.
4. Na janela Modificar configuração exibida, clique em Reparar e permita que o processo de reparo seja concluído.

## Criar um log de instalação

Se você estiver trabalhando com o Suporte do Tableau, eles poderão solicitar arquivos de registro da sua instalação. O Tableau Desktop ou o Tableau Prep Builder pode manter um registro do processo de instalação. O registro está ativado por padrão para o instalador do Tableau para Windows e Mac. Por padrão, os arquivos de registro são armazenados na pasta temporária do usuário (a localização especificada na variável de ambiente `%temp%`) do Windows e em `/private/var/log` no Mac. É uma boa ideia manter os arquivos de registro para o processo de instalação, a fim de ajudá-lo a solucionar problemas caso algo saia errado. Se houver erros, você pode revisar o arquivo de registro e procurar entradas que incluam `Error` ou `Fail` para ajudar a identificar o problema.

**Observação:** ao fazer login no`DEBUG` nível, as informações completas do ambiente são coletadas quando o Tableau é iniciado. Isso significa que, se você tiver informações confidenciais em uma variável de ambiente, elas poderão ser incluídas em um registro. Registrar no nível `INFO` padrão apenas reúne informações de ambiente seguro.

Caso queira alterar o local ou o nome dos arquivos de registro ou não tenha certeza se o registro está ativado, conclua as etapas a seguir. Ative o registro antes de iniciar a instalação.

1. Baixe o instalador (arquivo `.exe`).
2. Abra uma janela de comando como administrador.
3. Navegue até o diretório onde você baixou o arquivo do instalador.
4. Execute o seguinte comando:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Substitua `_installer_` pelo nome do arquivo do instalador do Tableau e substitua `_log_file_path_and_name_` pelo caminho e nome do arquivo em que deseja que o arquivo de registro de instalação seja salvo.
    
    Por exemplo:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Solucionar problemas de erros de Internet

O Tableau Desktop e o Tableau Prep Builder exigem determinadas configurações de firewall e proxy para carregar visualizações de mapa, carregar páginas da Web e processar solicitações de licença. Se você encontrar um dos erros a seguir, o administrador da rede da empresa precisa alterar as configurações de proxy e firewall da Web da rede.

- O processo de licenciamento solicita uma ativação offline.
- As visualizações de mapa aparecem em branco no Tableau Desktop.
- Há falha no carregamento das páginas da Web nos painéis.
- O mapa online não pôde ser carregado.

Para obter informações sobre como configurar o acesso à Internet no Tableau Desktop, consulte [Endereços, proxies e portas solicitados](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_proxy.htm)

## Resolver erros de memória

Se o Tableau ficar sem memória no computador, ele exibe um erro de falta de memória. Os fatores a seguir podem afetar a memória ao usar o Tableau Desktop ou o Tableau Prep Builder.

- A versão do Tableau Desktop.
    
    - Se você instalar o Tableau Desktop de 64 bits em um sistema operacional Windows de 64 bits, o Tableau poderá acessar até 8 TB de memória do sistema.
- O tamanho e o tipo de dados que você está analisando. Por exemplo, uma tabela de referência cruzada grande com muitas colunas e milhões de linhas de valores, ou uma exibição que mostra várias marcas pode acabar rapidamente com a memória.
- Outros aplicativos sendo executados no computador.
- O sistema operacional no computador.

### Possíveis resoluções

Para resolver problemas de falta de memória, considere atualizar o seu sistema operacional ou a versão do Tableau para um computador de 64 bits. Isso permite que o Tableau acesse uma quantidade maior de memória do sistema.

Você também pode revisar os dados nas suas pastas de trabalho e como são agregados quando são mostrados nas exibições. Em vez de exibir muitas linhas de valores, o que pode exigir muita rolagem para analisar os dados, leve em consideração a exibição de dados resumidos. O Tableau Desktop é mais efetivo e usa menos memória quando os dados na exibição apresentam a visão geral e permite que você e outras pessoas detalhem áreas específicas.

Para obter mais informações sobre como otimizar o desempenho da pasta de trabalho, consulte [Otimizar o desempenho da pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#performance_tips.htm) na Ajuda do Tableau.

## Solução de problemas de instalação do Tableau Desktop Free Edition

Se você instalar Tableau Desktop Free Edition em um computador que já tinha uma versão licenciada do Tableau Desktop instalada e usando o gerenciamento de licenças baseado em logon (LBLM), talvez não veja a opção “Usar o Tableau gratuitamente” após a instalação. Se esse for o caso, você poderá desativar o LBLM no computador e a opção deverá ser exibida.

## Solucionar problemas ao abrir ou salvar arquivos em um computador Dell (somente no Tableau Desktop)

Caso tenha instalado o Tableau Desktop em um computador Dell com uma versão mais antiga do aplicativo Dell Backup and Recovery (DBAR) instalada, é possível que o Tableau seja encerrado de maneira inesperada ao tentar abrir ou salvar uma pasta de trabalho ou ao tentar acessar uma fonte de dados. Isso acontece porque o software do Dell Backup and Recovery interfere nas operações de abrir e salvar da versão de 64 bits do Tableau Desktop. Para obter informações sobre como resolver esse problema, consulte o artigo [Erro "o Tableau parou de funcionar" Abrir ou salvar arquivos em um computador Dell](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell?lang=pt-br) na Base de dados de conhecimento do Tableau.

## Solucionar problemas de atualizações de manutenção (somente no Tableau Desktop)

O Tableau fornece atualizações de manutenção em intervalos regulares para todas as versões aceitas do Tableau Desktop. A tabela a seguir lista os motivos pelos quais as atualizações de manutenção podem não ser instaladas em uma versão específica do Tableau Desktop.

<table class="simple-table"><tbody><tr><th>Motivo</th><th>Descrição</th><th>Resolução</th></tr><tr><td>A sua manutenção do produto pode ter expirado.</td><td>Você pode optar por comprar os serviços de suporte e manutenção para ter acesso contínuo a atualizações do produto e ao suporte técnico, por exemplo, mas este serviço deve ser renovado.</td><td>Para obter informações sobre como renovar a manutenção do produto, consulte <a href="https://www.tableau.com/pt-br/support/product-renewal-faqs" target="_blank">Perguntas frequentes sobre renovação do produto</a> no site do Tableau.</td></tr><tr><td>A data de manutenção da chave do produto não é atualizada.</td><td>Se os serviços de manutenção forem atuais, talvez seja necessário atualizar a data de expiração de manutenção para a chave do produto.</td><td>Para atualizar a chave do produto com a data de expiração do período de manutenção atual, abra o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e selecione <span class="uicontrol">Ajuda</span> &gt; <span class="uicontrol">Gerenciar chaves de produto</span>.<p>Selecione a chave do produto e clique em <span class="uicontrol">Atualizar</span>. Feche e reinicie o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p>Se isso não resolver o problema ou se a data de Manutenção não estiver correta, entre em contado com o Suporte do Tableau.</p></td></tr><tr><td>Há um atraso entre a versão de manutenção e o aviso para atualização.</td><td>Pode haver um atraso de vários dias entre o lançamento de uma versão de manutenção e da versão disponível pelo processo de atualização do produto. Isso fornece aos usuários e administradores o tempo para avaliar e testar a versão no ambiente antes da instalação.</td><td>Se você não deseja aguardar o processo de atualizações de produto automáticas, é possível entrar no <a href="http://customer.tableau.com/" target="_blank">Portal do cliente</a> do Tableau e baixar a última versão de manutenção. Para obter informações sobre como baixar produtos, consulte <a href="https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Instalar com a interface do usuário</a> Neste guia.</td></tr><tr><td>As atualizações do produto estão desativadas.</td><td>Como usuário ou administrador, você pode desativar as atualizações automáticas do produto. Isso permite que você controle quando as atualizações do produto são distribuídas para outros computadores. Ao desativar esta opção, a opção de menu <span class="uicontrol">Habilitar atualizações de produto automáticas</span> será desabilitada. Isso também desativa a opção de menu <span class="uicontrol">Verificar atualizações de produto</span>.</td><td>Se você for um usuário, abra o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, vá para <span class="uicontrol">Ajuda</span> &gt; <span class="uicontrol">Configurações e desempenho</span> e remova a marca de seleção ao lado de <span class="uicontrol">Habilitar atualizações de produto automáticas</span>. Em seguida, reinicie o Tableau. Se o administrador desativou as atualizações de produto para sua instância do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, essa opção não está disponível.<p>Se você for um administrador, poderá ativar ou desativar as atualizações de produto para os usuários. Para obter detalhes, consulte <a href="https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_updates_admin.htm" class="xref">Controlar as atualizações de produtos para Tableau Desktop</a> neste guia.</p></td></tr><tr><td>O <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ainda está aberto no computador.</td><td>O <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> verifica as atualizações somente na inicialização.</td><td>Saia e reinicie o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Quando o <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> é reiniciado, ele verifica se há as atualizações de produto.</td></tr><tr><td>O <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> não consegue entrar em contato com o servidor de atualização de produto do Tableau.</td><td>O <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> deve acessar o arquivo TableauAutoUpdate.xml para verificar se há atualizações de produto.</td><td>Certifique-se de que o computador possa acessar o arquivo TableauAutoUpdate.xml e que o arquivo não contenha uma mensagem de erro em vez das informações de atualização do Tableau. Para obter detalhes, consulte <a href="https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_updates_admin.htm" class="xref">Controlar as atualizações de produtos para Tableau Desktop</a> neste guia.</td></tr></tbody></table>