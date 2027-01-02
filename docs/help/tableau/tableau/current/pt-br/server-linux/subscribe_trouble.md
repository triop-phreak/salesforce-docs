---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1352d750c8bff8ed6226cdbc3c07de23118ece920b5eb398eab42570ee979a2d
title: Solucionar problemas de assinaturas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 068d187961771c7a23539aa262ce6e4cdbc02a37a30ef961d17d135b50f9595a
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de assinaturas

## "O instantâneo da exibição neste e-mail não pôde ser renderizado adequadamente."

Se você receber uma assinatura com essa mensagem de erro, poderá ser por vários motivos:

- **Credenciais ausentes**: Algumas exibições estão publicadas com credenciais inseridas.Você pode receber o erro acima se as credeciais inseridas estiverem desatualizadas ou se a exibição tiver sido republicada sem as credenciais inseridas.
- **Banco de dados temporariamente inativo**: Se a exibição tiver uma conexão de banco de dados ativa, e o banco de dados estava temporariamente inativo quando a assinatura era gerada, você poderá receber o erro acima.
- **Limite de tempo do processo em segundo plano**: por padrão, o processo em segundo plano que lida com assinaturas tem um valor de tempo total de 30 minutos por exibição para a renderização de uma exibição.Se a renderização da visualização ultrapassar esse limite de tempo, a próxima exibição na pasta de trabalho resultará em um trabalho com falha devido ao tempo limite.Na maioria dos casos, o padrão é tempo suficiente.Entretanto, se o processo em segundo plano estiver manipulando um painel extremamente grande e complexo, esse tempo talvez não seja suficiente.Você poderá verificar a exibição do administrador [Tarefas em segundo plano para não extrações](https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd_nonextract.htm) para ver se é esse o caso.Para aumentar o tempo limite, use o comando `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#subscriptions_timeout)`.

## Não é possível ver imagens no e-mail

Para exibir as imagens do conteúdo em um e-mail de assinatura, os usuários inscritos nas exibições devem ter as permissões para Exibir e para Baixar imagem/PDF.Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#permissioncapabilities).

## Não é possível ver extensões ou objetos do Pulse

No Tableau Cloud 2026.1 e posterior, é possível baixar ou assinar exibições que incluem extensões ou objetos de painel do Pulse.Essa funcionalidade foi expandida no Tableau 2026.3 para incluir miniaturas de pastas de trabalho recém-publicadas, e-mails de alerta de dados e exportações de imagens orientadas pela REST API.

A partir do Tableau Server 2026.3.1, esta funcionalidade de exportação expandida está disponível para implantações do Tableau Server a fim de permitir a geração de saída estática para exibições que contêm zonas de extensão.Esta atualização permite a geração de saída estática que reflete com precisão extensões, zonas da Web, aplicativos de dados e objetos de imagem.Semelhante ao Tableau Cloud, aceita downloads de usuários, assinaturas, miniaturas, alertas acionados por dados e saídas da REST API.

Sob determinadas condições, saídas recém-geradas ainda podem renderizar esses objetos baseados na Web em branco se os requisitos de compatibilidade não forem atendidos.

Se seus objetos da Web estiverem em branco, verifique estes requisitos de compatibilidade:

**Tipos de extensão:**

- **Tableau Cloud:** apenas extensões confiáveis do Tableau (disponíveis no Tableau Exchange) e objetos de painel do Pulse são compatíveis.Se o painel usar uma extensão habilitada por rede, o objeto aparecerá em branco na imagem da assinatura.
- **Tableau Server:** os objetos de painel do Pulse não são compatíveis e aparecem em branco.Extensões habilitadas por rede, extensões auto-hospedadas ou hospedadas por parceiros, objetos de página da Web e objetos de imagem da Web são compatíveis se o Tableau Server puder alcançá-los.Um objeto aparece em branco se as políticas de rede ou configurações de firewall bloquearem o acesso ao seu conteúdo.Entre em contato com o administrador do servidor para confirmar o acesso.

**Disponibilidade do serviço (Tableau Server):** as extensões e o conteúdo da Web em assinaturas são renderizados pelo Web Content Snapshot Service.Se um administrador tiver desabilitado o serviço, esses objetos aparecerão em branco, porque a assinatura retorna à exportação de imagem herdada.Entre em contato com o administrador do servidor para confirmar se o serviço está habilitado.

**Exibições ou extensões de longa duração:** quando exibições complexas do Tableau ou conteúdo renderizado pela Web demoram mais para carregar, o Web Content Snapshot Service pode capturar a imagem antes da conclusão da renderização.Isso pode levar a imagens de instantâneo que exibem um ícone de carregamento ou zonas incompletas.Para evitar esse problema, otimize a exibição usando práticas padrão para solucionar problemas de desempenho de modo a reduzir o tempo de carregamento.

