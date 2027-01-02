---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48f7c0d3d75f7e66c89aa057ad9d94416edfdb75c8599a409d04a3b91fa6169d
title: Analisar marcas em um mapa com a ferramenta Tempo de condução
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_drivetime.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_drivetime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb05aad628f1964594009d07d482125f52eaff1ce74c92a2fd20c0ad3f4aa637
description: Use the Drive Time selection tool to select map marks based on travel time.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Analisar marcas em um mapa com a ferramenta Tempo de condução

A partir Tableau versão 2026.2, você pode usar a ferramenta de seleção Tempo de condução para selecionar marcas em um mapa com base no tempo de viagem a partir de um ponto. Quando você clica e arrasta no mapa, o Tableau cria um limite de tempo de condução que seleciona todas as marcas dentro do tempo de condução especificado.

## Quando usar a ferramenta de seleção Tempo de condução

A ferramenta de seleção de tempo de condução funciona com visualizações de mapa que contêm:

- Coordenadas geográficas como latitude e longitude.
- Marcas baseadas em localização.
- Camadas de mapa padrão.

Esta ferramenta é útil quando você deseja:

- Analisar os locais dentro de um tempo de deslocamento específico.
- Entender a cobertura da sua área de serviço.
- Planejar territórios de vendas com base em quanto tempo leva para dirigir até lá.
- Analisar sites de varejo com base nas distâncias de condução locais.

Lembre-se das seguintes questões ao usar a ferramenta:

- **Prazo:** o tempo máximo de viagem é de 60 minutos. Por isso, use a ferramenta em um nível de zoom que mostre uma cidade, em vez de um estado ou país inteiro.
- **Redes viárias**: a ferramenta funciona melhor com um ambiente construído com estradas. Para verificar se existem estradas na sua área de dados, ative as ruas em suas camadas de mapa em segundo plano.
- **Internet necessária**: você deve ter uma conexão ativa com a Internet para calcular os limites de condução.

### Como a ferramenta de seleção Tempo de condução se compara a outras ferramentas de seleção

O benefício exclusivo a ferramenta de seleção Tempo de condução é que ela engloba redes viárias reais, ruas de mão única e restrições de rodovias. Isso fornece uma visão mais realista da acessibilidade de viagem do que uma ferramenta de círculo padrão.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ferramenta de seleção</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Retângulo</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Radial</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Laço</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tempo de condução</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Forma</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Retângulo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Círculo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Caminho da formato livre</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Polígono de tempo de unidade</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Base</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Limite visual</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Distância em linha reta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Limite visual</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tempo de viagem e roteamento</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rede necessária</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyB-Column1-Body1">Estende-se além da exibição</th><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Não</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sim</td></tr></tbody></table>

Assim como a ferramenta Radial, a ferramenta de seleção Tempo de condução pode selecionar marcas que vão além da visualização de mapa atual. Não é necessário reduzir o zoom para capturar marcas distantes. Se a rede rodoviária levar o limite além da visualização de tela, essas marcas ocultas permanecerão selecionadas.

## Como usar a seleção Tempo de condução

### Etapa um: ativar a ferramenta de seleção

Você pode ativar a seleção Tempo de Condução de duas maneiras:

- **Na barra de ferramentas:** na barra de ferramentas do mapa, selecione o ícone de seleção Tempo de condução. ![Ícone de Tempo de condução](/tableau/current/pt-br/public/desktop/pt-br/Img/Maps_iso_icon.png) Essa ferramenta aparece ao lado das ferramentas de seleção Retangular, Radial e Laço.
- Atalho de teclado: pressione T.

### Etapa dois: selecione uma área no mapa

- **Seleção única:** clique e segure seu ponto de partida no mapa e arraste para fora para expandir o limite de tempo de condução. Quanto mais você arrasta, maior a área de tempo de condução. Solte o botão do mouse para concluir. O Tableau seleciona todas as marcas dentro do limite.
- **Seleção múltipla**: para adicionar a uma seleção existente, mantenha pressionada a tecla Ctrl (Windows) ou Cmd (Mac) enquanto arrasta.
- **Desmarcar uma seleção**: selecione uma área em branco no mapa ou alterne para uma ferramenta de seleção diferente para selecionar um novo conjunto de marcas.

Ao trabalhar com a ferramenta, você notará as seguintes dicas comportamentais:

- O cursor muda de forma para mostrar que você está no modo de seleção de Tempo de condução.
- Uma linha de limite colorida exibe a área de tempo de condução à medida que você arrasta.
- O limite é atualizado dinamicamente em tempo real para mostrar cálculos intermediários enquanto você ajusta a distância de arrasto.  
      
    ![Seleção de marca de tempo de condução em ação.](/tableau/current/pt-br/public/desktop/pt-br/Img/maps_iso_demo.gif)

Calculando quantas estações de carregamento de nível 3 para veículos elétricos existem a 10 minutos de carro do centro de Seattle.

### Solucionar problemas da seleção Tempo de condução

Recebi uma mensagem dizendo que precisava de acesso à rede para a seleção do Tempo de condução

A seleção do Tempo de condução depende de serviços de roteamento de mapa em tempo real para calcular limites precisos. Se você perder o acesso à rede, o ícone da ferramenta ficará cinza e inativo. O Tableau exibe a mensagem: “Acesso à rede necessário para a seleção do Tempo de condução”. Se você encontrar esse problema, verifique sua conexão com a Internet ou verifique com o administrador se o firewall da rede permite acessar Mapbox e APIs de mapa necessárias.

O ícone está cinza ou inativo

Verifique se sua conexão com a Internet está ativa. Verifique se os firewalls de rede permitem que o tráfego mapeie os serviços de roteamento.

O limite da seleção parece desigual ou assimétrico

Os cálculos do Tempo de condução dependem dos sistemas rodoviários do mundo real. Ruas de mão única, rodovias, restrições de curva e layouts de estradas locais moldam o limite final.

Nenhuma marca está selecionada

Verifique se o seu mapa contém marcas ativas dentro da área de limite e se os dados subjacentes incluem coordenadas geográficas válidas. Você também pode tentar arrastar o cursor mais para fora para expandir o raio do Tempo de condução.

O atalho de teclado não está iniciando a ferramenta Tempo de condução

Às vezes, o atalho de teclado pode não funcionar conforme o esperado. Se o atalho falhar, selecione o ícone diretamente na barra de ferramentas do mapa.