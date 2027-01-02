---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11aa61b30bc42fe068fe3923d1ea89acce10d9cc7e6fea88847686cfbd1958fd
title: 範例 - 使用計算進行聚焦
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a16a4c499ef61bad6cfa48d2d7bec1a48221fced410a857b87609b3005e3d38c
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 範例 - 使用計算進行聚焦

聚焦是一種技術，用於根據某個度量的值顯示離散閾值。例如，您可能需要對銷售額進行色彩編碼，使超過 10,000 的銷售額顯示為綠色，低於 10,000 的銷售額顯示為紅色。聚焦計算其實是一種可產生離散度量的特殊計算。聚焦計算其實是一種可產生離散度量的特殊計算。離散度量是取決於變數（也就是度量）的計算，但其結果是離散結果（不是連續結果）。因此，稱為離散度量。下面是一個範例：

![計算對話方塊，顯示一個公式，該公式使用 IIF 函數檢查條件是否滿足，若為 true，則傳回一個值，若為 false，則傳回另一個值，若未知，則傳回可選的第三個值或 NULL。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calc_spotlight1.png)

此範例中的公式定義一個名為 \[Sales Spotlight\] 的離散度量。 \[資料\] 窗格中顯示的離散度量始終帶有藍色的 \[abc\] 圖示。 \[Sales Spotlight\] 之所以在 Tableau 中被分類為度量，是因為它是另一個度量的函數；由於它組建離散值（ \[Good\] 和 \[Bad\] ），因此它是離散度量。它是離散的，原因在於它的結果是離散值（ \[Good\] 和 \[Bad\] ）而不是連續值（如數字）。下面的範例使用此類別度量：

![視覺效果中的資料表顯示三個細分市場中各種類別和子類別的銷售額：消費者、企業和家庭辦公室。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calc_spotlight2.png)

此處 \[Sales Spotlight\] 位於 \[標記\] 卡中的 \[色彩\] 上。因為它是彙總計算，所以帶有 \[AGG\] 首碼。超過 10,000 和低於 10,000 的值指派不同的色彩。