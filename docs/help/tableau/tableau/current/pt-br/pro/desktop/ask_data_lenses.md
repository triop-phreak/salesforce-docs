---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dddaaf3a9d9203cef63d0fc6e86f89a079e0a112616f9f4c24ba3c3ba77fea51
title: Criar ampliações que concentram Pergunte aos dados a públicos específicos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/ask_data_lenses.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/ask_data_lenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7484a254da35915ffdefb86affb261430ed894378a5f079d6c4436f7e0212841
description: Mudanças importantes chegando para Pergunte aos dados e Métricas
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Criar ampliações que concentram Pergunte aos dados a públicos específicos

**Mudanças importantes chegando para Pergunte aos dados e Métricas**

Os recursos Pergunte aos dados e Métricas do Tableau serão descontinuados no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2. Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau AI e o Tableau Pulse estão reinventando a experiência com dados.](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-gpt)

A maioria das pessoas não precisa de informações de uma fonte de dados inteira; em vez disso, deseja visualizações de dados relevantes para a função de trabalho, como vendas, marketing ou suporte. Para otimizar Pergunte aos dados para públicos diferentes como esses, os autores do Tableau criam _ampliações_ separadas de Pergunte aos dados, que consultam um subconjunto selecionado de campos. Para os campos selecionados, os autores podem especificar sinônimos para nomes e valores de campo, refletindo os termos que o público-alvo usa na linguagem comum (por exemplo, "SF" para "São Francisco"). Os autores da ampliação personalizam as visualizações recomendadas que aparecem abaixo da caixa de consulta Pergunte aos dados, que fornecem respostas aos usuários com um único clique.

**Observação:** a ampliação de Pergunte aos dados pode ser criada apenas para fontes de dados publicadas separadamente em um site do Tableau. As ampliações não podem ser criadas para fontes de dados inseridas em pastas de trabalho ou com uma conexão virtual.

## Criar ou configurar uma página de ampliação no site do Tableau

Em seu site do Tableau, cada ampliação tem uma página separada onde os usuários podem consultar Pergunte aos dados e os autores podem configurar campos de ampliação, sinônimos e perguntas sugeridas.

![Uma ampliação de Pergunte aos dados](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_lens_page.png)

Uma página de ampliação no site do Tableau

1. Para criar uma página de ampliação em seu site do Tableau, vá para uma página de fonte de dados e escolha Novo > Amplições de Perguntar aos dados .
    
    Para configurar uma ampliação existente, vá para a página da ampliação no seu site. (De um objeto Pergunte aos dados em um painel, é possível clicar no menu pop-up no canto superior e escolha Vá para a página de ampliação.)
2. Se você estiver criando uma nova ampliação, insira um nome, uma descrição e um local do projeto e clique em Publicar ampliação.
3. Na parte superior do painel Campos, clique no ícone de lápis: Em seguida, selecione os campos relevantes para os usuários de ampliação e clique em Salvar .
    
    ![Uma ampliação de Pergunte aos dados com o número de campos destacados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_lens_fields.png)
