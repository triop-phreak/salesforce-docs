---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49a330aa640efbff00fd161b93639e19e33dd495194fb527d7a62f6c6d343d05
title: 使用動作來存取連結的資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/zh-tw/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1828ad344e4734c3ac0449a809c322b45692f84f6936477a4c26563939a4044d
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

![](/tableau/current/zh-tw/reader/desktop/zh-tw/Img/links3_522x470.png)