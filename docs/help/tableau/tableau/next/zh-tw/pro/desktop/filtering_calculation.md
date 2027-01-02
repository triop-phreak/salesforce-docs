---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e547a4bb6cab89dbf34d727ff801a233e88b116501e39a1581868999551f35
title: 建立切片篩選器
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-tw/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbb29097b4e64cd4af87dca6f42f130e172e6106458bf971ca1018251e34c215
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 建立切片篩選器

切片篩選器也稱為切片器或計算篩選器，是針對多維資料來源的行為方式不同於針對關係資料來源的行為方式的維度篩選器。

在 Tableau 中，只支援 Windows 中的多維資料來源。

以下情況下存在切片篩選器：

- 放在 \[篩選器\] 架上的維度還不在檢視中的任何其他架上。
- 篩選器被定義為包含多個值。例如：
    
    ![計算篩選器對話方塊，其中已選取「一般」索引標籤，並在類別清單中選取了傢俱與辦公用品類別。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/caclfilter_1.png)

對於關係資料來源，切片篩選器沒有什麼值得注意的。Tableau 會使用設定的彙總重新計算檢視中每個度量的值。

但是，由於多維資料來源包含資料來源中彙總的資料，因此無法透過單個度量值為維度篩選器切下的 \[切片\] 定義彙總。因此，Tableau 會自動執行匯總。並且因為定義了多個值，所以結果是一組總和的總和。

例如，請考慮下面顯示的檢視，該檢視按地區和省/市/自治區來顯示利潤。

![按州和地區顯示利潤的長條圖。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/hve_calcfilter1.png)

然後向這些資料應用一個包括 \[Quarter\] 維度的 \[Q3\] 和 \[Q4\] 成員的切片篩選器。

![電子表格的篩選器功能表，顯示選項「一般」、「條件」、「頂部」、「全部」、「0」、「1」、「第一季」、「第二季」、「第三季」和「第四季」。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/hve_calcfilter2.png)

在組建的檢視中，西部區域中 \[Oregon\] 的利潤現在為 2,567。此數位是透過對 \[Qtr3\] 和 \[Qtr4\] 的資料值進行求和而計算出的。

![按州顯示利潤的長條圖，其中西俄勒岡州利潤最高。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/hve_calcfilter3.png)

您在以上檢視中 \[篩選器\] 架上看到的求和符號 (Σ) 表明這是一個切片篩檢程式。如果欄位的原始彙總未相加（例如 \[不重複計數\] ），則您在應用切片篩選器後看到的值可能會出乎意料。