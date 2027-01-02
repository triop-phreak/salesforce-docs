---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 595fc1beeec0ac4edb27baa4f03fa9423d774e6f4122fc2cc576abff365d0124
title: "Início rápido: atualizar extrações em cronograma"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server/pt-br/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8f094dbffdfe900b5f3430ac4c9f702a5479182a4f01b52e6a28da20c6122b4
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Pular para o conteúdo principal](#main-content)

# Início rápido: atualizar extrações em cronograma

Em pastas de trabalho publicadas que se conectam a extrações de dados, você pode configurar o servidor para atualizar as extrações em uma agenda recorrente, para que todas as pastas de trabalho conectadas a essas extrações sempre mostrem os dados mais atualizados.

Para agendar atualizações, é necessário ter permissões de administrador ou proprietário dos dados.

**Observação:** este tópico aplica-se a extrações publicadas no Tableau Server. No Tableau Cloud, a forma de atualização de extrações depende dos dados subjacentes aos quais elas se conectam. Para obter mais informações, consulte [Manter dados atualizados](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm).

## 1 Programar um agendamento no servidor

Entre no servidor, vá até a página Agendas e clique em **Nova agenda**.

![Liste todas as atualizações de extração agendadas.](/tableau/current/pt-br/server/pt-br/Img/refresh_extracts1.png)

O Tableau fornece algumas agendas de atualização. Crie as agendas adicionais que precisa.

## 2 Habilitar atualizações de extração agendadas e falhas por e-mail

Como um administrador de servidor ou site, é possível habilitar agendas, bem como uma notificação por e-mail quando houver falha nas atualizações de extração.

Selecione Configurações e, em seguida, vá para a página Geral.

- Em Notificação por e-mail, selecione Enviar e-mail para os proprietários da fonte de dados e da pasta de trabalho quando houver falhas nas atualizações agendadas.
- Em Credenciais inseridas, selecione as duas caixas de seleção para permitir que os publicadores insiram as credenciais e agendem as atualizações de extração.
    
    ![Configurações gerais com caixas de seleção para notificações por e-mail e credenciais inseridas.](/tableau/current/pt-br/server/pt-br/Img/refresh_extracts2.png)

## 3 Publicar uma pasta de trabalho com uma extração

No Tableau Desktop, selecione **Servidor** > **Publicar pasta de trabalho**. Se não estiver conectado, entre no servidor. Na caixa de diálogo **Publicar pasta de trabalho no Tableau Server**, clique em **Agendamentos e autenticação**. Em **Agendamento de extração**, selecione o agendamento na lista.

![Um formulário para publicar uma pasta de trabalho no Tableau Server com opções para definir um cronograma de atualização.](/tableau/current/pt-br/server/pt-br/Img/refresh_extracts3.png)

Se os dados originais exigirem autenticação, também será necessário selecionar como deseja que as pessoas os acessem.

## 4 Monitorar desempenho da atualização

Monitore tarefas agendadas visualizando **Tarefas em segundo plano para extrações** na página **Status**.

![Uma lista de itens de status do servidor, incluindo tarefas em segundo plano para extrações.](/tableau/current/pt-br/server/pt-br/Img/refresh_extracts4.png)