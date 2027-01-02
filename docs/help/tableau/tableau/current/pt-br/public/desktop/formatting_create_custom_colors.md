---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d1a71e3a206741e6e50e42abb289673c0fe80a57efe7dfbdbb5c7a3adf028f2
title: Criar paletas de cores personalizadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caf8446b44f9151df7e81cc86e126b71e696d6962691d8a97ed0fa104c053b57
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar paletas de cores personalizadas

O Tableau Desktop vem instalado com muitas paletas de cores predefinidas que são eficazes para visualizar dados.Você também tem a opção de criar e usar suas próprias paletas de cores personalizadas, que podem ser úteis para fins de estratégia de marca.

No Tableau versão 2025.3 ou posterior, você pode criar uma paleta de cores personalizada diretamente no fluxo do seu trabalho no Tableau Desktop.Em versões anteriores do Tableau Desktop, você pode criar uma paleta de cores personalizada modificando o arquivo preferences.tps que vem instalado com sua versão do Tableau.

No Tableau versão 2026.1 ou posterior, os usuários em sites habilitados para o Tableau Agent podem gerar paletas de cores personalizadas usando descrições em linguagem natural.Por exemplo, você pode pedir ao Tableau Agent para criar uma paleta com base em um tema específico, como “nascer do sol”.

O Tableau oferece três tipos de paletas de cores:

Categorizada: para campos discretos sem ordem inerente (por exemplo, nomes e categorias de produtos), atribuindo uma cor exclusiva a cada item.

Divergente: para campos contínuos, usa duas cores contrastantes que irradiam de um ponto médio neutro (por exemplo, branco ou cinza claro) para exibir dados quantitativos com valores positivos e negativos ou desvios de uma linha de base.A intensidade da cor significa magnitude.

Sequencial: para campos contínuos, usa uma única cor com intensidade variável para representar um intervalo de valores quantitativos, ideal para dados com progressão natural (por exemplo, baixo para alto, todos positivos ou todos negativos).

## Criar uma paleta de cores personalizada diretamente em uma pasta de trabalho Tableau (Tableau versão 2025.3 e posterior)

No Tableau Desktop, as paletas de cores personalizadas podem ser criadas de várias maneiras.Os métodos usados com mais frequência são por meio da caixa Codificação de cores no cartão Marcas ou pelo menu Formatar pasta de trabalho, acessado pela barra de ferramentas.

### Acessar paletas de cores personalizadas por meio de Cor no cartão Marcas

Em uma planilha do Tableau, arraste e solte um campo em Cor no cartão Marcas.

Selecione Cor no cartão Marcas.

Selecione Editar cores...  
![Opção Editar cores no cartão Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_EditColors.png)  

Na caixa de diálogo Editar cores, expanda o menu suspenso da paleta de cores, role até a parte inferior e selecione Criar paleta personalizada.

#### Gerar uma paleta de cores personalizada com o Tableau Agent (Tableau versão 2026.1 e posterior)

Se o seu site estiver habilitado para o Tableau Agent, você poderá gerar paletas de cores personalizadas usando prompts de linguagem natural.

