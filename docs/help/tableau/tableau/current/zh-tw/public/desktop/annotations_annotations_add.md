---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c80d100e62c5f6526eb947b763be0293b61689f8288462039a56b8d5bd4b61c
title: 新增註解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16e70e3d926c1fa37517535dc70523263575a6e994e4d46cfd9aaf9f47d242f6
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 新增註解

您可以將註解新增到視覺效果中，以對特定標記、特定點（如地圖上的位置）或區域（如一組分散的標記）提供旁注。

**附註：**在 Web 製作過程中，您可以透過以右鍵按一下檢視（在工作表或儀表板中），然後選取點或標記註解，從而建立和刪除註解。再次按右鍵註解可編輯或移除註解。當前不支持在 Web 上設定註解格式和移動註解。

若您要在覺效果中加入其他文字元素並設定其格式，請參閱[設定檢視各別部分的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_titlecaption.htm)。

## 新增註解

要將註解新增到視覺效果中，請執行以下操作：

1. 在工作表中，以右鍵按一下（在 Mac 上按住 Control 按一下）要新增註解的資料點或某個點，選取 \[註解\] ，然後選取要新增的註解類型。
    
    Tableau 中有三種註解類型：
    
    - 標記 － 選取此選項可新增與所選標記關聯的註解。只有選取資料點（標記）後，此選項才可用。
    - 點 － 選取此選項可為檢視中的特定點新增註解。
    - 區域 － 選取此選項可為視覺效果中的區域（如一組離群點或目的地區域）新增註解。
2. 在打開的 \[編輯註解\] 對話方塊中，鍵入要在註解中顯示的文字。  
      
    使用 \[插入\] 功能表可在註解文字中插入動態變數。例如，註解中可顯示隨基礎資料變更而更新的資料值。可用的動態變數取決於您是對標記、點還是區域新增註解。
3. 完成後，按一下 \[確定\]。
    
    視覺效果會使用您的註解進行更新。
    
    ![註釋標記的過程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/annotate1.gif)

## 編輯註解

要編輯註解，請執行以下操作：

1. 在視覺效果中以右鍵按一下（在 Mac 上按住 Control 按一下）註解，並選取 \[編輯\] 。
2. 在打開的 \[編輯註解\] 對話方塊中，編輯註解文字，然後按一下 **\[確定\]** 。
    
    ![編輯標記註釋的過程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/annotate2.gif)

## 重新排列註解

新增註解後，可對其進行移動、調整大小、調整線條和移動文字。每種註解都可按不同方式重新排列和修改。本節介紹如何對註解進行重新排列、調整大小和修改。

標記註解

如果選取標記註解，則會選取主體和指示線，並顯示幾個調整大小控柄。使用這些控點可以調整主體和指示線的大小。

![調整所選方塊上標記的大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark1.png)

#### 調整主體位置

- 按一下所選註解的主體，將其拖到新的位置。
    
    ![調整所選方塊上標記的大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark2.png)

#### 調整主體大小

- 按一下並左右拖動主體大小調整控點。文字和高度會自動調整以適應主體的寬度。
    
    ![選取方塊上的方塊調整大小手把圖標，可以選擇向左或向右調整方塊大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark4.png)

#### 調整指示線大小

- 按一下並拖動指示線大小調整控點 ![文字處理圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark5.png)
    
    ![正在調整選取方塊的大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark6.png)

點註解

點註解用來標記檢視中的特定點，例如輔助線或軸上的值。點註解以文字和一條線的形式顯示。選取點註解後，會顯示幾個調整大小控柄。使用這些控點可以調整主體和指示線的位置和大小。

![帶有有點註釋方塊的視覺效果。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_point1.png)

#### 調整主體位置：

- 按一下所選註解的主體，將其拖到新的位置。當移動主體時，指示線將自動調整大小，以便它繼續指向選取的特定點。
    
    ![重新定位方塊主體的圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_point2.png)

#### 調整主體大小：

- 按一下並左右拖動兩側大小調整控點 ![方塊調整大小手把圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark3.png)。文字和高度會自動調整以適應主體的寬度。
    
    ![正在調整正文大小的文字方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_point3.png)

#### 移動指示線端點：

- 按一下並拖動指示線的端點 ![方塊調整大小手把圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark3.png) 使其指向新位置。
    
    ![使用線條端點調整文字方塊大小。 ](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_point4.png)

區域註解

區域註解是一種對檢視中的區域進行突出顯示或新增旁注的方法。區域註解不與任何特定標記關聯。事實上，這些註解通常用來為多個標記提供旁注。選取區域註解後，會顯示幾個調整大小控柄和兩個文字控柄。使用這些控柄可以調整框和文字的位置和大小。

![帶有紅色框的散點圖，突出顯示資料點簇。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_area1.png)

#### 調整方塊的位置

- 按一下所選註解的框，將其拖到新的位置。

![突出顯示資料點叢集的區域註釋圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_area2.png)

#### 調整方塊的大小

- 按一下並拖動其中一個方塊大小調整控點 ![方塊調整大小手把圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark3.png)

![含紅色方塊的散點圖，突出顯示資料點叢集，方塊的大小在右下角調整。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_area3.png)

#### 調整文字的位置

- 按一下中心文字控柄 ![文字處理圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark5.png) 並將它拖到新位置。

![含紅色方塊的散點圖，突出顯示資料點叢集，方塊上的點顯示可以拖曳以調整大小的位置。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_area4.png)

#### 調整文字寬度

- 按一下並左右拖動右側文字控柄 ![文字處理圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_mark5.png)。文字高度會自動調整以適應寬度。

![包含紅色方塊的散佈圖，醒目提示一個資料點叢集，標題方塊被拖曳到右側以調整大小。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/resize_area5.png)

## 設定註解格式

您可以修改註解的文字、正文和行。例如，您可以指定主體應當是方塊、單邊還是根本不顯示。另外，您還可以指定標記和點註解的指示線末端為箭頭、點，或只是直線。

**設定註解格式：**

1. 選取一個或多個註解，以右鍵按一下（在 Mac 上按住 Control 按一下）所選註解之一，然後選取 \[格式\] 。
    
    此時會在工作區左側的 **\[資料\]** 窗格上開啟 \[設定格式\] 窗格。
2. 在 \[格式\] 窗格中，使用下拉式功能表指定字型屬性、文字對齊方式、線條樣式和陰影。
    
    ![編輯標記註釋的過程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/annotate3.gif)

## 移除註解

要從視覺效果中移除註解，請執行以下操作：

1. 在視覺效果中選取一個或多個註解。
2. 以右鍵按一下（在 Mac 上，Control + 按一下）所選註解之一，並選取 \[移除\] 。

## 另請參閱

[顯示、隱藏和格式化標記標籤](https://help.tableau.com/current/public/desktop/zh-tw/annotations_marklabels_showhideworksheet.htm)