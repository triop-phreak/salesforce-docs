---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74a9231848f1b30d77a49cccd2159d42079633b73ffa88e6579479f48dbab1ab
title: Adicione extensões de visualização à sua planilha
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0cc014f3719e4ff171cfc1b13426d3cbf5d000f1cc18afabc1e3bbc654c569e
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Adicione extensões de visualização à sua planilha

As extensões de visualização dão aplicativos Web que podem ampliar os recursos visuais nativos do Tableau.As extensões de visualização oferecem aos usuários a capacidade de interagir com tipos de visualização personalizados em suas planilhas.

As extensões do Tableau expandem a funcionalidade das planilhas com a ajuda de aplicativos Web criados pela Tableau, parceiros do Tableau e desenvolvedores terceirizados em nossa comunidade.Se você for um desenvolvedor e quiser criar suas próprias extensões, consulte a Documentação de [API de extensões do Tableau](https://tableau.github.io/extensions-api/) no GitHub.

Uma extensão Viz é semelhante a uma [extensão do painel](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) por ser um aplicativo da Web hospedado no [Tableau Exchange.](https://exchange.tableau.com/pt-br/)É diferente de uma extensão de painel porque você a adiciona a uma planilha ao criar a visualização, em vez de adicioná-la a um painel como um objeto.

## Adicionar uma extensão de visualização a uma planilha

Há duas maneiras de adicionar uma extensão de visualização à sua planilha por meio do cartão Marcas.Se você já baixou o arquivo por meio do Tableau Exchange, poderá adicioná-lo como um arquivo local.Ou você pode baixá-lo do Tableau Exchange no fluxo de criação da sua visualização.

### Adicionar uma extensão de visualização como um arquivo local

Se você já tiver selecionado e baixado uma extensão de visualização do Tableau Exchange, ela será salva no seu computador como um arquivo .trex.

1. Abra uma pasta de trabalho do Tableau e conecte-se à sua fonte de dados.
2. Em uma planilha, no cartão Marcas, expanda o menu suspenso Tipo de marca.
3. Em Extensões de visualização, selecione Adicionar extensão.  
      
    ![Menu suspenso do cartão de marcas com a opção de Extensões de visualização.](/tableau/current/pt-br/public/desktop/pt-br/Img/viz_ext_marks_AddExt.png)
4. Na caixa de diálogo Adicionar uma extensão exibida, selecione Acessar extensões de visualização local.  
      
    ![Adicione uma caixa de diálogo Extensão com a opção de acessar extensões locais de visualização.](/tableau/current/pt-br/public/desktop/pt-br/Img/viz_ext_addlocal.png)
5. Navegue e abra o arquivo .trex salvo.
6. Se solicitado, permita ou negue o acesso da Extensão de visualização aos dados da pasta de trabalho.

A extensão de visualização é carregada na visualização e o tipo de marca muda para o nome da extensão de visualização.

### Adicione uma extensão de visualização ao criar sua visualização

Se você ainda não selecionou e baixou uma extensão de visualização, poderá fazer isso no fluxo de criação de uma visualização.

1. Abra uma pasta de trabalho do Tableau e conecte-se à sua fonte de dados.
2. Em uma planilha, no cartão Marcas, expanda o menu suspenso Tipo de marca.
3. Em Extensões de visualização, selecione Adicionar extensão.  
      
    ![Menu suspenso do cartão de marcas com a opção de Extensões de visualização.](/tableau/current/pt-br/public/desktop/pt-br/Img/viz_ext_marks_AddExt.png)
4. Na caixa de diálogo Adicionar uma extensão exibida, selecione a extensão de visualização que você deseja carregar na planilha.Neste exemplo, estamos carregando um diagrama Sankey criado pelo Tableau.  
      
    ![Caixa de diálogo Adicionar uma extensão para pesquisar e adicionar uma extensão do Tableau Exchange.](/tableau/current/pt-br/public/desktop/pt-br/Img/viz_ext_addext.png)
5. Se solicitado, permita ou negue o acesso da Extensão de visualização aos dados da pasta de trabalho.Para obter mais informações, consulte Segurança de dados, extensões habilitadas para rede e em área restrita.
6. Selecione Abrir.  
      
    ![Página de descrição do Tableau Exchange para o diagrama Sankey, desenvolvida pela Tableau.\]](Img/viz_ext_exchange.png)

A extensão de visualização é carregada na visualização e o tipo de marca muda para o nome da extensão de visualização.  
  
![Marca o menu suspenso do cartão com a extensão Sankey ampliada na seção Extensões de visualização.](/tableau/current/pt-br/public/desktop/pt-br/Img/viz_ext_add_sankey.png)

## Use o cartão Marcas para codificar suas marcas

Arraste os campos para as caixas de codificação no cartão Marcas para criar a visualização. As caixas de codificação e as opções de formatação de Marcas são determinadas pelo desenvolvedor.Verifique a descrição da extensão no Tableau Exchange para obter informações sobre a extensão de visualização que você está carregando.

Para acompanhar a extensão Sankey, siga estas instruções de codificação:

A extensão Sankey foi criada para usar codificação específica de extensão para **Níveis** e **Links**.Eles podem ser usados com as caixas de codificação de marcas integradas, dica de ferramenta e detalhes para construir o Sankey na planilha.

- **Nível** - Os níveis de Sankey representam as dimensões categóricas relacionadas pelo Sankey.Nesta extensão, você pode incluir até cinco dimensões discretas como níveis.
- **Link** - Links Sankey conectam as categorias em todo o Sankey.Esta codificação dimensionará a largura de cada link com base em uma medida numérica.

## Gerenciar as extensões da pasta de trabalho

A partir do Tableau 2026.2, você pode visualizar, excluir ou substituir todas as extensões usadas na sua pasta de trabalho em um local.

Para gerenciar as extensões:

1. Na barra de ferramentas, selecione Análise e, depois, Gerenciar as extensões da pasta de trabalho.  
      
    ![Um menu suspenso Análise exibindo várias configurações e uma opção Gerenciar extensões de pasta de trabalho destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/vizext_manageextensions.png)
2. Na caixa de diálogo Gerenciar extensões da pasta de trabalho, selecione a extensão que você deseja gerenciar.  
      
    ![Uma janela de diálogo Gerenciar extensões de pasta de trabalho exibindo detalhes de extensão Sankey selecionados.](/tableau/current/pt-br/public/desktop/pt-br/Img/vizext_manageextension_dialog.png)
3. Escolha uma das seguintes ações:
    
    **Excluir a extensão**: selecione Excluir para remover a extensão da pasta de trabalho.Você pode ver onde a extensão está em uso na caixa de diálogo Extensões da pasta de trabalho.A exclusão de uma extensão remove-a de todas as planilhas, painéis e histórias.As visualizações que usam a extensão mudam para o tipo de marca Automático no cartão Marcas.
    
    **Substitua a extensão:** selecione Substituir para alternar para uma extensão diferente.Escolha a extensão para a qual deseja mudar e selecione Confirmar.A substituição de uma extensão substitui todas as instâncias da extensão em toda a pasta de trabalho.O Tableau tenta preservar suas configurações sempre que possível, mas elas podem ser diferentes entre extensões ou versões.
4. Ao terminar de fazer atualizações, selecione OK.

Observação: se a sua pasta de trabalho não contiver extensões, a caixa de diálogo mostrará uma mensagem “Não há extensões nesta pasta de trabalho”.

## Certifique-se de que as extensões sejam permitidas no Tableau Cloud

Se você não conseguir adicionar uma extensão de visualização, verifique se as extensões foram permitidas em seu site.Um administrador do Tableau deve permitir que as extensões sejam executadas em um site e adicionar extensões habilitadas para Rede a permita lista de permissões.Os administradores só devem permitir extensões testadas e confiáveis.

Para saber mais sobre como adicionar extensões habilitadas para rede a uma lista de permissões, consulte [Ajuda do Tableau: alterar as configurações padrão de um site.](https://help.tableau.com/current/server/pt-br/dashboard_extensions_server.htm#change-the-default-settings-for-a-site)

### Segurança de dados, extensões confiáveis do Tableau e extensões habilitadas para rede

As extensões são aplicativos Web fornecidos em dois padrões:

- _Extensões confiáveis do Tableau_ foram especificamente analisadas e implantadas em hosts gerenciados pelo Tableau.Incluem extensões desenvolvidas e gerenciadas pelo Tableau, extensões criadas por parceiros do Tableau Exchange e implantadas com o serviço de extensão de revisão e host do Tableau, além de extensões em nosso host herdado de extensão de área restrita.
- _Extensões habilitadas para rede_ são hospedadas por um host de terceiros.Essas extensões permitem que os desenvolvedores gerenciem a entrega de suas extensões sem a mediação do Tableau.Incluem extensões gerenciadas diretamente pelos parceiros para fornecer melhor suporte à produção, extensões hospedadas e implantadas na rede local e extensões que exigem comunicação com serviços de terceiros fora do Tableau.

Antes de permitir uma extensão habilitada para rede, certifique-se de que você confia no desenvolvedor e no site que a hospeda.Você pode encontrar informações sobre a URL onde a extensão está hospedada e qual tipo de acesso a dados o desenvolvedor está solicitando na caixa de diálogo Gerenciar as extensões da pasta de trabalho.  
  
![Uma janela de diálogo Gerenciar extensões da pasta de trabalho exibindo uma seção de detalhes da extensão destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/vizext_manageextension_dialog_magnified.png)

Por padrão, as extensões usam o protocolo HTTPS, o que garante um canal criptografado para enviar e receber dados, além de garantir alguma privacidade e segurança.Para obter mais informações sobre segurança de dados ao usar extensões, consulte [Segurança de extensão - Práticas recomendadas para implantação](https://help.tableau.com/current/server/pt-br/security_extensions.htm).

### Permitir ou negar uma extensão habilitada para rede

Por padrão, as extensões habilitadas para rede devem solicitar permissão para serem executadas.Essa caixa de diálogo de permissão fornecerá informações sobre o servidor de terceiros no qual ela está hospedada e o nível de acesso aos dados exigido pela extensão.Recomendamos que você revise essas informações antes de permitir a execução de uma extensão.

As extensões normalmente acessam dados visíveis em uma exibição.Uma extensão pode solicitar um acesso mais profundo a dados na pasta de trabalho quando solicita “Acesso total a dados”.Isso pode incluir acesso a dados subjacentes completos, nomes de tabelas e de campos de fontes de dados e informações sobre conexões de fontes de dados.Antes de permitir que a extensão seja executada na pasta de trabalho, examine as informações declaradas na caixa de diálogo de permissão de extensão e decida se deseja permitir ou negar a execução da extensão e o acesso a esses dados.

### Redefinir o acesso aos dados na extensão habilitada para rede

Se você escolher negar em vez de permitir na caixa de diálogo de permissão de extensão, a extensão não será carregada em sua planilha.Se confiar na extensão e quiser permitir o acesso, você poderá redefinir as permissões adicionando a mesma extensão de visualização na pasta de trabalho novamente, o que recarregará a caixa de diálogo do prompt de permissão.

### Verifique se a extensão tem permissões para acessar a pasta de trabalho ou exibição

Se você publicar uma pasta de trabalho que contenha uma extensão, certifique-se de que a extensão tenha acesso aos dados visíveis na exibição.Os dados visíveis também são conhecidos como dados de resumo.Para conceder esse acesso no Tableau Server ou no Tableau Cloud, certifique-se de que a pasta de trabalho ou exibição tenha permissão para Baixar dados de resumo.A extensão não baixa seus dados.A extensão requer apenas permissão para que possa interagir com os dados na exibição.

Dependendo da opção de mostrar planilhas como guias ao publicar a pasta de trabalho, defina a permissão para Baixar dados de resumo no nível da pasta de trabalho ou da exibição.Se as planilhas não aparecerem como guias, você vai configurar a permissão no nível da exibição.

Se você publicar a pasta de trabalho ou exibição no Tableau Public, a extensão também exigirá acesso aos dados visíveis.Para conceder permissão, abra Configurações e selecione Permitir acesso.

## Verifique se o JavaScript está ativado no Tableau Desktop

As extensões de visualização interagem com os dados usando a biblioteca de API de extensões do Tableau, que é uma biblioteca JavaScript.Se você quiser usar extensões, verifique se o JavaScript está ativado nas configurações de segurança:

Selecione Ajuda > Configurações e desempenho > Definir segurança de exibição do painel na Web > Habilitar JavaScript.

## Obter suporte para extensões de visualização criadas por terceiros e parceiros do Tableau

Extensões criadas por terceiros e parceiros do Tableau não são aceitas diretamente pelo Tableau.No entanto, caso você precise de ajuda, alguns desenvolvedores de extensão fornecem um link para o site do desenvolvedor onde você pode obter suporte.

Para obter ajuda:

1. Procure o link do site do desenvolvedor na caixa de diálogo Gerenciar extensão da pasta de trabalho ou na página de descrição da extensão no Tableau Exchange.
2. Localize a ID e a versão da extensão na caixa de diálogo Gerenciar extensão da pasta de trabalho.Fornecer esses detalhes ao desenvolvedor é essencial para a solução de problemas, pois confirma se uma versão desatualizada está sendo usada e ajuda a identificar a origem do problema.
3. Entre em contato com o desenvolvedor da extensão diretamente pelo site do desenvolvedor.

Em caso de dúvidas sobre a API de extensões, incentivamos os desenvolvedores a compartilhar perguntas e procurar ajuda por meio do [DataDev Slack Channel](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) ou [enviar um problema no GitHub](https://github.com/tableau/extensions-api/issues) para a API de extensão.