Para saber mais sobre como conectar seu site ao Tableau Agent, consulte [Criar exibições e explorar dados com o Tableau Agent.](https://help.tableau.com/current/pro/desktop/pt-br/desktop_einstein.htm#get-started-with-tableau-agent)

1. Siga as etapas para criar uma paleta personalizada.

1. Na caixa de diálogo Criar paleta personalizada, selecione Gerar automaticamente.
2. Descreva a paleta que você gostaria de adicionar usando linguagem natural.Por exemplo, “Nascer do sol sobre a montanha”.
3. Selecione Gerar paleta.

O Tableau gera automaticamente amostras de cores com base na descrição da paleta.Você pode reordenar amostras arrastando-as e soltando-as ou pode remover uma amostra da paleta passando o mouse sobre ela e clicando no ícone “X” exibido.Repita o processo descrito nas etapas 2 a 4 para anexar novas amostras ao conjunto existente.

1. Quando terminar de gerar amostras, selecione Adicionar amostras.  
      
    ![Caixa de diálogo Gerar amostras automaticamente no fluxo de trabalho Criar paleta personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/formatting_colorpalette_AI.png)
2. Nomeie a paleta de cores personalizada.
3. Pressione Salvar.

##### Dicas para gerar paletas de cores com o Tableau Agent

Para obter os melhores resultados ao solicitar paletas de cores personalizadas ao Tableau Agent, siga estas diretrizes:

- **Seja específico e descritivo:** em vez de uma única palavra, use um tema detalhado ou esquema de cores em seu prompt para fornecer mais contexto ao agente.
- **Concentre-se na linguagem visual**: verifique se a solicitação usa linguagem diretamente relevante para a cor e evita descrições vagas.
- **Observe o limite de caracteres:** os prompts são limitados a um máximo de 1.024 caracteres.
- **Verifique o acesso**: o recurso do Tableau Agent só está disponível em sites habilitados para agente quando você está conectado. Se você encontrar um erro de acesso, entre em contato com o administrador para confirmar que o recurso está ativo para seu site e que você está conectado corretamente.

**Observação de revisão importante:** sempre revise as paletas geradas por IA antes de adicioná-las.Essas paletas podem não aderir automaticamente a padrões de acessibilidade, requisitos de contraste de cores ou diretrizes específicas de marca registrada.Certifique-se de que as amostras atendam às suas necessidades de marca e visibilidade.

#### Criar uma paleta de cores personalizada categorizada

Uma paleta de cores categorizada oferece várias cores distintas que podem ser atribuídas a dimensões discretas.Por exemplo, quando uma dimensão discreta como Região é colocada no cartão Cor, o Tableau aplica uma legenda de cor categorizada.  
![Caixa de diálogo Criar paleta personalizada para uma paleta de cores categorizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_CreateCategorical.png)  

1. Nomeie a paleta de cores personalizada.
2. Escolha se deseja criar uma paleta com base em uma paleta pré-carregada ou em nenhuma.
3. Selecione Colar amostras para inserir vários códigos hexadecimais ou valores RGB ou selecione Adicionar amostra para adicionar cores individualmente.

Na caixa de diálogo Adicionar amostra, você pode:

- Selecionar cores das paletas Escuro ou Claro
- Inserir um código hexadecimal
- Selecionar o sinal de adição para adicionar cores do seletor de cores do sistema  
      
    ![Caixa de diálogo Adicionar uma cor que é aberta quando você seleciona Adicionar amostra.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_AddColorSwatch.png)

Na caixa de diálogo do seletor de cores, você pode:

- Inserir um código hexadecimal
- Inserir os valores Vermelho/Verde/Azul (RBG) e Matiz/Saturação/Valor (HSV)
- Selecionar uma cor no espectro do seletor de cores  
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_ColorPicker.png)

1. Selecione OK.
2. Continue adicionando amostras até criar sua paleta de cores personalizada e salvar seu trabalho.

Quando você navega até a caixa de codificação de cores no cartão Marcas, pode atribuir cores da sua paleta de cores personalizada aos campos em sua visualização.

#### Criar uma paleta de cores personalizada sequencial

Uma paleta sequencial mostra uma única cor, variando de intensidade.Você deve especificar pelo menos as duas cores finais no intervalo de cores sequenciais.O Tableau extrapola os tons intermediários.  
  
![Caixa de diálogo Criar paleta personalizada para uma paleta sequencial.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_CreateSequential.png)

