---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1805915e83b58b0e104237e9d493268a4dd272ef8c5cd403eb396d5966e47ff
title: 組建檢視時針對效能進行設計
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36bce2e5dbea75d7505389b7bc080a5e807ebb4b8d5b6407862a5cb3221c949d
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建檢視時針對效能進行設計

您已連線到資料並且已組建了資料來源。下一步是開始在 Tableau 中組建一個檢視。組建您的工作簿時要牢記一些事項，以便組建工作簿時以及建立工作簿後效能更快。

## 使用 \[描述\] 欄位來瞭解您的資料

請使用「描述欄位」選項，而不是將維度向外拖到列架上以便您可以盯住資料 - 這要求 Tableau 將資料呈現為交叉表，交叉表是最慢的其中一種視覺效果類型。以右鍵按一下 \[資料\] 窗格中的欄位，以檢視資料來源報告的資料類型的說明，以及維度成員值的範例。

## 使工作簿保持合理大小

工作簿中的工作表和資料來源越少，其效能就越快。如果您有一個大主題要探討並且很想將一切都放進單一的整體式工作簿，那麼請重新考慮。請注意，在新增新的檢視和其他查詢之後您的工作簿是否開始慢下來。如果在擴大工作簿範圍時效能開始受到影響，請考慮將您的工作簿分成單獨的檔案。

## 停用自動更新

當您將欄位放在架上時，Tableau 會自動查詢資料以組建檢視。如果您要建立密集型資料檢視，則查詢可能需要很長時間，並且會明顯降低系統效能。在這種情況下，組建檢視時，您可以在 Tableau 中關閉查詢。隨後在準備好檢視結果時，可以重新開啟查詢。有關詳情，請參閱[關閉自動更新以提升效能](https://help.tableau.com/current/pro/desktop/zh-tw/queries_autoupdates.htm)。

## 尋找警告

在您嘗試將大型維度（帶有許多成員）置於任何架上時，Tableau 都會顯示效能警告對話方塊。該對話方塊提供了四個選項，如下圖所示。如果選取新增所有成員，則效能可能會顯著降低。

![新增到架的成員數量超過建議的最大值時出現的警告訊息，醒目提示篩選然後新增的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/wwd_warning.png)

當您嘗試在表中建立太多窗格時，您也可能會看到警告。在這種情況下，Tableau 會警告您請求的表 \[包含的區超過建議的最大數量\] 。顯示的項數最好不要超過推薦的窗格數目，部分原因在於您不會得到一個有用的檢視。