**Estado da exibição:** as assinaturas são renderizadas com base na versão publicada da exibição ou em uma exibição personalizada salva.As alterações ou seleções não salvas não aparecem no e-mail de assinatura.

**Formato de arquivo de exportação:** os objetos de extensão e Pulse são renderizados apenas quando as assinaturas são entregues em formatos de imagem e, no momento, não são compatíveis com anexos PDF.Além disso, o PNG é atualmente o único formato compatível para exportações da REST API que contêm zonas de extensão; os desenvolvedores devem evitar especificar o formato SVG para essas exportações.

**Salvamento da pasta de trabalho:** certifique-se de que a pasta de trabalho seja salva após adicionar uma extensão de visualização na criação na Web para que o mecanismo de assinatura possa acessar o novo conteúdo.Da mesma forma, se pastas de trabalho publicadas mais antigas exibirem miniaturas em branco, republicá-las manualmente atualizará suas miniaturas no Tableau Cloud e no Tableau Server.

## Não é possível assinar

Se você puder ver uma exibição ou pasta de trabalho no Tableau Server e ela tiver um ícone de assinatura (![Ícone Inscrição.](/tableau/current/pt-br/server-linux/pt-br/Img/subscribe_icon.png)) no canto superior direito, você poderá assiná-la.

Para assinar uma exibição, o Tableau Server precisa estar configurado corretamente (descrito em [Gerenciar assinaturas](https://help.tableau.com/current/server/pt-br/subscribe.htm)) e a exibição que você está assinando deve ter credenciais inseridas para sua fonte de dados ou não usar credenciais.Exemplos do último item são uma pasta de trabalho que se conecta a uma extração que não está sendo atualizada, ou uma pasta de trabalho cujos dados estão em um arquivo fornecido com a pasta de trabalho no momento da publicação.As credenciais inseridas são uma etapa realizada no Tableau Desktop (consulte a [Ajuda do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm) para obter detalhes).

## Sem ícone de assinatura

É possível ver uma exibição, mas não é possível assiná-la.Isso pode acontecer pordiversos motivos:

- **Nenhuma assinatura foi agendada**: se não existem assinaturas agendadas ou todas as agendas de assinaturas estão desabilitadas, o ícone de assinaturas não aparece.Para definir um agendamento para as assinaturas, consulte [Criar ou modificar uma agenda](https://help.tableau.com/current/server/pt-br/schedule_manage_create.htm).
- **A exibição usa uma conexão com um banco de dados em tempo real**: exibições com conexões com bancos de dados em tempo real, onde há uma solicitação pelas credenciais do banco de dados ao clicar pela primeira vez na exibição, não estão disponíveis para assinatura.Uma assinatura inclui uma exibição (ou pasta de trabalho), dados ou uma agenda.Para fornecer os dados exigidos pela exibição, o Tableau Server precisa das credenciais do banco de dados inseridas ou de dados que não exijam credenciais.Em relação às conexões de bancos de dados ativas, o Tableau Server não tem as credenciais, somente os usuários individuais têm. É por isso que você só pode assinar exibições que não exigem credenciais ou as têm inseridas.

- **O Tableau Server está configurado para autenticação confiável**: também é possível ver uma exibição, mas não ser capaz de assiná-la (nenhum ícone de assinatura) se o Tableau Server estiver configurado para a autenticação confiável.Consulte [Garantir acesso às inscrições](https://help.tableau.com/current/server/pt-br/subscribe_alert_access.htm) para obter mais informações.

- **Uma conexão de banco de dados em tempo real usa a autenticação OAuth**: um usuário talvez não consiga se inscrever na exibição se a credencial OAuth não estiver inserida com a fonte de dados em tempo real ou salva com a keychain de usuário ou se o token de atualização do OAuth tiver expirado.

## Recepção inválida ou "quebrada"

Se você configurou assinaturas nas instâncias de teste ou desenvolvimento do Tableau Server além de sua instância de produção, desabilite as assinaturas nas instâncias que não são de produção.Manter as assinaturas habilitadas em todas as instâncias pode resultar em seus usuários recebendo assinaturas que parecem ser válidas, mas não funcionam, ou recebendo assinaturas mesmo que eles as tenham cancelado na exibição ou pasta de trabalho.

## Anexos ausentes

Você pode adicionar um anexo PDF à sua assinatura se o administrador tiver habilitado.Se o anexo PDF estiver ausente da assinatura, pode ser porque o tamanho do PDF excede o limite de tamanho do servidor de e-mail ou o limite máximo de tamanho definido pelos administradores do servidor.No Tableau Server, o limite máximo de tamanho para anexos PDF de assinaturas pode ser ajustado na opção de configuração do tsm `subscriptions.max_attachment_size_megabytes`.Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm) e [Configurar um site para assinaturas](https://help.tableau.com/current/server-linux/pt-br/subscribe.htm).

A partir do Tableau 2024.1, você pode enviar e-mails com seu próprio servidor de envio, o que permite enviar anexos com tamanho máximo de e-mail de 10 MB.

Para ativar esse recurso, navegue até as configurações do site, encontre a seção Personalizar notificações por e-mail e marque a caixa ao lado de Usar seu servidor SMTP.

Observação: se você usar seu próprio servidor de envio, o Tableau tentará enviar um e-mail de assinatura com um subconjunto do anexo que esteja abaixo do limite de 10 MB, mas isso não é garantido.Se o Tableau não conseguir enviar o anexo, você verá uma mensagem informando que o anexo é muito grande para ser enviado.

## Assinaturas suspensas

Por padrão, uma assinatura é suspensa depois de 5 falhas consecutivas.Para alterar o número limite de falhas de assinatura que podem ocorrer antes de serem suspensas, use a opção do tsm configuration set, `backgrounder.subscription_failure_threshold_for_run_prevention`.Isso define o limite do número de falhas de assinatura consecutivas necessárias antes de suspender a assinatura.Esta é uma configuração em todo o servidor.

Somente administradores de servidor podem configurar o número limite de falhas na assinatura antes que uma assinatura seja suspensa.Para obter mais informações sobre como definir esse limite, consulte [Configurar um servidor para assinaturas](https://help.tableau.com/current/server/pt-br/subscribe.htm#suspended-subscriptions).

Por padrão, os administradores não recebem um e-mail quando uma assinatura é suspensa, mas podem optar por e-mails de suspensão por site por meio de **Configurações da minha conta**.

### Retomar assinaturas suspensas

Administradores e proprietários de assinaturas podem retomar as assinaturas de diversas formas:

- na guia Minha assinatura, nas Configurações de conteúdo
- na guia Assinaturas por pasta de trabalho
- na guia Assinaturas, em Tarefas (somente administradores de servidor)

Quando uma assinatura é retomada, a contagem de falha de alerta retorna a zero.A próxima avaliação da assinatura ocorrerá no próximo horário de avaliação agendado.

### Não é possível definir a frequência de assinatura para "Quando os dados se atualizam"

Você poderá definir assinaturas para serem executadas quando uma extração for atualizada, se a pasta de trabalho usar uma conexão a uma extração pública.Ao criar ou modificar uma assinatura, você pode não ver uma opção Frequênciase a pasta de trabalho usar:

- Mais de uma atualização de extração
- Uma conexão de dados em tempo real

## As assinaturas não chegam ("Erro no envio do e-mail.Não é possível enviar o comando para o host SMTP.")

O erro acima pode aparecer no Visualizador de Eventos do Windows se as assinaturas não estiverem chegando e o servidor SMTP estiver usando sessões criptografadas (TLS).Para enviar assinaturas para um servidor SMTP configurado com TLS, você deve configurar SMTP seguro no Tableau Server.Consulte [Configurar o SMTP](https://help.tableau.com/current/server-linux/pt-br/config_smtp.htm#conf).(Se você receber esse erro, observe que Tableau Server ainda indicará que as assinaturas estão sendo enviadas na exibição de administrador [Tarefas em segundo plano para não extrações](https://help.tableau.com/current/server/pt-br/adminview_backgrnd_nonextract.htm).)

## Avisos de qualidade de dados ou rótulos de confidencialidade ausentes

Os avisos de qualidade de dados e os rótulos de sensibilidade são incluídos nos e-mails de assinatura quando:

- O Tableau Server ou Tableau Cloud é licenciado com Data Management.Para obter mais informações, consulte [Sobre Data Management](https://help.tableau.com/current/server-linux/pt-br/dm_overview.htm).
- O Tableau Catalog é habilitado.Para obter mais informações, consulte [Ativar o Tableau Catalog](https://help.tableau.com/current/server-linux/pt-br/dm_catalog_enable.htm).
- Nas configurações do site, a caixa de seleção em Rótulos de dados de alta visibilidade em assinaturas de exibição e de pasta de trabalho é selecionada.(Em versões anteriores, a caixa de seleção está abaixo de Avisos de qualidade de dados em assinaturas.)