4. À esquerda, focalize as tabelas ou os campos individuais e clique no ícone de lápis:
    
    ![Uma lista de campos com o ícone de edição ao lado de um valor.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_synonyms.png)
    
    Em seguida, faça uma das seguintes opções:
    
    - Forneça um nome mais representativo clicando no ícone de lápis à direita.
        
        ![Detalhes do campo com um ícone de edição.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_rename.png)
    - Adicione sinônimos comuns para nomes de campo e valores que os usuários do lens podem inserir em suas consultas. Para obter instruções detalhadas, consulte [Adicionar sinônimos para Pergunte aos dados](https://help.tableau.com/current/pro/desktop/pt-br/ask_data_synonyms.htm).
    - Edite as descrições que aparecem quando os usuários passam o mouse sobre os campos

## Altere a lista de visualizações recomendadas

Para responder a consultas comuns de usuários de ampliações, você pode personalizar as visualizações recomendadas que aparecem abaixo da caixa de consulta.

### Adicionar ou substituir uma visualização recomendada

1. Insira uma consulta na caixa de texto e pressione Enter ou Return.
2. Depois que a visualização aparecer, no ícone de alfinete na barra de ferramentas, escolha Fixar nas visualizações recomendadas ou Substituir recomendação.
    
    ![Menu suspenso com duas opções: "Fixar nas visualizações recomendadas" e "Substituir recomendação".](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_pin_recommended.png)
3. Para uma nova recomendação, digite um nome e escolha a seção em que deseja que apareça. Para obter uma recomendação de substituição, escolha a existente que deseja substituir.

### Edite títulos de seção e nomes de recomendação ou exclua recomendações

- Para editar um título de seção, clique no ícone de Lápis ![Ícone de lápis.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_edit_pencil.png) à direita do título.
- Para alterar o nome de uma recomendação existente, passe o cursor do mouse sobre ela e clique no ícone de Lápis ![Ícone de lápis.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_edit_pencil.png). Para Excluir uma recomendações, clique no X.
    
    ![Visualizações recomendadas](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_lens_questions.png)

## Adicionar uma ampliação de Pergunte aos dados a um painel

Em um painel, você pode adicionar um objeto Pergunte aos dados que permite aos usuários consultar uma fonte de dados publicada por meio de uma ampliação em seu site do Tableau.

1. Ao editar um painel no Tableau Cloud ou Tableau Server, arraste o objeto Pergunte aos dados para a tela.
    
    **Observação:** no Tableau Desktop, você também pode arrastar um objeto de Pergunte aos dados para a tela para fins de posicionamento. Mas, para selecionar uma ampliação, você precisará publicar no Tableau Cloud ou Tableau Server e editar o objeto nesse local.
2. ![A área de objetos com Pergunte aos dados enfatizado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_extension_to_canvas.png)
3. Selecione uma fonte de dados publicada previamente conectada à pasta de trabalho.
4. Para usar uma ampliação existente, selecione-a e clique em Usar ampliação.
    
    Ou, para criar um grupo, execute um dos seguintes procedimentos:
    
    - Se não houver ampliação para a fonte de dados, clique em Ir para a página da fonte de dados.
    - Se já existirem ampliações, clique no nome da fonte de dados na parte inferior da caixa de diálogo.
5. (Novas ampliações somentes) Conclua as etapas em [Criar ou configurar uma página de ampliação no site do Tableau](#Create).
6. Em Opções da barra de ferramentas para usuários de ampliações, selecione os botões que deseja disponibilizar aos usuários.
    - Adicionar visualização aos pinos permite que os usuários [adicionem à lista Visualizações recomendadas](#Change), que aparece logo abaixo da caixa de consulta.
    - Publicar como pasta de trabalho permite que os usuários [salvem visualizações como planilhas de pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/ask_data_share.htm#Save) no site do Tableau.
    - Compartilhar visualização permite que os usuários [compartilhem por e-mail, Slack ou um link](https://help.tableau.com/current/pro/desktop/pt-br/ask_data.htm#Share).
        
        Na ampliação, as opções de publicação (ícone salvar), fixar e compartilhar aparecem no canto superior direito:
        
        ![Opções Salvar, Fixar e Compartilhar destacadas na barra de ferramentas de Pergunte aos dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_toolbar_options.png)
7. (Novas ampliações somente) Depois de terminar de criar a ampliação, volte ao objeto Ampliações em seu painel e clique em Atualizar. Em seguida, selecione a nova ampliação e clique em Usar ampliação.

## Aplicar uma ampliação diferente a um objeto do painel Pergunte aos dados

1. No menu suspenso na parte superior do objeto, selecione Configurar.
    
    ![Parte de uma visualização com a opção de configuração de Pergunte aos dados destacada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_dashboard_configure.png)
2. Vá para [Adicionar uma ampliação de Pergunte aos dados a um painel](#Add) e repita as etapas 2 em diante.

## Alterar um nome de ampliação, descrição ou localização do projeto

1. Navegue até a página de ampliações no Tableau Cloud ou no Tableau Server.
2. À direita do nome da ampliação na parte superior da página, clique nos três pontos (...) e escolha Editar pasta de trabalho .
3. Clique em Editar detalhes da ampliação.

## Ver como as pessoas usam o Pergunte aos dados (Ask Data) com uma ampliação

Para proprietários de fonte de dados ou os autores da ampliação, o Pergunte aos dados fornece um painel que revela as consultas e campos mais populares, o número dos resultados de visualizações clicadas pelos usuários e outras informações úteis. Os filtros permitem restringir os dados para usuários e intervalos de tempo específicos. Essas estatísticas ajudam a otimizar ainda mais a ampliação para aumentar o sucesso dos usuários.

**Observação:** se você usar o Tableau Server, poderá acessar esses dados no repositório do Tableau Server para criar painéis personalizados.

1. No Tableau Server ou Tableau Cloud, navegue até uma página de ampliação.
2. À esquerda da caixa de texto Pergunte aos dados, clique no ícone de "Dicas de Pergunte aos dados".
    
    ![Passe o mouse sobre o ícone de informações que mostra a dica de ferramenta das dicas de Pergunte aos dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_tips_button.png)
3. No canto superior esquerdo da página do navegador, clique em Análises de uso.

## Permitir que os usuários lhe enviem perguntas sobre uma ampliação

Como um proprietário de ampliação, você pode permitir que os usuários enviem e-mails com perguntas sobre a estrutura de dados, resultados esperados e muito mais. Esta opção está ativada por padrão, mas você pode desativá-la seguindo as etapas abaixo.

1. No Tableau Server ou Tableau Cloud, navegue até uma página de ampliação.
2. À esquerda da caixa de texto Pergunte aos dados, clique no "i" mostrado acima em [Ver como as pessoas usam o Pergunte aos dados (Ask Data) com uma ampliação](#See) .
3. Na parte inferior da caixa de diálogo de dicas, clique no ícone de olho ao lado de "Contate o autor da ampliação" para ativar ou desativar o feedback.
    
    ![Otimize para a caixa de diálogo Pergunte aos dados com o ícone de olho destacado para mostrar a opção de mostrar ou ocultar a opção de entrar em contato com o autor da ampliação.](/tableau/current/pt-br/pro/desktop/pt-br/Img/ask_data_disable_feedback.png)

## Permissões para publicar e visualizar ampliações

Para objetos Pergunte aos dados em painéis, nenhuma alteração nas permissões deve ser necessária: por padrão, os autores de pastas de trabalho existentes podem criar ampliações e os públicos de painéis existentes podem visualizá-las. Mas, para referência, aqui está um esboço detalhado das permissões de ampliação necessárias para ambos os painéis e acesso direto por meio de uma página de fonte de dados.

Para criar e publicar uma ampliação, o usuário precisa:

- Da função de usuário Creator ou Explorer
- Permissão de criação de ampliação para a fonte de dados (herdada por padrão da permissão de conexão)
- Permissão de gravação para o projeto pai no qual a ampliação foi publicada

Para acessar e interagir com uma ampliação publicada, um usuário precisa:

- Da função Viewer ou superior
- Conectar-se à permissão da fonte de dados.
- Ver permissão para a ampliação

**Observação:** por padrão, as permissões de ampliação, como Exibir, refletem as permissões de um projeto para pastas de trabalho. Se os administradores do Tableau quiserem alterar as permissões de ampliação padrão, eles podem fazer isso individualmente para cada projeto ou em massa usando a API de permissões.