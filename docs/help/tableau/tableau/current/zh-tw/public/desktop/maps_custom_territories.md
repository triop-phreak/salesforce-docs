---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2fdcd6c74640bf588c6b5942b276571e2c7b2b7d002cde9d43c008b2f506f22
title: 在地圖上建立領地
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_custom_territories.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_custom_territories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d6d17b4ee4fc8f4ad7c9812bc1697fc30c9167c56fb5c784a6d14070bccac89
description: Create custom territories on a map by grouping locations or geographic fields.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在地圖上建立領地

在地圖檢視上分析資料時，您可能希望將_現有位置_分組在一起來建立您自己的領地或地區，例如組織的銷售領地。

在 Tableau 中，可透過若干方式來建立領地：

- [選項 1：在地圖上選取位置並對其進行分組](#OnMap)
- [選項 2：依據地理區域欄位建立領地](#group)
- [選項 3：使用另一個地理欄位對領地欄位進行地理編碼](#table)

## 選項 1：在地圖上選取位置並對其進行分組

如果已建立了地圖檢視，您可以在地圖上選取和分組位置（標記）來建立領地。

例如，以下地圖檢視按有銷售額的公司在澳大利亞的郵遞區號來顯示總銷售額。

![澳洲地圖，按郵遞區號顯示一家在全國範圍內進行銷售的公司的總銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories1.png)

您想到的第一件事可能是：郵遞區號太多了！事實上，此地圖檢視上有一個標記，表示澳大利亞的每一個 4 位數郵遞區號，而其中的每個標記都有銷售額的 SUM 彙總。如果在尋找澳大利亞每個郵遞區號的銷售額資訊，則此檢視正適合於您！

但是，您有時可能不想分析地圖檢視中每個單獨的位置。相反，您可能有自己要作為整體分析的區域、地區或領地。例如，可能貴組織將澳大利亞劃分為五個不同的銷售額領地，並且您想要分析其中每個領地的總銷售額。

在這種情況下，因為您已經建立了地圖檢視，所以可以在地圖上直接選取位置，並對其進行分組來建立自己的領地。執行下面的步驟以瞭解如何操作。

### 步驟 1：在地圖上選取位置並按領地進行分組

在地圖檢視上，選取要分組為自己的領地的位置（標記）。有關如何選取標記的詳情，請參閱[選取標記](https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_pan_zoom.htm#Select)。

### 步驟 2：建立第一個組（您的第一個領地）

在檢視中選取標記或將游標暫留在所選項上時，將出現工具提示。在該工具提示上，按一下組圖示，然後選取想要作為位置分組依據的詳細資料層級。

![澳洲地圖，其中已從工具提示中選取郵遞區號和國家/地區詳細資料層級選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories3.png)

一個新的組欄位將新增到 \[資料\] 窗格中，旁邊有組圖示。若要隨時變更組中的位置，請在 \[資料\] 窗格中以右鍵按一下組欄位，並選取 \[編輯組\] 。

![資料窗格的維度區段，其中包含郵遞區號和國家/地區群組維度。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories4.png)

新欄位也會新增到 \[標記\] 卡上的 \[色彩\] 。

![標記卡的色彩區段，其中包含郵遞區號和國家/地區維度。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories5.png)

請注意，您選取的標記現在全部色彩相同。

### 步驟 3：繼續分組資料以新增領地

重複步驟 1 和 2 以建立其他領地。將新增每個領地作為您在步驟 2 中建立的組欄位內的一個組。您可以根據需要建立任意多個領地。

### 步驟 4：向檢視中新增群組欄位

從 \[資料\] 窗格中，將新建立的群組欄位拖到 \[標記\] 卡上的 \[詳情\]。接著，若要將每個領地顯示為單一標記，您還必須從檢視中移除相關地理區域欄位。

舉例來說，如果您在**郵遞區號、國家/地區**層級對郵遞區號進行分組，則必須從檢視中移除 **\[Post Code\] （郵遞區號）**和 **\[Country\] （國家/地區）**欄位。

在下圖中，請注意 **\[Post Code\] （郵遞區號）**和 **\[Country\] （國家/地區）**欄位不再位於 **\[標記\]** 卡的 **\[詳細資料\]** 上，因為 **\[Post Coded & Country (group)\] （郵遞區號和國家/地區 (組)）**欄位已取代了這些欄位。

此範例中的 \[Post Code & Country (group)\] （郵遞區號和國家/地區 (組)）欄位內有五個組，因此地圖上顯示五個領地。將在領地層級計算彙總（例如 SUM (Sales)），而不會為領地內的每個位置單獨計算。

您現在可以按色彩檢視每個領地的 \[SUM (Sales)\] 。領地 5 的銷售額最高。

![澳洲地圖中六個地區內顯示的群組郵遞區號和國家/地區欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories6.png)

## 選項 2：依據地理區域欄位建立領地

您也可以透過在 \[資料\] 窗格中建立群組來建立領地。

1. 在 \[資料\] 窗格中，以右鍵按一下地理區域欄位（例如 \[City\] （城市）或 \[State\] （市/縣）），並選取 \[建立\] \> \[群組\] 。
2. 在 \[建立群組\] 對話方塊中，選取要包括在您的第一個領地中的位置，並按一下 \[群組\] 。您建立的每個群組表示一個領地。
3. 重複步驟 2，直至您建立了所有領地，然後按一下 \[確定\] 。
    
    \[資料\] 窗格中將新增新的組欄位。
4. 從 \[資料\] 窗格中，將新建立的群組欄位拖到 \[標記\] 卡上的 \[詳情\]。
    
    您也可以將欄位拖到 \[標記\] 卡上的 \[色彩\] 或 \[標籤\] 來幫助區分每個領地。

### 變更領地組中的位置

如果要隨時變更領地組中的位置，請在 \[資料\] 窗格中以右鍵按一下組欄位，並選取 \[編輯組\] 。

## 選項 3：使用另一個地理欄位對領地欄位進行地理編碼

如果您的資料來源已包含自訂領地欄位，您可以使用資料來源中的現有地理區域欄位快速對其進行地理編碼，使其成為 Tableau 中的地圖。

例如，以下資料來源包含稱為 **\[Zone geographique\]** 的地理區域的自訂領地欄位。它包含 **\[North\] （北部）**、 **\[Central\] （中部）**和 **\[South\] （南部）**三個值。

如果您使此欄位單獨進入 Tableau ，則 Tableau 無法將其識別為地理資料。

然而，此資料來源也包含 Tableau _可_識別的三個地理區域欄位：**國家/地區**、**區域**和**城市**。

此資料來源中的每一列都包含國家/地區、區域、城市和地理區域的值。因此，每個位置都指派了一個自訂領地欄位中的值。

![Tableau 中的資料表，其中包含國家/地區、區域、城市和自訂地理編碼地區欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories10.png)

由於工作簿包含 Tableau 可識別的位置的其他地理區域欄位附帶 \[Zone geographique\] 欄位，所以您可以在其中一個欄位的詳細資料層級對其進行地理編碼。

按照以下步驟進行操作，使用另一個地理區域欄位對領地欄位進行地理編碼：

### 步驟 1：為領地欄位指派地理角色

在資料來源頁面上，按一下自訂領地欄位的資料類型圖示，並選取 \[地理角色\] \> \[建立自\] ，然後選取詳細資料層級以彙總該欄位。

![資料表上方醒目提示的資料類型圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories9.png)

您看到的選項基於資料來源中可用的地理欄位。在檢視中選取所需的彙總層級。如果不確定它們是否將影響您的檢視，請嘗試若干不同的詳細資料層級。您始終可以撤銷並重試。

將地理角色指派給領地欄位後，會將其新增到位置階層中其各自位置。轉到任何工作表時，您可以在 \[資料\] 窗格中看到它。

![資料窗格的位置區段，顯示地理維度的位置階層。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories8.png)

**附註：**您也可以按一下 \[資料\] 窗格中欄位旁邊的資料類型圖示，以使用上述過程對領地欄位進行地理編碼。

### 步驟 2：向檢視中新增領地欄位

建立地圖檢視，並將新進行地理編碼的領地欄位新增到 \[標記\] 卡。您可以將其放在 \[詳細資料\] 、 \[色彩\] 、 \[標籤\] 或 \[工具提示\] 上。請注意， \[詳細資料\] 上的欄位確定檢視中的彙總層級。

自訂領地欄位的作用類似於其他地理欄位。

在以下範例中，自訂領地欄位（ \[Zone geographique\] ）位於 \[標記\] 卡的 \[詳細資料\] 和 \[色彩\] 上。將顯示每個領地的平均利潤（因為最低詳細資料層級是領地欄位）。

如果將另一個地理區域欄位新增到 \[標記\] 卡上的 \[詳細資料\] ，例如國家/地區欄位 (Pays)，則彙總層級將更新以顯示該詳細資料層級的資訊。

![已新增地區欄位的檢視。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_custom_territories7.png)

### 混合自訂領地資料

如果您的資料來源不包含領地欄位，則您可以將領地欄位與資料來源中的其他地理欄位進行混合。有關詳情，請參閱[混合地理資料](https://help.tableau.com/current/public/desktop/zh-tw/maps_customgeocode_ex_datablend.htm)。將自訂領地欄位與另一個欄位混合後，請按照[步驟 1：為自訂領地欄位指派地理角色](#step1)中的過程進行操作，對您的領地欄位進行地理編碼。