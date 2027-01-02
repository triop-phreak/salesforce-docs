---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4978ecd106f6a4d6a843c1cbffc6a96612b358ce86434d022f487cff33f61653
title: 關於在 Tableau 中使用計算欄位的提示
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 285abb7d4ee0078bf954766a28af1e3d4435effd223b6d2b3d6fb3eff2cd2687
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 關於在 Tableau 中使用計算欄位的提示

為了幫助您更加高效地在 Tableau 中建立和編輯計算欄位，本文列出了有關在計算編輯器中工作的若干提示。

**附註**：本主題中的 gif 顯示舊版的 UI。該**「資料」** 窗格不再調出維度與度量。

## 將欄位拖放到計算編輯器中

在計算編輯器中建立欄位時，您可以隨時將現有欄位從 \[資料\] 窗格拖到編輯器中。

![在 Tableau 中建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips1.gif)

## 將公式從計算編輯器拖放到 \[資料\] 窗格中

在計算編輯器中鍵入計算時，您可以反白顯示全部或部分公式，並將其拖到 \[資料\] 窗格中以建立新的計算欄位。然後，您可以透過鍵入名稱來重新命名欄位。有關詳情，請參閱[臨機操作計算](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_adhoc.htm)。

![在 Tableau 中建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips2.gif)

## 在計算編輯器中使用函數引用

在計算編輯器中鍵入計算時，您可以使用函數引用來瀏覽 Tableau 中的所有可用函數。

**開啟函數引用：**

在計算編輯器中，按一下編輯器右邊的三角形圖示。

![在 Tableau 中使用運算子建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips7.gif)

透過引用將函數新增到公式：

在函數引用中，按兩下某個函數。

![在 Tableau 中使用運算子建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips3.gif)

## 為公式利用自動完成功能

在計算編輯器中鍵入公式時，Tableau 會推薦一些選項用於補全公式中的各項。Tableau 會推薦資料來源、參數、集和資料桶中以您鍵入的字串開頭或包含該字串的函數和欄位。推薦項清單會在您鍵入時更新。

透過自動完成將某項新增到公式：

按鍵盤上的 Enter 選取反白顯示的推薦項。您可以使用鍵盤上的上下方向鍵在自動完成清單中的各項之間移動。

![在 Tableau 中使用運算子建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips4.gif)

## 將表計算拖到計算編輯器中進行編輯

建立表計算時，您可以將其拖到計算編輯器中以檢視公式或對公式進行變更。

**在計算編輯器中編輯表計算：**

1. 在**「分析」**功能表中選取**「建立計算欄位...」**。
2. 從工作表將表計算拖到計算編輯器中。
3. 完成後，按一下 \[確定\]。

![在 Tableau 中建立計算欄位。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips5.gif)

## 在計算編輯器中調整文字大小

在建立或編輯計算時，您可以在計算編輯器中調整文字的大小。

**在計算編輯器中增大文字大小：**

按鍵盤上的 `CTRL` 和 `+` 鍵（在 Mac 上按 `Command +`）

**在計算編輯器中減小文字大小：**

按鍵盤上的 `CTRL` 和 `-` 鍵（在 Mac 上按 `Command -`）。

**附註：**文字大小會保留到您關閉編輯器為止。下次開啟編輯器時，文字將為預設大小。

## 檢視哪些工作表正在使用計算欄位

編輯計算欄位時，您可以按一下 \[**受影響的工作表**\] 來檢視有哪些其他工作表正在使用該欄位。當您提交變更時，這些工作表也將更新。

![顯示利潤計算，並附有警告，表示該計算的變更可能會變更工作表 2 和 4。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calcs_tips6.png)

## 設定數字和日期的格式

> [!TIP]
> 
> **提示**：有時不需要計算，只需一些格式化。

有時數字或日期的值是正確的，但它的顯示方式並不符合您的要求。例如，日期顯示為 2027/02/02，而不是 2Feb27。這不需要日期計算來修復。相反地，可以使用[設定日期格式](https://help.tableau.com/current/pro/desktop/zh-tw/dates_custom_date_formats.htm)達到您想要的視覺呈現效果。  

同樣，`ROUND()` 函數的結果由於資料來源的詳情，有時會顯示得很奇怪。要控制結果的顯示方式，可以[設定數字格式](https://help.tableau.com/current/pro/desktop/zh-tw/formatting_specific_numbers.htm)以指定小數位數。