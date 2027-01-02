---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db17c3c1c163387c2b178b5419d5e35f56c2443ec891aabc14918bbd954ca4a2
title: Selecionar mapas em segundo plano
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f432d5e27f2668b50aa3a65ef5671212a5d930c3ab45b445ffecc27ff03fd11f
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Selecionar mapas em segundo plano

O Tableau vem instalado com um conjunto de mapas de segundo plano que você pode acessar para criar exibições de mapas.

Por padrão, os mapas do Tableau aparecem com Luz em segundo plano fornecida pelos mapas Mapbox.

Os oito mapas em segundo plano instalados com o Tableau estão descritos nesta tabela.

| Mapa em segundo plano | Descrição |
| --- | --- |
| Claro | Um mapa sutil que enfatiza as marcas ao mesmo tempo em que fornece contexto geográfico. Todas as áreas sem dados aparecem em branco ou cinza claro. |
| Normal | Um mapa de uso geral semelhante ao de Luz. Áreas terrestres sem dados aparecem em branco ou cinza claro, e corpos d'água aparecem em azul claro. |
| Escuro | Um mapa sutil que enfatiza as marcas ao mesmo tempo em que fornece contexto geográfico. O inverso do mapa de luz; áreas sem dados aparecem em preto ou cinza escuro. |
| Rua | Um mapa de uso geral que inclui as principais redes rodoviárias e de trânsito. |
| Áreas externas | Um mapa de uso geral que inclui terrenos e características naturais, como corpos d'água e parques. |
| Satélite | Um mapa estilizado com imagens de satélite globais. |
| Off-line | Um mapa que você pode usar mesmo sem estar conectado à internet. Este mapa de segundo plano armazena as imagens que formam o mapa em um cache na máquina para melhor desempenho e acesso off-line. Para obter mais informações, consulte a seção de mapas off-line. |
| Nenhum | Uma visualização que exibe dados entre latitude e longitude em um tipo de visualização diferente de um mapa. |

## Altere o mapa em segundo plano:

No Tableau Selecione Mapa \> Mapas em segundo plano e em seguida, selecione o mapa em segundo plano que deseja usar.

## Alterar seu mapa em segundo plano padrão no Tableau Desktop (recurso obsoleto)

> [!WARNING]
> 
> **Observação:** alterar seu mapa em segundo plano é um recurso legado que funciona apenas com mapas WMS no Tableau Desktop. Não recomendamos usar esse recurso.

Você pode escolher definir seu mapa em segundo plano padrão como um Web Map Service (WMS) ou um mapa offline. Para saber mais sobre como usar um mapa WMS, consulte [Use servidores de Web Map Service (WMS)](https://help.tableau.com/current/pro/desktop/pt-br/maps_mapsources_wms.htm).

Para especificar um mapa em segundo plano padrão:

1. No Tableau Desktop, selecione Mapas > Mapas em segundo plano > Adicionar Mapa WMP... ou Offline.
2. Selecione Mapa > Mapa em segundo plano > Definir como padrão para definir o mapa em segundo plano selecionado como padrão.

O mapa em segundo plano é automaticamente salvo como uma Fonte de mapa do Tableau (.tms) Arquivo e colocado na pasta Mapsources do Meu

Repositório do Tableau. Ele, agora, é o mapa em segundo plano padrão para todas as novas planilhas.

## Usar o mapa em segundo plano offline

Você pode criar e inspecionar dados em uma visualização de mapa off-line usando o mapa em segundo plano off-line fornecido com o Tableau Desktop.

**Para usar o mapa em segundo plano offline:**

- No Tableau, selecione Mapa \> Mapas em segundo plano > Off-line

**Observação**: o mapa de fundo off-line usa imagens de mapas armazenadas na máquina. É possível encontrar as imagens nestes locais:

- No Windows: `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- No Mac: `//Applications/<Tableau Version>.app/Contents/install/local/maps`

No entanto, há várias ações que exigem que o Tableau recupere uma imagem de mapa que não está armazenada. Se a nova imagem de mapa não será armazenada na máquina, não será possível carregar o mapa até que o mapa on-line fornecido com o Tableau seja reconectado.

Pode ser necessário se reconectar ao mapa on-line, caso deseje fazer um ou mais dos seguintes procedimentos:

- Ativar ou desativar camadas – se você decidir ativar uma camada que não está armazenada em cache, o Tableau precisará conectar-se para recuperar as informações necessárias.
- Ampliar/reduzir – ampliar ou reduzir um mapa exige imagens de mapa diferentes. Se as imagens no nível de zoom especificado não constarem no cache, o Tableau precisará recuperar os mapas atualizados.
- Fazer uma panorâmica – fazer uma panorâmica exige, por vezes, novas imagens de mapa. Se você estiver trabalhando offline e não tiver as imagens de mapa necessárias e as legendas armazenadas em cache, as novas imagens e legendas atualizada, não serão carregadas.

**Para reconectar-se ao mapa do Tableau:**

- No Tableau Desktop, selecione Mapa > Mapas em segundo plano > Tableau

Observação: se definir um mapa para off-line e, em seguida, publicar a pasta de trabalho, a pasta de trabalho publicada ainda usará os mapas off-line e armazenados, com todas as funcionalidades e limitações dos mapas off-line mencionadas anteriormente.