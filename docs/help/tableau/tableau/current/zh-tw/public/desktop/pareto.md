---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7649300a16dd1c2b21146e4cc4761ec3e4ef899fa3f0f85bfa6c47fa7c5ec467
title: 建立柏拉圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/pareto.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/pareto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed57bc895e31e21ab9e5e210cb6966cb39d618e4252564134741716ff67d9a60
description: Create a Pareto chart combining bars and a cumulative line using a table calculation.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 建立柏拉圖

帕累托圖是一種包含橫條圖和折線圖的圖表，其中各個值均以條形降冪形式表示，上升的累計總計由線條來表示。它是為紀念義大利工程師、社會學家、經濟學家、政治學家和哲學家 Vilfredo Pareto 而命名的，Vilfredo Pareto 制定了所謂的帕累托原理。帕累托觀測到 80％ 的土地通常由 20％ 的人口所擁有。帕累托觀察到他的花園中 20％ 的豆莢含有 80％ 的豌豆，從而擴展了他的原理。最終，其他人進一步推斷了該原理，提出在許多事件中，大約 80％ 的結果由 20％ 的原因所造成。例如，在商業中，80％ 的利潤不常來自 20％ 的可用產品。

在 Tableau 中，您可以對銷售資料應用表計算，以建立一個圖表，顯示來自頂層產品的總銷售額的百分比，從而確定對您的業務成功最重要的客戶群的關鍵部分。

該過程使用 Tableau Desktop 附帶的範例 - 超級市場資料來源。

## 準備進行分析

在開始分析之前，確定您想要回答的問題。這些問題確定作為分析基礎的類別（維度）和數字（度量）。在下面的範例中，問題是哪些產品（由 \[子類別\] 維度所捕獲）占總銷售額最大。

在高層級，該過程需要您執行以下操作：

1. 建立一個橫條圖，按照 \[子類別\] 降冪顯示 \[銷售額\] 。
2. 新增一個折線圖，也按照 \[子類別\] 顯示 \[銷售額\] 。
3. 將表計算新增到折線圖中，以按照 \[子類別\] 將銷售額顯示為 \[匯總\] ，並顯示為 \[總額百分比\] 。

該情境使用隨 Tableau Desktop 提供的範例 - 超級市場資料來源。

## 建立一個橫條圖，按照 \[子類別\] 降冪顯示 \[銷售額\]

1. 連線到\[範例 - 超級市場\]資料來源。
2. 從「資料」窗格中，將「子類別」拖曳至「欄」，並將「銷售額」拖曳至「列」。
3. 按一下 \[欄\] 上的 \[子類別\] ，然後選取 \[排序\] 。
    
    在 \[排序\] 對話方塊中，執行以下操作：
    
    1. 在 \[排序順序\] 下，選取 \[降冪\] 。
    2. 在 \[排序依據\] 下，選取 \[欄位\] 。
    3. 使所有其他值保持不變，包括 \[銷售額\] 作為選定欄位，包括 \[總計\] 作為選定彙總。
    4. 按一下 \[確定\] 結束 \[排序\] 對話方塊。

產品現在從最高銷售額到最低銷售額排序。

## 新增一個折線圖，也按照 \[子類別\] 顯示 \[銷售額\]

1. 從「資料」窗格，將「銷售額」拖曳至檢視的最右側，直到出現虛線。
    
    ![將度量欄位拖曳到橫條圖上，以建立柏拉圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pareto3.png)
    
    附註：在 Tableau 2020.2 和更新版本中，「資料」窗格不會再以標籤顯示「維度」和「度量」。欄位依照資料表或資料夾列示。
2. 放置 \[銷售額\] 以建立雙軸檢視。此時有兩個 \[銷售額\] 條形實例，因為它們的設定相同，這有點難以看出。
3. 選取 \[標記\] 卡上的 SUM(Sales) (2) 並將標記類型變更為 \[折線\] 。
    
    此時，這個檢視應該如下所示：
    
    ![柏拉圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pareto4.png)

## 將表計算新增到折線圖中，以按照 \[子類別\] 將銷售額顯示為匯總，並顯示為總額百分比

1. 在 \[列\] 上按一下 SUM(Sales) 的第二個副本，然後選取 \[新增表計算\] 。
2. 將主要表計算新增到 SUM(Sales) 中以將銷售額顯示為匯總。
    
    選取 \[匯總\] 作為 \[計算類型\] 。
    
    不要關閉 \[表計算\] 對話方塊。
3. 新增輔助表計算以將資料顯示為總額百分比。
    
    按一下 \[新增輔助計算\] 並選取 \[總額百分比\] 作為 \[輔助計算類型\] 。
    
    此時， \[表計算\] 對話方塊應該如下所示：
    
    ![計算資料表值的表單，其中具有主要計算和從屬計算的選項，包括計算類型、方法和具體維度。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pareto1.png)
4. 按一下 \[表計算\] 對話方塊右上角中的 X 以關閉此對話方塊。
5. 在 \[標記\] 卡中按一下 \[色彩\] 以變更折線的色彩。
    
    ![柏拉圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pareto5.png)

現在，結果是一個帕累托圖：

![柏拉圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pareto6.png)