---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 845e6c7f18c46c6eaa87f818481b55575f5a8778abcc5a5a47d86c7f38d9f899
title: Utilização dos servidores Web Map Service (WMS)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00f5d70a396dde5d04d6164ebd49ef5da70ae99e92f67a056fd6b59a28298bf4
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Utilização dos servidores Web Map Service (WMS)

No Tableau Desktop, é possível conectar-se aos mapas dos servidores com o protocolo do Web Map Service (WMS). O WMS é um protocolo padrão para solicitação e recebimento de imagens com referência geográfica.

É possível se conectar a qualquer servidor WMS compatível com os padrões WMS 1.0.0, 1.1.0 ou 1.1.1.

## Conectar a um servidor WMS

1. No Tableau Desktop, selecione Mapas > Mapas em segundo plano > Servidores WMS.
2. Na caixa de diálogo Adicionar servidores WMS, digite a URL do servidor ao qual você deseja se conectar no Tableau e, em seguida, clique em OK.

![Caixa de diálogo Adicionar servidores WMS com um campo vazio para a URL do servidor.](/tableau/current/pt-br/public/desktop/pt-br/Img/map_mapsources_wms1.png)

Você pode adicionar quantos servidores de mapa desejar a uma pasta de trabalho. Cada servidor WMS que você adiciona aparece como um mapa em segundo plano no menu **Mapas em segundo plano**.

### Salvar um servidor WMS como uma fonte de mapa do Tableau

Após adicionar um servidor WMS à sua pasta de trabalho, ele será salvo com a pasta de trabalho e disponibilizado para qualquer pessoa com a qual você a compartilha. Você também pode salvar um servidor WMS como uma Fonte de mapa do Tableau (.tms) que pode ser compartilhada com outras pessoas, de modo que elas possam rapidamente conectarem-se e usá-la nas suas próprias pastas de trabalho.

Para obter mais informações sobre como salvar um mapa como fonte de mapa do Tableau, consulte [Salvar uma fonte de mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_export.htm).

## Usar um mapa em segundo plano WMS

Depois de se conectar a um servidor WMS, você pode criar uma visualização de mapa usando o mapa em segundo plano WMS criado pelo Tableau.

**Para criar uma visualização de mapa usando um servidor WMS:**

1. Tableau DesktopNo , selecione Mapa > Mapas em segundo plano e, em seguida, selecione um mapa WMS em segundo plano para ser usado na visualização.
    
    ![Menu do mapa expandido com mapas de fundo e GeoServer Web Map Service selecionado.](/tableau/current/pt-br/public/desktop/pt-br/Img/map_mapsources_wms4.png)
2. Adicionar um campo geográfico à exibição.
    
    Para obter mais informações, consulte [Mapeamento de conceitos no Tableau](https://help.tableau.com/current/public/desktop/pt-br/maps_build.htm).
    
    ![Dois campos geográficos (país e estado) adicionados a uma exibição de um mapa dos EUA.](/tableau/current/pt-br/public/desktop/pt-br/Img/map_mapsources_wms5.png)
3. Selecione Mapa > Camadas de mapa e, em seguida, selecione as camadas do mapa que você deseja mostrar na visualização.
    
    Para obter mais informações, consulte [Personalizar a aparência do seu mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_options.htm).
    
    ![Lista de camadas de mapa que podem ser aplicadas a uma exibição.](/tableau/current/pt-br/public/desktop/pt-br/Img/map_mapsources_wms6.png)

## Considerações de desempenho

O conteúdo, a velocidade e o desempenho de um servidor WMS são dependentes da rede e do provedor de WMS. Se a sua conexão com a Internet é interrompida ou você trabalha com um firewall restritivo, é possível usar o mapa offline em segundo plano instalado no Tableau Desktop para evitar qualquer problema de desempenho enquanto cria a sua visualização de mapa. Você pode voltar de novo para o seu servidor WMS a qualquer momento.

**Observação:** com os mapas offline em segundo plano, é possível acessar somente quatro níveis de ampliar/reduzir. Para obter mais informações, consulte [Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm).

## Sistemas de referência espacial aceitos

O Tableau é automaticamente compatível com a lista a seguir de códigos dos Sistemas de referência espaciais (SRS) / Grupo de pesquisa de petróleo eurppeu (EPSG). Os servidores WMS devem aceitar, no mínimo, um dos sistemas de referência espaciais a seguir, para que haja compatibilidade com os recursos de mapeamento do Tableau.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Códigos SRS/EPSG aceitos no Tableau:</b></p></td></tr><tr><td><p>3857 - WGS 84 / Pseudo-Mercator [DEFAULT]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - Dado desconhecido baseado no GRS 80 elipsoide</p><p>4023 - MOLDREF99</p><p>4030 - Dado desconhecido baseado no WGS 84 elipsoide</p><p>4031 - Dado desconhecido baseado no GEM 10C elipsoide</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Iémen NGN96</p><p>4166 - 1995 coreano</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - Antártico australiano</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritânia 1999</p><p>4737 - Coreia 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Eslovênia 1996</p><p>102100 - WGS 84 Web Mercator (Esfera auxiliar)</p></td></tr></tbody></table>

## Consulte também:

[Usar mapas do Mapbox](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_mapbox.htm)

[Salvar uma fonte de mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_export.htm)

[Importar uma fonte de mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources_import.htm)

[Selecionar mapas em segundo plano](https://help.tableau.com/current/public/desktop/pt-br/maps_mapsources.htm)

[Personalizar a aparência do seu mapa](https://help.tableau.com/current/public/desktop/pt-br/maps_options.htm)