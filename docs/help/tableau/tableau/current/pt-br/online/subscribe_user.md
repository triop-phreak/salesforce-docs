---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4a3192cbda0ec607dd1f2658ac06094921f3664d89971a9e414610945313ba1
title: Criar uma assinatura para uma exibição ou pasta de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/subscribe_user.md
canonical_url: https://help.tableau.com/current/online/pt-br/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 569ae066912f021ef06a0968ffe22d01b731644b3d0a0029200124069a9d2b9d
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar uma assinatura para uma exibição ou pasta de trabalho

As assinaturas enviam um instantâneo de imagem ou PDF de uma exibição ou pasta de trabalho por e-mail em intervalos regulares, sem precisar fazer logon no Tableau Cloud.

**Observação**: se o Tableau Catalog estiver ativado para um site, os administradores podem determinar se os e-mails de assinatura incluem avisos de qualidade de dados upstream relevantes. O Tableau Catalog está disponível como parte do Data Management. Para obter mais informações, consulte [Sobre o Tableau Catalog](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).

## Endereços do SMPT do Tableau Cloud

Para garantir que os e-mails de assinatura sejam entregues com sucesso, o software e as políticas de segurança da sua empresa devem permitir e-mails do domínio `@cloudmail.tableau.com` e os endereços IP 54.240.86.205, 54.240.86.204, 54.240.119.142 e 54.240.119.141. As assinaturas que não podem ser entregues podem resultar no bloqueio temporário do destinatário.

Se o seu site do Tableau usa um servidor SMTP personalizado, peça ao administrador do site para confirmar que sua empresa permite e-mails dos valores de e-mail e domínio especificados nas configurações do site, além dos endereços IP 155.226.128.24/32, 155.226.128.25/32 e 155.226.128.26/32.

## Configurar uma assinatura para você mesmo ou para outras pessoas

Ao abrir uma exibição no Tableau Cloud, se visualizar um ícone de inscrição (![Ícone Inscrição.](/tableau/current/pt-br/online/pt-br/Img/subscribe_icon.png)) na barra de ferramentas, você poderá se inscrever nessa exibição ou na pasta de trabalho inteira. Você pode assinar outros usuários com permissão para exibir o conteúdo, se for proprietário de uma pasta de trabalho, se for um líder de projeto com uma função de site apropriada ou se for um administrador.

**Observação:** os e-mails de assinaturas iniciadas por atualização de dados não são compatíveis com visualizações ou pastas de trabalho que dependem de fontes de dados que usam o Bridge para manter os dados atualizados.

1. De uma seção de Explorar do seu site, selecione Todas as pastas de trabalho ou Todas as exibições, ou abra o projeto que contém a exibição a qual deseja assinar.
    
    ![Menu do tipo conteúdo](/tableau/current/pt-br/online/pt-br/Img/subscribe_content_1a.png)
