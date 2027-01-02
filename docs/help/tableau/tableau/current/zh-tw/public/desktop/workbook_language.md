---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8c249a04a89b823518fefca1a59005cc7ad677389f944f39795e4ef8064f7e8
title: 語言和地區設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcfc29abcb4785e78e124d1548f4ef72646f3f2b7f09d76bb6039440bb3bcd73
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

應設定工作簿地區設定，以便 Tableau 可以按正確的時間順序對星期幾進行排序。否則，Tableau 會按字母順序對星期幾的名稱進行排序。若地區設定適當，可以手動對星期幾進行排序。請參閱[在視覺效果中對資料進行排序](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_sorting_computed_howto.htm)。