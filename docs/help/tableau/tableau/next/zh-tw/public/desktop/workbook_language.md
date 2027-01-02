---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72fb2f3632b992b66140d9736c84c9afbe8f71daa7121f49fb181a3ed4ce4bed
title: 語言和地區設定
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-tw/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73d4d2699b4b7a5defa715422e06c66c089bfee8c23987359d25a3472435aa69
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 語言和地區設定

若要設定日期和數位格式，請選取 \[檔案\] \> \[工作簿地區設定\] 。預設情況下，地區設定已設定為 \[自動\] ，這意味著地區設定會與開啟工作簿時的地區設定一致。若要製作可用多種不同的語言檢視的工作簿，並希望日期和數字相應地進行更新，則此功能十分有用。若已選取特定的地區設定，則無論是誰開啟工作簿，該工作簿都不會發生變更。

Tableau 按順序檢查以下內容以確定工作簿地區設定：

1. 工作簿地區設定（顯式設定）
2. Windows 地區設定或 Mac 語言
3. Tableau 語言

若以上均未設定，則工作簿地區設定會預設為英文。

## 當週的日次排序

應設定工作簿地區設定，以便 Tableau 可以按正確的時間順序對星期幾進行排序。否則，Tableau 會按字母順序對星期幾的名稱進行排序。若地區設定適當，可以手動對星期幾進行排序。請參閱[在視覺效果中對資料進行排序](https://help.tableau.com/v0.0/public/desktop/zh-tw/sortgroup_sorting_computed_howto.htm)。