2. Abra a exibição diretamente ou após abrir a pasta de trabalho onde ela está incluída. Os filtros aplicados à exibição não serão refletidos na assinatura. Para inscrever usuários em uma exibição filtrada, salve uma exibição personalizada com esses filtros e, em seguida, inscreva usuários nessa exibição. Para obter informações sobre como criar visualizações personalizadas, consulte [Usar exibições personalizadas](https://help.tableau.com/current/online/pt-br/customview.htm).
3. Na barra de ferramentas da exibição, selecione o botão Observar > Assinaturas.
    
    ![Caminho de assinatura na barra de ferramentas do Tableau Cloud.](/tableau/current/pt-br/online/pt-br/Img/subscribe_toolbar.png)
4. Adicione usuários ou grupos do Tableau que deseja receber a assinatura. Para receber uma assinatura, os usuários devem ter as permissões **Exibir** e **Baixar imagem/PDF** .
    
    Se você for o proprietário da pasta de trabalho, clique em Inscrever-me.
    
    Observações: 
    
    - Ao assinar um grupo, cada usuário é adicionado individualmente no momento em que a assinatura é criada. Se mais usuários forem adicionados ao grupo posteriormente, você deverá inscrever novamente o grupo para que os novos usuários recebam a assinatura. Da mesma forma, os usuários removidos posteriormente do grupo não terão suas assinaturas removidas automaticamente, a menos que suas permissões para a exibição assinada sejam removidas.
    - Você não pode assinar um conjunto de grupo.
5. Escolha se os e-mails de assinatura incluirão a exibição atual ou toda a pasta de trabalho. Se a exibição contiver dados somente quando existirem informações de alta prioridade, selecione Não enviar se a exibição estiver vazia.
6. Escolha o formato do seu instantâneo: como uma imagem PNG, um anexo PDF ou ambos. Observe que as métricas Pulse estão incluídas em instantâneos no formato PNG, mas não em PDFs.
    
    - Se for em PDF, escolha o tamanho do papel e a orientação que você gostaria de receber.
        
        ![Um menu no formato PDF com listas suspensas para tamanho e orientação do papel.](/tableau/current/pt-br/online/pt-br/Img/subscription_paper.png)
7. Para explicar os e-mails de assinatura, personalize a linha de assunto e adicione uma mensagem.
    
    **Observação:** para atualizar a mensagem de assinatura, você deve cancelar a assinatura existente e criar uma nova assinatura com uma mensagem diferente. Para obter mais informações, consulte [Atualizar ou cancelar uma assinatura](#Unsubscribe).
8. Quando a pasta de trabalho usa uma extração de dados em uma conexão publicada, você pode escolher uma frequência:
    
    - Quando os dados se atualizam: envia somente quando os dados na exibição ou na pasta de trabalho são atualizados por agendas de atualização.
    - Na agenda selecionada: escolha uma agenda para a assinatura.
9. Se a frequência não estiver definida como Quando os dados forem atualizados, clique na seta suspensa à esquerda das configurações atuais para escolher uma programação:
    
    ![A agenda é cinco dias por semana, às 8:00.](/tableau/current/pt-br/online/pt-br/Img/subscribe_options_online_sched.png)
    
    Depois, especifique uma agenda personalizada que envia e-mails de inscrição sempre que você desejar. (O tempo de entrega exato pode variar se a carga do servidor for alta).
    
    ![Um agendador configurado para repetir a cada hora, de segunda a sexta, das 9h às 17h.](/tableau/current/pt-br/online/pt-br/Img/self_subscribe_topic.png)
    
    Para alterar o fuso horário, clique no link Fuso horário para acessar a página de configurações da sua conta.
10. Clique em Assinar.

Ao receber um e-mail de assinatura, você pode selecionar a imagem (ou o link no corpo da mensagem para assinaturas em PDF) a ser levada para a exibição ou pasta de trabalho no Tableau Cloud

## Atualizar ou cancelar uma assinatura

É possível cancelar uma assinatura existente ou fazer alterações no formato, agendamento, assunto ou modo de exibição vazia de uma assinatura.

1. Acesse as configurações da sua conta no Tableau Cloud, executando um dos seguintes procedimentos:
    
    - Clique em Gerenciar minhas inscrições na parte inferior de um e-mail de inscrição.
        
        ![Link para gerenciar sua assinatura.](/tableau/current/pt-br/online/pt-br/Img/subscribe_remove.png)
    - Efetue logon no Tableau Cloud. Na parte superior da página, selecione seu ícone de usuário e, em seguida, Meu conteúdo.
        
        ![Menu de assinatura com opções para Meu conteúdo.](/tableau/current/pt-br/online/pt-br/Img/subscribe_remove2.png)
2. Clique em Assinaturas.
3. Marque a caixa de seleção ao lado da exibição cuja assinatura você deseja cancelar, clique em Ações e depois clique em Cancelar assinatura ou selecione a opção de assinatura que gostaria alterar.

## Retomar ou excluir assinaturas suspensas

Às vezes, as assinaturas falham por causa de um problema com a pasta de trabalho ou um problema em carregar a exibição. Se uma assinatura falhar mais de cinco vezes, você receberá uma notificação por e-mail informando que a assinatura foi suspensa. Há algumas maneiras de retomar uma assinatura suspensa se você for o proprietário ou o administrador:

- Na área Meu conteúdo das páginas na Web do Tableau, aparece um ícone na coluna Última atualização para indicar que a assinatura está suspensa. Selecione ... > Retomar assinatura para retomar.
- Na guia Assinaturas da pasta de trabalho afetada, aparece um ícone na coluna de última atualização para indicar que a assinatura está suspensa. Selecione ... > Retomar assinatura para retomar.

Você receberá um e-mail de notificação quando a assinatura estiver funcionando novamente.

## Consulte também

[Alterar as configurações da assinatura](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm#change-subscription-settings) na Ajuda do Tableau Desktop e da Criação na Web.

Consulte [Administração no nível de projeto](https://help.tableau.com/current/online/pt-br/projects.htm#project-admin "O link abre o artigo em uma nova guia do navegador.") na Ajuda do Tableau Cloud para saber quais funções de site permitem os recursos completos do Líder de projeto.