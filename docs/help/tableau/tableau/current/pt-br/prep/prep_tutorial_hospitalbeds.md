---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96f8407a80979fc991e706c3bf58f58cfd91642929070211b9f764285517cd65
title: Uso da cama hospitalar com o Tableau Prep
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_tutorial_hospitalbeds.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_tutorial_hospitalbeds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83cd00a3ed8754a5d3c0c8721a7e37b9608ed9e648dd6818677e5fb5ff3fcf84
description: "tutorial: analyze hospital bed usage by restructuring data in Tableau Prep."
---
[Pular para o conteúdo principal](#main-content)

# Uso da cama hospitalar com o Tableau Prep

Alcançar a capacidade em um hospital é problemático, mas abundância de recursos também é.É importante entender as camas hospitalares da perspectiva da cama como um recurso.Contudo, os dados geralmente são armazenados da perspectiva do paciente.Como podemos pegar os dados que capturam quando os pacientes estão nas camas e determinar o uso da cama?

**Observação**: para concluir as tarefas nestes tutoriais, é necessário ter o Tableau Prep e, opcionalmente, o Tableau Desktop instalados:  
  
Para instalar o Tableau Prep e o Tableau Desktop, consulte o [Guia de implantação do Tableau Desktop e do Tableau Prep](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_welcome.htm#).Caso contrário, é possível baixar a avaliação gratuita do [Tableau Prep](https://www.tableau.com/pt-br/products/prep/download) e o Tableau Desktop Free Edition.  
  
Também será necessário baixar os três arquivos de dados.É recomendado salvá-los na pasta Meu repositório do Tableau Prep > Fontes de dados.  
\- [Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Beds.xlsx)  
\- [Hours.xlsx](https://mkt.tableau.com/PrepTutorials/Hours.xlsx)  
\- [Patient Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Patient%20Beds.xlsx)

## Os dados

Para nossas quatro camas A, B, C e D, rastreamos qual paciente estava na cama e seu horário de chegada e saída nela.Os dados têm esta aparência:

![visualização do conjunto de dados de cama do paciente](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_patientbeddata.png)

## Análise preliminar

Se trouxermos esses dados para o Tableau Desktop, poderemos criar um gráfico de Gantt para mostrar quando os pacientes estão nas camas.

![Gráfico de Gantt no Tableau Desktop do conjunto de dados de cama do paciente](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_originaldatagantt.png)

Isso é útil visualmentePodemos ver que há apenas pequenas lacunas em uso para as camas A e B, mas a cama C é pouco utilizada.O paciente da cama D não tem horário de saída, mas pudemos abordar essa questão com alguns cálculos.Isso nos da uma visão geral de como as camas são usadas.

Contudo, e se quiséssemos contas as horas que uma cama ficou vazia?Ou comparar o tempo de cama aberto antes e depois que uma nova política foi implementada?Não há uma maneira fácil de fazer isso com o jeito que os dados estão estruturados no momento.

## Estrutura de dados desejada

Ao criar alguns conjuntos de dados muito básicos e combiná-los no Tableau Prep, poderemos modificar esse conjunto de dados em um formulário que permitirá executar uma análise mais detalhada e criar visualizações ainda mais úteis.

Antes de irmos para o Tableau Prep, vamos dar um passo atrás e pensar sobre o que precisamos criar para responder a pergunta “Quantas horas cada cama ficou vazia?”

Precisamos ser capaz de olhar cada cama para cada horário e saber se tinha ou não um paciente nela.No momento, os dados são exclusivamente de quando o paciente estava na cama; não fornecemos informações ao Tableau sobre as horas _vazias_.

Para criar essa matriz completa de todas as camas e todos os horários, criaremos dois conjuntos de dados novos.Um é apenas uma lista de camas (A, B, C, D), o outro é uma lista de horários (1, 2, 3, …, 23, 24).Ao executar uma união de colunas cruzada (unindo cada linha no outro conjunto de dados) terminaremos com todas as combinações possíveis de camas e horários.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">O conjunto de dados <b>Beds.xlsx</b> tem esta aparência:</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">O conjunto de dados <b>Hours.xlsx</b> tem esta aparência:</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">E os resultados da união cruzada têm esta aparência:&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_tutorial_hb_bedsdata.png" alt="Visualização do conjunto de dados de Camas"></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_tutorial_hb_hoursdata.png" alt="Visualização do conjunto de dados de Horas"></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1"><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_tutorial_hb_bedhourmatrix.png" alt="Visualização dos dados da matriz Cama-Hora"></td></tr></tbody></table>

Em seguida, traremos a informações das **Camas com pacientes**, rotulando cada combinação de cama e horário como tendo ou não um paciente específico.terminaremos com um conjunto de dados que tem uma linha para cada cama - horário, e se um paciente estava na cama, além de seu número e horários de entrada e saída.Os valores nulos indicam que a cama estava desocupada.

![Visualização dos dados da matriz Cama-Hora-Paciente](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_bedhourpatientmatrix.png)

Com os dados nesta estrutura, podemos executar análises dessa forma, o que permite investigar camas desocupadas tão fácil quanto camas com pacientes.

![Painel de dados em forma mostrando o uso da cama por hora e paciente](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_shapeddatadashboard.png)

## Reestruturação dos dados

Como fazemos isso com o Tableau Prep?Criaremos o fluxo em duas partes, primeiro criando a matriz Horários das camas, em seguida combinando-a com os dados das Camas com paciente.Certifique-se de que baixou todos os três arquivos Excel (**Beds.xlsx**, **Hours.xlsx** e **Patient Beds.xlsx**) para prosseguir.

### Matriz de Horários das camas

Primeiro, vamos conectar ao arquivo **Beds.xls**.

1. Abra o Tableau Prep.
2. Na tela inicial, selecione Conectar a dados.
3. No painel Conexões, selecione Microsoft Excel.Navegue até onde salvou o **Beds.xls** e selecione Abrir.
4. A planilha Camas deverá ser trazida automaticamente para o painel Fluxo.

**Dica**: para obter mais informações sobre como se conectar a dados, consulte [Conectar a dados](https://help.tableau.com/current/prep/pt-br/prep_connect.htm).

Em seguida, vamos criar um campo que podemos usar para fazer a união de colunas cruzada com o conjunto de dados **Horários**.Adicionaremos um cálculo que é simplesmente o valor **1**.

1. No painel Fluxo, selecione Camas e selecione Etapa de limpeza.
2. Com a etapa de Limpeza recém-adicionada, o painel Perfil será exibido.Selecione Criar campo calculado na barra de ferramentas.
3. Nomeie o campo **União de colunas cruzada** e insira o valor **1**.
4. A Grade de dados deverá atualizar para mostrar o estado atual dos dados.
    
    ![Uma tabela que exibe o resultado de uma união cruzada.](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_crossjoinresults.png "Visual da grade de dados com colunas para União de colunas cruzada e Cama")

Agora repetiremos o processo com o conjunto de dados Horários.

Expandir para direções

1. No painel Conexões, selecione o botão Adicionar conexão ![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png) para adicionar outra conexão de dados.
2. Escolha Microsoft Excel, selecione o arquivo **Hours.xlsx** e clique em Abrir.
3. No painel Fluxo, selecione Horas e Etapa de limpeza para adicioná-lo ao fluxo.
4. Na barra de ferramentas do painel Perfil, crie um campo calculado chamado **União de colunas cruzada** e insira o valor **1**.
    
    ![Uma tabela que exibe o resultado de uma união cruzada.](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_crossjoinresults2.png "Visual da grade de dados com colunas para União de colunas cruzada e Horário")

Ambos os conjuntos de dados agora possuem um campo compartilhado, **União de colunas cruzada**, e podem ser unidos.

1. Una as duas etapas de limpeza ao arrastar **Limpeza 2** para **Limpeza 1** e soltar na opção Unir colunas.
    
    ![O painel de fluxo mostrando a área para soltar de União de colunas quando a Limpeza 2 é arrastado para Limpeza 1](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_clean1joinclean2.png)
2. No Perfil de união de colunas abaixo, as configurações da união deverão ser preenchidas automaticamente.
    
    - Como nomeamos ambos os campos como **União de colunas cruzada**, o Tableau Prep as identifica automaticamente como o campo compartilhado e cria as Cláusulas de união de colunas aplicadas adequadas.
    - O Tipo de união de colunas padrão é interno, que é o que queremos.
    - Essa união de colunas corresponderá todas as linha de **Camas** com todas as linhas de **Horários**, como visto na Grade de dados.
    
    ![O painel do Perfil de união de colunas com vários elementos chamados para corresponder à lista acima](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_join1profile.png)
    
    A. Cláusulas de união de colunas
    
    B. Tipo de união de colunas
    
    C. Resultado da grade de dados

**Dica**: para obter mais informações sobre uniões de colunas, consulte [Unir colunas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm#Join).

Não precisamos mais dos campos de **União de colunas cruzada**, então podemos removê-los.

1. No painel Fluxo, selecione **União de colunas 1**, selecione o ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e adicione uma etapa de limpeza.
2. Selecione os campos **União de colunas cruzada-1** e **União de colunas cruzada** e, em seguida, Remover campos.
3. Clique duas vezes no rótulo **Limpeza 3** e renomeie essa etapa como **Matriz de Horários das camas**.

Agora temos o conjunto de dados Matriz Horários das camas que contém todas as camas e horários. Dessa forma concluímos a primeira parte da criação de nosso conjunto de dados.

### Uso da cama pelo paciente

A segunda parte traz o uso da cama pelo paciente.Para começar, nos conectaremos aos dados.

1. No painel Conexões, selecione o botão Adicionar conexão ![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png) para adicionar outra conexão de dados.
2. Escolha Microsoft Excel, selecione o arquivo **Patient Beds.xlsx** e selecione Abrir.
3. No painel Fluxo, selecione **Leitos de pacientes** e Etapa de limpeza sugerida para adicioná-la ao fluxo.

Como o arquivo Matriz Horários das camas é baseado na _hora_ mas Camas com paciente é baseado na _horário real_, precisamos tirar o horário de entrada e saída das Camas com paciente.Além disso, para o horário de saída, queremos garantir que se um paciente ainda estiver na cama no final do dia (meia-noite, hora 24) nós indicaremos que a cama está ocupada, mesmo que não tenha horário de saída no conjunto de dados.Adicionaremos um campo calculado nessa nova etapa.

1. Na barra de ferramentas, clique em Criar campo calculado.
2. Nomeie o campo como **Hora de chegada**.Para o cálculo, insira `DATEPART('hour',[Start Time])`.
3. Isso pega o horário da hora de chegada e o retira.Sendo assim, "1/1/18 9:35 AM” se torna apenas "9".
4. Crie outro campo calculado chamado **Hora de saída**.Para o cálculo, insira `IFNULL(DATEPART('hour',[End Time]), 24)`.

A parte `DATEPART` pega o horário da hora de saída.A parte `IFNULL` atribuirá uma hora de saída de 24 (meia-noite) a qualquer hora de saída ausente.

Agora estamos prontos para unir colunas do uso das camas por paciente à **Matriz de Horários das camas**.Isso é uma união de colunas pouco mais complexa que a que fizemos anteriormente.Uma união de colunas interna retornaria apenas valores presentes nos dois conjuntos de dados.Como queremos nos certificar de manter todos as faixas cama - horário, independente se tinha ou não um paciente na cama, precisaremos fazer uma união de colunas à esquerda.Isso resultará em muitos nulos, mas é o mais adequado.

Também precisaremos corresponder quando uma faixa cama - horário estiver ocupada por um paciente (ou pacientes).Portanto, além de corresponder a cama na qual o paciente está, precisamos considerar a hora.O conjunto de dados Matriz Horários das camas ó possui um campo **Horário**, e o conjunto de dados **Camas com pacientes** possui **Hora de chegada** e **Hora de saída**.Usaremos uma lógica básica para determinar se um paciente deveria estar atribuído a uma determinada faixa cama - horário: _um paciente consta em uma cama se a hora de chegada for menor ou igual (<=) à faixa cama - horário E a hora de saída for maior ou igual (>=) à faixa cama - horário._

Sendo assim, são necessárias três cláusulas de união de colunas para corresponder adequadamente esses dois conjuntos de dados.

1. Una as colunas da etapa **Limpeza 3** à etapa **Matriz de Horários das camas**.
2. Na área Cláusulas de união de colunas aplicadas, o padrão deve ser **Horário** = **Hora de saída**.Selecione a cláusula de união de colunas para alterar o operador de "**\=**" para "**<=**".
    
    ![Campos com operadores de união de colunas.](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_joinoperator.png "Visual da alteração do operador de união de colunas")
3. Selecione o ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addvalueicon.png) no canto superior direito da área Cláusulas de união de colunas aplicadas para adicionar outra cláusula de união.Defina como **Hora >= Hora de chegada.**Adicione uma terceira cláusula de união de colunas para **Cama = Cama de hospital**.
4. Na seção Tipo de união de colunas, selecione a área não sombreada do gráfico, próximo a **Matriz de Horários das camas** para alterar o tipo de união para uma união **à esquerda**.
    
    ![O painel de perfil de união de coluna para União de coluna 2 mostrando a configuração correta](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_join2.png)

**Observação**: se você arrastar **Matriz de Horários das camas** para **Limpeza 3** em vez do contrário, os resultados esperados podem ser obtidos usando uma união de colunas à direita em vez de à esquerda.A ordem para arrastar as etapas é importante para a orientação da união de colunas.As cláusulas de união de colunas também estarão na ordem contrária, certifique-se de preservar a lógica correta de comparação dos horários.

Nossos dados agora estão unidos, mas devemos limpar alguns artefatos da união de colunas e certificar de que os campos estão organizados.Não precisamos mais da **Hora de chagada** e **Hora de saída**.**Cama de hospital** e **Cama** também são redundantes.Finalmente, um valor nulo no campo **Paciente** significa que a cama está desocupada.

1. No painel Fluxo, adicione uma etapa de limpeza para que possamos organizar os dados da união.
2. Ctrl+clique (Command+clique no Mac) para selecionar vários campos **Hora de saída**, **Hora de chagada** e **Cama de hospital** e selecione Remover campos na barra de ferramentas.
3. No cartão de perfil do campo **Paciente**, clique duas vezes no valor **nulo** e digite **Desocupado**.

Agora temos uma estrutura de dados com uma linha para cada cama - horário; se houver um paciente na cama durante esse horário, também teremos as informações do paciente.Tudo que resta a fazer é adicionar uma etapa de saída e gerar o conjunto de dados.

1. No painel Fluxo, selecione **Limpeza 4**, selecione o ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e adicione uma etapa de Saída.
2. No painel Saída, altere o Tipo de saída para .csv e selecione Procurar.
3. Insira **Matriz de Horários das camas com paciente** para o nome e selecione o local desejado antes de selecionar Aceitar para salvar.
4. Selecione o botão Executar fluxo na parte inferior do painel para gerar a saída.Selecione Concluído na caixa de diálogo do status para fechá-la.

**Dica**: para obter mais informações sobre as saídas e a execução de um fluxo, consulte [Salvar e compartilhar seu trabalho](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm#Export).

O fluxo final deve ter esta aparência:

![O painel de fluxo com todas as etapas concluídas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_finalflow.png)

## Análise em Tableau Desktop

Para instalar o Tableau Desktop antes de continuar com este tutorial, é possível baixar o Tableau Desktop Free Edition.

Agora que temos o conjunto de dados na estrutura desejada, podemos executar uma análise mais detalhada que com os dados originais.

1. Abra o Tableau Desktop.No painel Conectar, selecione Arquivo de texto, navegue até o arquivo **Bed Hour Patient Matrix.csv** e selecione Abrir.
2. Na guia Fonte de dados, os dados deverão aparecer na tela por padrão.Navegue até **Planilha 1**.
3. No painel Dados, arraste **Horário** acima da linha separando Medidas e Dimensões para tornar uma dimensão discreta.
    
    ![Arraste um campo Medida para a seção Dimensão para convertê-lo em uma dimensão.](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hospitalbeds_dimmeasure.png)
4. Arraste **Cama** para a divisória Linhas e **Horário** para a divisória Colunas.
5. Arraste **Paciente** para a divisória Cor.

![Exibição básica de dados em forma no Tableau Desktop mostrando o uso da cama por hora](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_desktopbasic.png)

A formatação é opcional, mas pode ajudar na leitura do visual.

1. Selecione a divisória Cor e Editar cores.
2. Na área à esquerda, selecione **Desocupado**.No menu suspenso à direita, selecione a paleta de cores Seattle Grays.
3. Selecione o quarto cinza mais claro e clique em OK.
4. Selecione a divisória Cor novamente e clique no menu suspenso Borda.Selecione a segunda opção de cinza mais à direita.
5. Na barra de ferramentas, no menu suspenso Tamanho, altere de Padrão para Ajustar à altura.
    
    ![Imagem da localização do menu suspenso de tamanho na barra de ferramentas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_desktopfitwidth.png)
6. Selecione o menu Formatar e Bordas.
7. Em Divisória de linha, selecione o menu suspenso Painel e escolha um cinza bem claro.
8. Ajuste o controle deslizante de Nível para a segunda marca de escala.
9. Repita na Divisória e coluna.Defina a cor do Painel como um cinza claro e o Nível para a segunda marca.
    
    ![Um trecho mostrando o painel de formato com as configurações corretas para as bordas](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_desktopborders.png)
10. Clique duas vezes na guia da planilha na parte inferior e renomeie como **Uso da cama por hora**.

Essa exibição permite ver rapidamente quando determinada cama estava ocupada ou disponível.

![Uma exibição mostrando o uso da cama por hora](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_desktopbeduse.png)

Mas podemos ir além e contar o número de horas cada capa esteve desocupada.

1. Selecione o ícone da nova guia da planilha ![Ícone Nova planilha.](/tableau/current/pt-br/prep/pt-br/Img/newsheet.png) na parte inferior para abrir uma planilha em branco.
2. Arraste **Paciente** para Linhas.
3. Arraste **Horário** para Colunas.Clique com o botão direito do mouse na pílula de Horário para abrir o menu.Selecione Medida \> Contagem.
4. Arraste outra cópia do campo **Paciente** do painel Dados para a divisória Cor.
5. Clique com o botão direito do mouse no eixo e selecione Editar eixo.Altere o título para **Horas** e feche a caixa de diálogo.
6. Renomeie a guia da planilha **Horários das camas por paciente.**

![Uma exibição mostrando as horas de cama por paciente](/tableau/current/pt-br/prep/pt-br/Img/prep_tutorial_hb_desktoppatientbeds.png)

Essa exibição permite identificar quantas horas de cama desocupada tivemos, algo que não poderíamos fazer com o conjunto de dados original.Quais outros gráficos ou painéis você pode criar? Tente agora que seus dados estão na estrutura correta.  

## Resumo e recursos

Para criar esta estrutura de dados usando o Tableau Prep, precisamos executar as seguintes ações:

1. Crie um conjunto de dados para cada aspecto que queremos analisar, neste caso **Camas** e **Horas**.
2. Faça uma união de colunas cruzada desses conjuntos de dados para criar um conjunto de dados **Matriz de Horários das camas** com cada combinação possível de camas e horas.
3. Una as colunas dos dados **Matriz de Horários das camas** aos dados **Cama com paciente**, certificando-se de que a união de colunas mantenha as faixas cama - horário e as cláusulas da união de colunas correspondam adequadamente os dados de cama com paciente às faixas cama - horário.

Usamos os cálculos a seguir para criar campos aos quais poderíamos unir as colunas.O segundo e o terceiro pegas as informações de horário dos campos de data e hora originais.

- **União de colunas cruzada** = `1`
    - Isso atribui o valor 1 a todas as linhas
- **Hora de chegada** = `DATEPART('hour',[Start Time])`
    - Isso pega o horário da hora de chegada e o retira.Sendo assim, "1/1/18 9:35 AM” se torna apenas "9".
- **Hora de saída** = `IFNULL(DATEPART('hour',[End Time]), 24)`
    - Poderíamos usar `DATEPART('hour',[End Time])`, como fizemos com **Hora de chegada**.Isso pega o horário da hora de saída e o retira.Sendo assim, "1/1/18 4:34 PM” se torna apenas "4".
    - Mas queremos indicar que a cama com paciente que ainda está ocupada (sem hora de saída) está em uso, não vazia.Para isso, atribuiremos uma hora de saída de 24 (meia-noite) a qualquer hora de saída ausente usando a função `IFNULL`.Se o primeiro argumento `DATEPART('hour',[End Time])` for nulo, o cálculo retornará "24".

**Observação**: quer verificar seu trabalho?Baixe o arquivo de fluxo em pacote do Tableau Prep ([Hospital Beds.tflx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.tflx)) e o arquivo de pasta de trabalho em pacote do Tableau Desktop ([Hospital Beds.twbx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.twbx)).

**Recursos**: precisa de mais treinamento?Faça um curso de [treinamento presencial](https://www.tableau.com/pt-br/learn/classroom/prep).Está curioso sobre os recursos compatíveis?Veja os outros tópicos na Ajuda online do Tableau Prep.Procurando recursos adicionais?O post [Domine o Tableau Prep com essa lista de recursos de aprendizado](https://www.tableau.com/pt-br/about/blog/2018/7/master-tableau-prep-list-learning-resources-92064) no blog é para você.