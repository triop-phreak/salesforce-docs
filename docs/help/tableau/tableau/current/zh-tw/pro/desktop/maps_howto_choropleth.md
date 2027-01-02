---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f10b2c75d8b68eaab587e9b0594b2beb54a662258ed8852cb8ff409df3a45401
title: 在 Tableau 中建立顯示比例或彙總資料的地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdc5f019a7da296c350e5f4ee9ce9758299bc13b2cc28de195701ba9848e5cfa
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau 中建立顯示比例或彙總資料的地圖

您可以在 Tableau Desktop 中建立顯示比例或彙總資料的地圖，如以下範例所述。這些類型的地圖稱為面量圖或填充地圖。

面量圖最適合顯示多邊形的比例或彙總資料。這些多邊形可能是縣、區域、市/縣，或者是可以在 Tableau 中進行地理編碼的任何地區或區域。它們甚至可以是在 Tableau 中建立的自訂領域。有關詳情，請參閱[在地圖上建立領地](https://help.tableau.com/current/pro/desktop/zh-tw/maps_custom_territories.htm)。

![面量圖](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps1.png)

注意：使用彙總資料時，要小心使用計數。計數通常與區域的大小或人口有關。例如，在人數較多的地區，您的銷售額可能較高。

本主題使用範例說明如何建立面量圖。請按照本主題中的範例瞭解如何設定資料來源組建點面量圖的檢視。

## 您的資料來源

若要建立面量圖，您的資料來源應包括以下類型的資訊：

- 定量或定性值。
- 位置名稱（如果能被 Tableau 識別）或自訂多邊形。有關詳情，請參閱[依據空間檔案建立 Tableau 地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_shapefiles.htm)。

下表是 countyObesity + (Obesity\_State\_County) 資料來源的一個片段，它包含在 Tableau Public 上的[在 Tableau 中的建立面量圖範例工作簿](https://public.tableau.com/views/CreateChoroplethMapsinTableauTableauExampleWorkbook/County_Obesity_Map?:embed=y&:display_count=yes)中。它包含 \[State\] （市/縣）、 \[County\] （縣）和 \[Obesity Percent - 2012\] （肥胖百分比 - 2012 年）欄。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>State（州/縣/市）</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>郡/縣</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Obesity Percent - 2012（肥胖百分比 - 2012 年）</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">阿拉巴馬州</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autauga County（奧陶葛縣）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30.9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">阿拉巴馬州</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Baldwin County（鮑德溫縣）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26.7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">阿拉巴馬州</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Barbour County（巴伯爾縣）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">阿拉巴馬州</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bibb County（比伯縣）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">阿拉巴馬州</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Blount County（布朗特縣）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">阿拉巴馬州</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bullock County（布洛克縣）</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44.5000</td></tr></tbody></table>

## 基本機圖組件：

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>欄架</b>：</td><td><i>經度</i>（連續度量，指派的經度地理角色）</td></tr><tr><td><b>資料列架</b>：</td><td><i>緯度</i>（連續度量，指派的緯度地理角色）</td></tr><tr><td><b>詳細資料</b>：</td><td>一個或多個<i>地理單元</i>（已指派具有地理角色的維度）</td></tr><tr><td><b>色彩</b>：</td><td><i>度量</i>或<i>維度</i></td></tr><tr><td><b>標記類型</b>：</td><td><i>[自動] </i>或 [<i>地圖]</i></td></tr></tbody></table>

## 組建地圖檢視

若要按照此範例執行操作，請從 Tableau Public 中下載 [\[在 Tableau 中建立面量圖\] 範例工作簿](https://public.tableau.com/views/CreateChoroplethMapsinTableauTableauExampleWorkbook/County_Obesity_Map?:embed=y&:display_count=yes)，然後在 Tableau Desktop 中將其開啟。

1. 開啟新工作表。
2. 在**「資料」**窗格中，在「州、省」資料夾下按兩下**「州」**。
    
    \[State\] （市/縣）會新增到 \[標記\] 卡上的 \[詳細資料\] 中， \[經度\] 和 \[緯度\] 會新增到 \[欄\] 和 \[列\] 架中。系統會使用資料來源中每個市/縣的資料點建立一個地圖檢視。
3. 在地圖檢視中，選取 **\[Alaska\] （阿拉斯加）**和 **\[Hawaii\] （夏威夷）**資料點，然後在出現的工具提示上按一下 \[Exclude\] （排除）。  
      
    ![美國阿拉斯加州分區統計圖上資料點特寫，其中顯示了「僅保留」或「排除」選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps2.png)
4. 在 \[標記\] 卡上，按一下 **\[市/縣\]** 欄位上的加號圖示，以向下切入到 \[縣\] 詳細資料層級。
    
    現在，您的資料來源中的每個縣都有一個資料點。
5. 在「資料」窗格中，在 countyObesity$ 資料夾下，將**「百分比-2012」**拖曳到「標記」卡上的「色彩」。
    
    此地圖檢視會變更為填充的地圖標記類型，並且多邊形的色彩為綠色。請注意， \[Percent-2012\] （百分比 - 2012 年）度量的預設彙總預設為 SUM。  
      
    ![美國的分區統計圖，其中各縣以總和值的百分比進行陰影顯示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps3.png)
6. 在 \[標記\] 卡上，以右鍵按一下 **\[Percent-2012\] （百分比 - 2012 年）**欄位，然後選取 \[屬性\] 。
    
    由於此欄位中的資料已經是百分比，因此將其彙總為總和沒有意義。
7. 在 \[標記\] 卡上按一下 \[色彩\] ，然後選取 \[編輯色彩\] 。  
      
    ![含標記色彩、大小、標籤和效果設定的標記卡。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps4.png)
8. 在 \[編輯色彩\] 對話方塊中，按一下色彩下拉清單，選取 \[橙色\] ，然後按一下 \[確定\] 。
9. 在 \[標記\] 卡上，按一下 \[色彩\] ，然後在 \[效果\] 下面，按一下 **\[邊框\]** 下拉清單並選取 \[無\] 。  
      
    ![顯示邊框色彩選項的標記卡。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps5.png)

現在，您的面量圖已完成。在地圖檢視上，每個多邊形（縣）都有一個肥胖百分比。  
![美國的分區統計圖，其中各縣按屬性值的百分比進行陰影顯示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps6.png)

### 新增額外的空間內容

可以在地圖新增另一個圖層來新增其他空間內容，例如州邊界。

1. 從「資料」窗格中，將「州」拖曳到工作表中，然後將其拖曳到「新增標記圖層」上。  
      
    ![狀態維度放到「新增標記層」上。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_choropleth_layer.png)  
    現在您可以在「標記」卡上看到兩層：州和國家。
2. 在「標記」卡上的「州」圖層中，將標記類型設定為「地圖」。
3. 按一下「色彩」，然後將不透明度百分比從 80% 拖曳到 0%。  
      
    ![美國的等值區域地圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/maps_choropleth_layer_color.png)

您的地圖會更新以顯示州邊界，以獲得省資料的更多內容。

### 關於色彩分佈的注意事項

您為多邊形色彩指定的分佈會極大地影響人們解釋資料的方式。例如，在[組建地圖檢視](#Build)部分中建立的地圖使用 Tableau 預設色彩分佈。色彩在所有值之間均勻分佈。地圖檢視如下所示：  
  
![美國的等值統計圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps8.png)  

但是，如果您決定在五種色彩（Tableau 中的漸變色彩）之間分佈值，則地圖檢視可能如下所示：  
  
![美國的等值統計圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps8.png)  

或者也許您想檢視四分位點。如果您在資料中使用百分位數，然後在四個步驟中使用漸變色彩，則每個步驟將包含 25% 的資料，可能如下所示：  
  
![美國的等值統計圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/choropleth_maps9.png)  

注意，使用四分位點時，南方的高肥胖率更加明顯的程度如何？

您選取的色彩分佈取決於您嘗試顯示的資訊。

例如，如果您希望表明南方的肥胖率更高，則可以選取四分位點範例。然而，如果您希望表明通常情況下美國的肥胖率高，則可以選取第一個範例，該範例均勻分佈色彩。無論地圖正確與否；它們只是表達不同的內容。

### 有關詳細資料層級的附注

您在面量圖中指定的詳細資料層級決定了您想要在資料中看到的模式。如果要檢視簡化模式，請考慮彙總到更高的詳細資料層級。如果想要深入挖掘更小的趨勢，請考慮向下彙總到更低的詳細資料層級。

例如，您在[組建地圖檢視](#Build)部分中建立的地圖檢視已在縣詳細資料層級進行了彙總。縣詳細資料層級是資料來源中最低的詳細資料層級。如果它適合您的資料集，您可以彙總到更高層級的詳細資訊，例如州。

## 另請參閱：

[Tableau 中的地圖概念](https://help.tableau.com/current/pro/desktop/zh-tw/maps_build.htm)

[指派地理角色](https://help.tableau.com/current/pro/desktop/zh-tw/maps_geographicroles.htm)

[在 Tableau 中建立顯示定量值的地圖](https://help.tableau.com/current/pro/desktop/zh-tw/maps_howto_symbol.htm)

[在地圖上建立領地](https://help.tableau.com/current/pro/desktop/zh-tw/maps_custom_territories.htm)