1. Nomeie a paleta de cores personalizada.
2. Escolha se deseja criar uma paleta com base em uma paleta pré-carregada ou em nenhuma.
3. Insira um código hexadecimal (sem o sinal #) no campo de código hexadecimal, selecione uma amostra vazia para usar o seletor de cores ou selecione Colar amostras para inserir vários códigos hexadecimais ou valores RGB.

#### Criar uma paleta de cores personalizada divergente

Uma paleta divergente combina duas paletas sequenciais, compartilhando uma cor central, mas variando em seus extremos.Esse tipo de paleta emprega intensidade de cor (luminosidade ou escuridão) para indicar magnitude numérica, enquanto a tonalidade específica (como laranja ou azul) denota o intervalo do valor.As paletas divergentes são frequentemente utilizadas para ilustrar diferenças entre valores positivos e negativos.  
  
![Caixa de diálogo Criar paleta personalizada para uma paleta de cores divergente.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_CreateDiverging.png)

1. Nomeie a paleta de cores personalizada.
2. Escolha se deseja criar uma paleta personalizada com base em uma paleta pré-carregada ou nenhuma.
3. Insira um código hexadecimal (sem o sinal #) no campo de código hexadecimal, selecione uma amostra vazia para usar o seletor de cores ou selecione Colar amostras para inserir vários códigos hexadecimais ou valores RGB.

#### Colar amostras

Cole vários códigos hexadecimais ou valores RGB, separados por vírgulas, para adicionar várias amostras por vez.  
  
![](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_ImportSwatches.png)

### Acessar paletas de cores personalizadas por meio do menu Formatar

1. No menu Formatar, selecione Pasta de trabalho.
2. O painel Formatar pasta de trabalho substitui o painel Dados à esquerda e fornece uma série de listas suspensas onde é possível alterar as fontes, o estilo de linha e as paletas de cores em uma pasta de trabalho.
3. Role até Paletas de cores e expanda o menu ao lado do tipo de paleta de cores que você deseja adicionar: Categorizada, Divergente ou Sequencial.  
      
    ![](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_ColorPalettes.png)
4. Percorra todas as paletas de cores disponíveis até a parte inferior e selecione Criar paleta personalizada.

### Excluir ou modificar uma paleta de cores personalizada

1. Em uma planilha do Tableau, selecione Cor no cartão Marcas.
2. Selecione Editar cores...
3. Na caixa de diálogo Editar cores, expanda o menu suspenso da paleta de cores e selecione a paleta que deseja excluir ou modificar.
4. Para uma paleta categorizada, selecione o ícone de lápis para modificar a paleta ou selecione o ícone da lixeira para excluir a paleta.  
    Para uma paleta divergente ou sequencial, expanda o menu à direita da paleta selecionada e selecione Editar paleta personalizada ou Excluir paleta.  
      
    ![Caixa de diálogo Editar cores ampliada para mostrar as funções de edição e exclusão de uma paleta de cores categorizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_Categorical.png)  
      
    ![Caixa de diálogo Editar cores para uma paleta qualitativa com opções para modificar ou excluir uma paleta personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Cuidado**: não é possível restaurar uma paleta de cores personalizada excluída.Elas são armazenadas no arquivo de preferências do Tableau.Se você excluir uma paleta de cores personalizada no Tableau Desktop, ela também será excluída do arquivo de preferências.

1. Na caixa de diálogo Editar paleta personalizada, você pode alterar uma cor selecionando uma amostra.Para remover uma cor da paleta, selecione o X que aparece ao passar o mouse sobre ela.  
      
    ![Capacidade de excluir uma amostra de uma paleta de cores personalizada.](/tableau/current/pt-br/public/desktop/pt-br/Img/CustomColor_AddSwatch.png)

## Criar uma paleta de cores personalizada modificando o arquivo de preferências (Tableau Desktop 2025.2 e anteriores)

No Tableau Desktop 2025.2 e versões anteriores, você pode criar e usar suas próprias paletas de cores personalizadas modificando o arquivo Preferences.tps que vem com o Tableau.

Ao modificar o Preferences.tps para adicionar cores, use o formato HTML padrão para novas cores (código hexadecimal #RRGGBB ou formato Vermelho Verde e Azul).Ao salvar a pasta de trabalho e reiniciar o Tableau Desktop, os nomes das paletas de cor adicionados ao Preferences.tps aparecem na lista suspensa Selecionar paleta de cores (caixa de diálogo Editar cor).Você pode usar uma paleta personalizada como usaria qualquer outra.

### Sobre o arquivo de preferências

Adicione quantas paletas personalizadas quiser ao seu arquivo Preferences.tps, cada uma com quantas cores desejar.Embora não haja um limite de quantas cores podem ser adicionadas a cada paleta personalizada, a caixa de diálogo Editar cores mostra apenas 20 cores.Se você precisar atribuir manualmente mais de 20 cores a itens de dados, convém criar várias paletas personalizadas com 20 cores ou menos em cada paleta.

Ao modificar o Preferences.tps para adicionar cores, use o formato HTML padrão para novas cores (código hexadecimal #RRGGBB ou formato Vermelho Verde e Azul).Ao salvar a pasta de trabalho e reiniciar o Tableau Desktop, os nomes das paletas de cor adicionados ao Preferences.tps aparecem na lista suspensa Selecionar paleta de cores (caixa de diálogo Editar cor).Você pode usar uma paleta personalizada como usaria qualquer outra.

**Observação**: ao editar seu arquivo Preferences.tps, certifique-se de usar aspas inglesas (`' '` ou `" "`) para delimitar o nome e o tipo da paleta, não aspas simples (“ ” or ‘ ’).

### Editar o arquivo de preferências

O arquivo Preferências.tps está localizado na pasta Meu repositório do Tableau que é criada quando você instala Tableau Desktop, provavelmente localizado em Documentos.O arquivo de preferências é um arquivo XML básico que pode ser aberto e modificado em um editor de texto.A seguir, um exemplo de arquivo de preferências não editado:

![Menu de preferências no Bloco de Notas com opções básicas de navegação.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color4.png)

**Para editar o arquivo de preferências:**

1. Vá para a pasta Meu repositório do Tableau no seu diretório Documentos e abra o arquivo **Preferences.tps** com um editor de texto.
2. Entre as marcas de abertura e fechamento de `workbook`, insira marcas de abertura e fechamento de `preferences` para que se pareça com isso:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Observação**: se o seu arquivo **Preferences.tps** já tem marcas de preferências, você não precisa adicioná-las novamente.

1. Siga um dos próximos procedimentos para criar uma paleta de cores personalizada inserindo as marcas `color-palette` entre as marcas `preferences` .Por exemplo:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    As paletas de cores podem ser categóricas (`type="regular"`), sequenciais (`type="ordered-sequential"`) ou divergentes (`type="ordered-diverging"`).
2. Para adicionar mais paletas, insira outro conjunto de marcas `color-palette`.
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. Você deve reiniciar Tableau Desktop para ver as novas paletas de cores.

### Criar uma paleta categórica

Uma paleta de cores categorizada contém várias cores distintas que podem ser atribuídas a diferentes membros da dimensão.Por exemplo, quando uma dimensão discreta como Região é colocada no cartão de Cor, a legenda de cor categorizada é usada.

![A legenda com quatro regiões codificadas por cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color12.png)

No arquivo de preferências, uma paleta categórica é `type="regular"`.

Criar uma paleta de cores categorizada personalizada

Veja a seguir um exemplo de o que adicionar entre as marcas de `preferences` para criar uma paleta de cores categóricas.Observe que o atributo `type` está especificado como regular, o que identifica essa paleta como categórica.

**Para criar uma paleta de cores categorizada personalizada:**

1. No arquivo **Preferences.tps**, entre as marcas "preferences" , cole o código a seguir.Assegure-se de usar aspas retas, não as curvas, para delimitar o nome e tipo da paleta.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Salve o arquivo **Preferences.tps** e, em seguida, reinicie o Tableau Desktop.
3. Abra uma fonte de dados, como a Superstore - Exemplo.
4. No painel Dados, arraste uma dimensão discreta, por exemplo, **Região**, até **Cor**.
5. Clique na seta do menu de legenda da cor e selecione **Editar cores**.
    
    ![Menu de contexto com opções para editar cores, formatar legendas, mostrar e editar títulos, destacar itens selecionados, classificar e ocultar um cartão.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color9.png)
6. Na caixa de diálogo Editar cores, na lista suspensa de paletas, selecione sua nova paleta personalizada.
    
    ![Caixa de diálogo Editar cores com opções para selecionar itens de dados e atribuir paletas de cores.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color13.png)
7. Clique no botão **Atribuir paleta** para designar as cores personalizadas a cada campo respectivo.
8. Clique em **OK**.
    
    ![Caixa de diálogo Editar cores para dados regionais com opções para atribuir e redefinir paletas.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color5.png)

### Criar uma paleta sequencial

Outro tipo de paleta de cores é a secundária.Este tipo de paleta de cor é usada para campos contínuos, normalmente para medidas.Em geral, uma paleta sequencial mostra uma única cor, variando de intensidade.

Você deve especificar pelo menos as duas cores finais no intervalo de cores sequenciais.O Tableau extrapolará os tons intermediários.

![Uma caixa de diálogo para escolher uma paleta de cores para dados de vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color2.png)

Criar uma paleta de cores sequencial personalizada

Veja a seguir um exemplo de o que adicionar entre as marcas de `preferences` para criar uma paleta de cores sequencial.Observe que o atributo `type` está especificado como `ordered-sequential`, o que identifica essa paleta como sequencial.

**Para criar uma paleta de cores personalizada secundária:**

1. No arquivo Preferences.tps, entre as marcas de `preferences`, cole o seguinte.Assegure-se de usar aspas retas, não as curvas, para delimitar o nome e tipo da paleta.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Salve o arquivo Preferences.tps e, em seguida, reinicie o Tableau Desktop.
3. Abra uma fonte de dados, como a Superstore- Sample.
4. No painel Dados, arraste uma medida (por exemplo, **Vendas**) até **Cor**.
5. Clique na seta do menu de legenda da cor e selecione **Editar cores**.
6. Na caixa de diálogo Editar cores, na lista suspensa de paletas, selecione sua paleta personalizada.
7. Se quiser que cada gradação de cor seja definida em uma caixa, marque a caixa de seleção **Cor de Nível** e, na caixa de texto Etapas, digite o número de etapas de cor a exibir na barra.
8. Clique no botão **Avançado**.
9. Marque a caixa de seleção **Inicial** e, na caixa de texto, digite o número mais baixo desejado para a sequência contínua.
10. Clique no botão **Aplicar** para ver o resultado e faça os ajustes necessários.A cor irá de uma intensidade alta para baixa (ou o contrário) baseada na ordem que você especificar no arquivo Preferences.tps.O padrão para paletas de cor sequenciais no Tableau é intensificar a extremidade mais alta da sequência contínua e empalidecer a extremidade mais baixa, porém selecionar a caixa de seleção Revertido fará o contrário.
    
    ![Uma caixa de diálogo de edição de cores, completa com uma paleta de cores, controle deslizante e configurações de controle de intervalo, além do editor de texto com as configurações de paleta personalizadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color6_0.png)

### Criar uma paleta de cores divergentes

O terceiro tipo de paleta de cores é a paleta de cores divergentes.Em vez de um gradiente de um extremo ao outro, uma paleta divergente é como duas paletas sequenciais que compartilham uma cor no meio, mas têm extremos diferentes.Este tipo de paleta mostra dois intervalos de valores usando a intensidade da cor (tão escuro ou claro) para mostrar a magnitude do número e a cor real (laranja ou azul) para mostrar de qual intervalo o número pertence.As paletas divergentes são mais usadas para mostrar a diferença entre números positivos e negativos.

![Uma escala de gradiente de cores indica um lucro total de $ 523.589](/tableau/current/pt-br/public/desktop/pt-br/Img/divergent_standard.png)

Criar uma paleta de cores divergentes personalizada

Veja a seguir um exemplo de o que adicionar entre as marcas de `preferences` para criar uma paleta de cores divergentes.Observe que `type` está especificado como ordered-diverging, o que identifica essa paleta como divergente.

**Para criar uma paleta de cores divergentes personalizada:**

1. No arquivo **Preferences.tps**, entre as marcas de `preferences`, cole o seguinte.Assegure-se de usar aspas retas, não as curvas, para delimitar o nome e tipo da paleta.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Salve o arquivo **Preferences.tps** e, em seguida, reinicie o Tableau Desktop.
3. Abra uma fonte de dados, como a Superstore - Sample.
4. Clique no botão **Atribuir paleta**.As cores na paleta são usadas na ordem em que aparecem no arquivo Preferences.

![A caixa de diálogo de edição de cores mostra uma paleta de cores divergente com faixas monetárias específicas e o editor de texto com as configurações de paleta personalizadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/custom_color7_0.png)

### Usar paletas de cores descontinuadas (clássicas)  

Na versão 10.0, o Tableau criou novas paletas de cor, atualizou algumas já existentes (como o Tableau 10 e Tableau 20) e suspendeu outras.Caso queira continuar a usar uma paleta de cor suspensa, edite seu arquivo Preferences.tps para adicionar os valores hex da paleta.Você pode adicionar quantas paletas de cor desejar.

Valores hex para paletas de cor suspensas

A tabela a seguir lista as paletas de cor suspensas e os códigos XML que você pode utilizar no seu arquivo Preferences.tps para restaurá-las.Se utilizar o código como apresentado, os nomes das paletas começarão com Classic para indicar que são antes da versão 10.0.Em muitos casos, há versões atualizadas de paletas de cor que foram suspensas.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome da paleta na versão 9.x</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores da versão 9.x HEX</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">Agora chamado <b>Tableau Classic 10</b>.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-10.png" alt="Uma paleta de cores com dez cores."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>Agora chamado <b>Tableau Classic Medium</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-10-medium.png" alt="Uma paleta de cores com dez cores."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Claro</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-10-light.png" alt="Uma paleta de cores com dez cores pastéis."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>Agora chamado <b>Tableau Clssic 20</b>.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-20.png" alt="Uma paleta de cores com vinte cores."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cinza 5</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-gray5.png" alt="Uma paleta de cores com tons de cinza"></p><p>Substituído por <span class="uicontrol">Seattle Greys</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Daltônicos 10</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-color-blind.png" alt="Uma paleta de cores acessível para daltônicos"></p><p>Atualizado como <span class="uicontrol">Color Blind</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Semáforo</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-traffic-light.png" alt="Paleta de cores do Tableau com semáforo."></p><p>Atualizado como <span class="uicontrol">Semáforo.</span></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Roxo-cinza 6</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-purple_pink_gray_6.png" alt="Uma paleta de cores com 6 tons de roxo, rosa e cinza"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Roxo-cinza 12</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-purple_pink_gray_12.png" alt="Uma paleta de cores com 12 tons de roxo, rosa e cinza"></p><p>Atualizado como <span class="uicontrol">Roxo-Rosa-Cinza</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde-laranja 6</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-green-orange-cyan-yellow-6.png" alt="Uma paleta de cores com 6 tons de verde, laranja e amarelo"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde-laranja 12</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-green-orange-cyan-yellow-12.png" alt="Uma paleta de cores com 12 tons de verde, laranja e amarelo"></p><p>Atualizado como <span class="uicontrol">Verde-Laranja-Verde-azulado</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Azul-vermelho 6</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-blue-red-brown-6.png" alt="Uma paleta de cores com 5 tons de azul, vermelho e marrom"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Azul-vermelho 12</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-blue-red-brown-12.png" alt="Uma paleta de cores com 12 tons de vermelho, marrom e azul."></p><p>Atualizado como <span class="uicontrol">Azul-Vermelho-Marrom</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cíclico</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-cyclic.png" alt="Uma paleta de cores de gradiente"></p><p>Atualizado como <span class="uicontrol">Círculo de tonalidade</span>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-green.png" alt="Um gradiente verde"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cinza</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-gray.png" alt="Um gradiente cinza"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Azul</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-blue.png" alt="Um gradiente azul"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red.png" alt="Um gradiente vermelho"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Laranja</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-orange.png" alt="Um gradiente laranja"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área vermelha</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-area-red.png" alt="Um gradiente vermelho"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área verde</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-area-green.png" alt="Um gradiente verde"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área marrom</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-area-brown.png" alt="Um gradiente marrom quente"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-verde divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-green.png" alt="Um gradiente do vermelho ao verde."></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-blue.png" alt="Um gradiente do vermelho ao azul"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-preto divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-black.png" alt="Um gradiente do vermelho ao preto"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Área vermelho-verde divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-area-red-green.png" alt="Um gradiente do vermelho ao verde."></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Laranja-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-orange-blue.png" alt="Um gradiente de laranja para azul"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Verde-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-green-blue.png" alt="Um gradiente de verde para azul"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-branco-verde divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-white-green.png" alt="Um gradiente do vermelho para o branco e para o verde"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-branco-preto divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-white-black.png" alt="Um gradiente do vermelho para o branco e o preto"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Laranja-branco-azul divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-orange-white-blue.png" alt="Um gradiente de laranja para branco e azul"></p><p>Atualizado.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-branco-preto claro</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-white-black-light.png" alt="Um gradiente pálido do vermelho ao branco e ao preto"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Laranja-branco-azul claro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-orange-white-blue-light.png" alt="Um gradiente claro de laranja para branco e azul"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Vermelho-branco-verde claro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-white-green-light.png" alt="Um gradiente pálido do vermelho ao branco e ao verde"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Vermelho-verde claro divergente</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/tableau-red-green-light.png" alt="Um gradiente pálido do vermelho ao verde"></p><p>Descontinuada.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>