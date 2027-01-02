---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f496044f7e82f03ab7ff35d4e8952a4902c4fe8716a711ad1dfe73692a5c6505
title: 使用動作來存取連結的資料
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/v0.0/reader/desktop/zh-tw/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a20e4206e2a9cc22b68d00fec1b1e994935b13c3c06fe000b95eacbf5b7dfa66
description: 某些檢視可能包含動作，這些動作將一個檢視中的資訊與其他檢視關聯，或連結到外部資訊。這些動作可為資料新增上下文並且可以將分析結果連線到網頁、檔案和其他工作表。例如，一個顯示特定街區房屋銷售情況的檢視可能包含指向以下各項的連結：街區的人口普查資料、房屋的衛星影像，以及顯示該區域中類似房屋的其他工作表。
---
[跳至主要內容](#main-content)

# 使用動作來存取連結的資料

某些檢視可能包含_動作_，這些動作將一個檢視中的資訊與其他檢視關聯，或連結到外部資訊。這些動作可為資料新增上下文並且可以將分析結果連線到網頁、檔案和其他工作表。例如，一個顯示特定街區房屋銷售情況的檢視可能包含指向以下各項的連結：街區的人口普查資料、房屋的衛星影像，以及顯示該區域中類似房屋的其他工作表。

在 Reader 中，您可能會看到三種動作：

- 篩選器動作 - 篩選器動作使用一個檢視中的選定內容來篩選其他檢視中顯示的資料。
- 反白顯示動作 - 反白顯示動作使用一個檢視中的選定內容來反白顯示其他檢視中的相關資料。
- URL 動作。- URL 動作指向網頁、檔案或其他 Web 資源。

只需將滑鼠暫留在標記上方、選取標記或者以右鍵按一下標記並選取功能表選項，便可以設定動作以執行。

附註： 超連結不是對每個工作表和標記都始終可見。因為超連結對應到資料來源中的特定欄位，所以連結只在使用包含必要參數的對應欄位和標記的工作表中才可見。

例如，以下檢視顯示了從 Reader 中的地圖檢視連結到特定位置的衛星影像的 URL 連結。

![](/tableau/next/zh-tw/reader/desktop/zh-tw/Img/links3_522x470.png)