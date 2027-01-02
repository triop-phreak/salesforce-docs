---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8eb44931e89852cc97c1de5f311dff0770f3a13b5455b48e96a9b49806969d70
title: 定義唯一值
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 976fcb193ec2ca2d687bc1fc50617bdb9f3241e6ba985ff2b63707b1d7b8c8f6
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 定義唯一值

**附註**：以下內容僅適用於某些多維資料來源。

在 Tableau 中組建檢視期間，有時一個欄位將包含多個同名的成員。例如，您可能有一個檢視按月份顯示多個年份的平均利潤。月份 \[二月\] 顯示了多次（在每個年份中顯示一次）。

![月份「二月」顯示了多次（在每個年份中顯示一次）。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/wwd_uniquevalues1.png)

儘管名稱 \[二月\] 是重複的，但 \[二月\] 的每個實例可以視為相似，也可視為是唯一的。如果您將它們視為相同，則在決定將 \[年份\] 欄位移到 \[色彩\] 時，它們將顯示在同一欄中。不過，如果將它們視為唯一，則將它們將作為兩個不同值來處理。

![兩個折線圖，一個具有重疊的線條和非唯一的月份值，另一個具有單獨的線條和唯一的月份值。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/unique_values3.png)

將日期和時間欄位中的重複名稱（如上例所示）視為相同一般並無問題，但如果 \[客戶名稱\] 欄位中存在重複名稱，您可能不希望將這兩個客戶視為同一個人。

若要定義 Tableau 確定重複值是否唯一的方式，請在 \[資料\] 窗格中以右鍵按一下（在 Mac 上按住 Control 按一下）相應維度並在 \[唯一值\] 上下文功能表中選取下列選項之一：

- 按鍵：根據設定資料庫時系統管理員為每個成員指定的鍵將每個成員視為唯一。名稱相同但鍵不同的成員將被視為唯一值。
- 按名稱：根據成員名稱將每個成員視為唯一。同名的成員（無論其鍵如何）都將視為相同。

預設情況下，唯一日期和時間值由名稱確定，而所有其他值則由鍵確定。