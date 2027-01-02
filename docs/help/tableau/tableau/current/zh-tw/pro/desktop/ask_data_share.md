---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 462ed18efc7282e0b307191ce5827ec87f1947cb2f9ddec1257ffecd1679c93b
title: 內嵌和儲存「資料問答」(Ask Data) 的視覺效果
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/ask_data_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 062d32600e30b22597293dfe173535090a159cb292b13921283c8de98958e743
description: 「資料問答」與「指標」的重要變更
products:
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 內嵌和儲存「資料問答」(Ask Data) 的視覺效果

**「資料問答」與「指標」的重要變更**

Tableau 「資料問答」與「指標」功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。隨著自然語言技術的進步，我們正在開發一種改進的界面，讓您可以更輕鬆地提出資料問題並掌握變化。更多資訊請參閱 [Tableau AI 和 Tableau Pulse 如何重新構想資料體驗。](https://www.tableau.com/zh-tw/blog/tableau-pulse-and-tableau-gpt)

若您為 Tableau Creator，在[使用「資料問答」(Ask Data)」建立視覺效果](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data.htm)後，可以內嵌和儲存這些視覺效果。

## 在網頁中內嵌「資料問答」(Ask Data)」濾鏡

使用「資料問答」(Ask Data) 濾鏡詢問問題之後，工具列中將顯示「內嵌程式碼」圖示。按一下以複製程式碼，您可以將其合併到任何網頁中。

![儀表板部分中醒目提示的內嵌圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_embed.png)

內嵌濾鏡的網頁載入時，濾鏡會在不開啟視覺效果的情況下開啟，以等待使用者詢問問題。

要查看內嵌在網頁中的濾鏡，使用者必須擁有 Tableau 授權和連線到濾鏡的權限。他們可以與「資料問答」(Ask Data) 互動，就像與 Tableau Cloud 或 Tableau Server 介面互動一樣，但無法儲存產生的視覺效果。

## 將視覺效果儲存在新的工作簿中

儲存「資料問答」(Ask Data)」的視覺效果，將它們與其他 Tableau 檢視和儀表板合併到工作簿中，您可以在其中存取 Tableau 的全套資料分析和視覺效果工具。

**提示：**要將互動式「資料問答」(Ask Data)」體驗（而不是完成的視覺效果）整合到工作簿中，請參閱[將「資料問答」(Ask Data) 新增到儀表板](https://help.tableau.com/current/pro/desktop/zh-tw/ask_data_lenses.htm#Add)。

1. 在視覺效果上方，如果您是第一次儲存視覺效果，按一下儲存圖示![儲存圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/ask_data_save_icon.png)，然後選擇「另存新檔」，或按一下「儲存」已覆寫先前儲存的版本。
2. 如果您選擇「另存新檔」，檢視視覺效果的人缺少存取權限的情況下，請選取「內嵌資料來源密碼」。
    
    要快速巡覽到儲存的工作簿，請再次按一下儲存圖示，然後選擇編輯工作簿。