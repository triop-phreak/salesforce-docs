---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d46964092b9d730f2266406d6a70d8ec501199203d7e76ece243760981dc42e
title: "Etapa 8: Compartilhar suas descobertas com outras pessoas"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/get-started-tutorial/get-started-tutorial-share.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be2c99024eb7be2fb5b76743b6680b5b3807380c75743a311b5c591701bd359e
description: "Tutorial step 8: share your findings using Tableau Public, Cloud, or Server."
---
[Pular para o conteúdo principal](#main-content)

# Etapa 8: compartilhar suas descobertas

Você trabalhou bastante, e fez um excelente trabalho, para descobrir que Burlington, na Carolina do Norte, precisa de atenção. Vamos compartilhar essas informações com seus companheiros de equipe.

**Antes de continuar**, selecione uma opção abaixo:

- Se você ou sua empresa não usam o Tableau Cloud ou Server, ou se quiser conhecer uma opção gratuita e alternativa de compartilhamento, acesse [Usar o Tableau Public](#Use_Tableau_Public).
    
    **Observação:** se você usar o Tableau Desktop Free Edition e sua empresa não permitir a publicação de conteúdo no Tableau Public, ative o Tableau Desktop com uma licença paga antes de compartilhar ou publicar seu trabalho.
- Se você ou sua empresa usa o Tableau Cloud ou Tableau Server e sabe que permissões estão atribuídas a você, acesse [Usar o Tableau Cloud ou Tableau Server](#Use_Tableau_Server).

## Usar o Tableau Public

Sua história foi um sucesso. Você vai publicá-la no Tableau Public para que sua equipe possa vê-la online.

**Observação:** quando você publica no Tableau Public, como o nome sugere, essas exibições são acessíveis ao público. Isso significa que você compartilha suas exibições assim como seus dados subjacentes com qualquer pessoa que tem acesso à Internet. Para compartilhar informações confidenciais, considere o [Tableau Server](http://www.tableau.com/pt-br/products/server) ou o [Tableau Cloud](http://www.tableau.com/pt-br/products/cloud-bi).

1. Selecione **Servidor** > **Tableau Public** > **Salvar para o Tableau Public**.
2. Insira suas credenciais do Tableau Public na caixa de diálogo.
    
    ![A tela de login do Tableau Public](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Share7.png)
    
    Se você não tiver um perfil público do Tableau, clique em **Criar um agora gratuitamente** e siga as instruções.
3. Se você vir esta caixa de diálogo, abra a página Fonte de dados. No canto superior direito, altere o tipo de **conexão** de **Em tempo real** para **Extração**.
    
    ![Uma caixa de diálogo de extração de dados necessária que diz “Ocorreu um erro ao tentar salvar a pasta de trabalho”](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Share10.png)
    
    Saiba mais: Por que você precisou criar uma extração? E, afinal, o que é uma extração?
    
    O Tableau Public não oferece suporte a conexões de dados em tempo real e é por isso que você precisa criar uma extração de dados antes de publicar.
    
    As extrações de dados são subconjuntos salvos de uma fonte de dados que você pode usar para compartilhar um instantâneo dos dados na pasta de trabalho, aprimorar o desempenho ou aproveitar a funcionalidade do Tableau que não está disponível nos dados subjacentes.
    
    **Mais sobre o trabalho com extrações** na Biblioteca de aprendizado (no menu superior).
4. Pela segunda (e última) vez, selecione **Servidor** > **Tableau Public** > **Salvar para o Tableau Public**.
5. Quando o navegador abrir, analise a história inserida. Ela terá esta aparência:
    
    ![Uma visualização de itens de baixo desempenho no Sul que são carregados no Tableau Public](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Share8.png)
6. Clique em **Editar detalhes** para atualizar o título da visualização, adicione uma descrição e mais.
7. Clique em **Salvar**.
    
    Sua história agora está na Web.
8. Para compartilhar com colegas, clique em **Compartilhar** na parte inferior da visualização.  
    ![A caixa de diálogo Compartilhar no Tableau Public](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Share9.png)
9. Como quer compartilhar sua história?
    1. Inseri-la em seu site: copie o código do campo **Inserir código** e cole-o no HTML de sua página da Web.
    2. Enviar um link: copie o **Link** e envie-o para seus colegas.
    3. Enviar um e-mail usando seu cliente de e-mail padrão por clique no ícone do e-mail.
    4. Compartilhar no Twitter ou no Facebook por clique no ícone apropriado.

Depois de concluir essas etapas, [clique aqui](#Congrats,_you_did_it!) para seguir para a seção final do tutorial.

## Usar o Tableau Cloud ou Tableau Server

Sua história foi um sucesso. Você vai publicá-la no Tableau Server para que sua equipe possa vê-la online.

### Publicar no Tableau Cloud ou Tableau Server

1. Selecione **Servidor** > **Publicar pasta de trabalho** ou clique em Compartilhar ![O ícone de Compartilhar](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/Share_Icon.png) na barra de ferramentas.
2. Clique em **Tableau Cloud** em **Conexão rápida** para se conectar ao Tableau Cloud ou insira o nome do Tableau Server (ou endereço IP) ao qual deseja se conectar na caixa de diálogo e clique em Conectar.
    
    ![A caixa de diálogo Compartilhar via Tableau Server ou Tableau Cloud](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_share1.png)
3. No campo Nome, insira **Melhorar os lucros no Sul**.
4. Se desejar, insira uma descrição para referência, por exemplo, “Sugestões para melhorar os lucros no Sul”
5. Em **Planilhas**, clique em **Editar** e, em seguida, limpe todas as planilhas, exceto **Melhorar os lucros no Sul**.
    
    Saiba mais: Compartilhar mais do que apenas sua história.
    
    Se desejar, é possível compartilhar todas as planilhas em sua pasta de trabalho com colegas no Tableau Server. No entanto, você poderá querer considerar quais planilhas desejará disponibilizar e para quais colegas.
    
    **Observação:** dependendo de seu administrador, as permissões podem variar.
    
    **Mais informações sobre as permissões do Tableau Server** na Biblioteca de aprendizado (no menu superior).
6. Clique em **Publicar**.
    
    O Tableau Server é aberto no navegador da Internet. Insira suas credenciais se solicitado.
    
    A caixa de diálogo Publicação concluída permite que você saiba que a sua história está pronta para exibição.
    
    ![A caixa de diálogo Publicação concluída](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_share3.png)

Ótimo trabalho! Você publicou sua história com êxito usando o Tableau Server.

### Enviar um link para seu trabalho

Vamos compartilhar seu trabalho com seus colegas de equipe para que eles possam interagir com sua história online.

1. No Tableau Server, navegue até a história Melhorar os lucros no Sul que você publicou. Você verá uma tela assim:
    
    ![A história de Melhorar os lucros no Sul que está carregada no Tableau Server](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Share5.png)
    
    _Caso tenha publicado planilhas adicionais de sua pasta de trabalho, elas serão listadas juntamente a Melhorar os lucros no Sul._
2. Clique em **Melhorar os lucros no Sul**.
3. No menu, selecione **Compartilhar**.
    
    ![A caixa de diálogo Compartilhar](/tableau/current/pt-br/guides/get-started-tutorial/pt-br/Img/gs_Share4.png)
4. Como quer compartilhar sua história?
    1. Inseri-la em seu site ao copiar o código do campo **Inserir código** e colá-lo no HTML de sua página da Web.
    2. Enviar um link ao copiar **Link** e enviá-lo para seus colegas.
    3. Enviar um e-mail ao usar seu cliente de e-mail padrão: clique no ícone do e-mail.

## Parabéns, você conseguiu!

Você usou o Tableau Desktop para criar uma exibição dos dados de seu produto, mapear as vendas e a lucratividade do produto por região, criar um painel com suas descobertas, contar uma história para apresentar e compartilhar suas descobertas na Web para que os membros da equipe remota possam observar.

**Você é um astro dos dados.**

Muito bem! Você começou a praticar o método de "Descoberta de dados" do Tableau com êxito:

- Fazer uma pergunta

- Reunir dados

- Estruturar os dados

- Explorar os dados

- Compartilhar informações

Esse é o fluxo de trabalho básico que você seguirá ao trabalhar no Tableau, ainda que possa acabar fazendo muito mais revisões em cada estágio do que fez aqui. Por exemplo, poderão ser necessárias algumas revisões pra refinar sua pergunta inicial de algo geral (o que está havendo com as vendas?) para algo específico (que cidade no Sul é responsável pelo lucro negativo?).

E suas revisões poderão levar você em direções inesperadas. Isso é ótimo e é o que esperamos que aconteça— esperamos que você descubra oportunidades que nem sabia existir quando começou a analisar os dados.

Caso esteja pronto para começar a trabalhar com seus dados, então vá em frente e explore seus dados no Tableau! Mas, se precisar de mais informações primeiro, visite a Biblioteca de aprendizado.

Seguir para a [Biblioteca de aprendizado](https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm).