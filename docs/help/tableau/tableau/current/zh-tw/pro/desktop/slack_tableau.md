---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e85f7bae2b30f3cc19f9e50225bf76186eb35a0f6c2d559d2fb71c03b6a4f34
title: 使用適用於 Slack 的 Tableau 應用程式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fda6561964b4198d255c97d09cd361afcc396709d56eaff0ac81efc17e3fca11
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 使用適用於 Slack 的 Tableau 應用程式接收通知、搜尋和共用

適用於 Slack 的 Tableau 應用程式讓您可以在 Slack 中工作和協作。在 Tableau 2023.1 或更高版本中，可以搜尋檢視和工作簿，並使用適用於 Slack 的 Tableau 應用程式輕鬆存取最喜愛，以及最近查看的 Tableau 內容。透過適用於 Slack 的 Tableau 應用程式，還可查看視覺效果的快照，並使用連結返回 Tableau 站台，以進行進一步的探索。某些功能（例如從 Slack 共用和搜尋 Tableau 內容）在 Tableau Server 中尚不可用。目前，Tableau Server 使用者可以收到通知。

在 Tableau 2021.3 及更高版本中，可以在 Slack 中獲取 Tableau 通知，以了解資料驅動型通知、共用活動和評論提及。如果通知包含您有權存取的檢視或工作簿，則通知還將包含視覺快照。

管理員可以將他們的 Tableau 站台連線到 Slack 工作區，以便為整個組織啟用適用於 Slack 的 Tableau 應用程式。有關詳細資訊，請參閱 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/slack_admin.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-tw/slack_admin.htm) 說明中的「整合 Tableau 與 Slack 工作區」。

Tableau 管理員將 Tableau 站台連線到 Slack 工作空間後：

1. 新增適用於 Slack 的 Tableau 應用程式。
2. 選取**「連線至 Tableau」**。
3. 登入到 Tableau 站台。
4. 選擇**「允許」**以授權應用程式。

**附註：**有關隱私的資訊，請參閱[隱私政策](https://www.salesforce.com/company/privacy)。

## 從 Slack 搜尋、共用和存取最近和收藏夾

從適用於 Slack 的 Tableau 應用程式的**「首頁」**索引標籤，可以在 Tableau Cloud 站台上搜尋檢視和工作簿。

找到要查找的 Tableau 內容後，選取 Tableau 內容的名稱以直接在 Tableau 中將其開啟，或選取「共用」以將內容傳送到個人或 Slack 頻道。還可以編寫自訂訊息來提供有關您共用的 Tableau 內容的內容。

![適用於 Slack 的 Tableau 應用程式中的搜尋彈出式視窗，顯示兩個 Tableau 工作簿的結果。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/slack_search.png)

選擇**「與快照共用」**以在訊息中包含 Tableau 內容的預覽（Slack 連結展開）。如果 Tableau 內容不包含限制資料存取的篩選器（例如，列層級安全性），您可以共用快照。快照對與之共用的所有人可見，無論他們的存取層級如何。

![在 Slack 中共用的 Tableau 連結，包括帶有工作簿預覽圖像和工作簿詳情的展開連結。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/slack_unfurl.png)

無需離開 Slack，就可以存取最近查看的 Tableau 內容和 Tableau 收藏夾。從適用於 Slack 的 Tableau 應用程式的**「首頁」**標籤，會看到最近存取的五個 Tableau 檢視或工作簿。還可以存取五個最喜歡的 Tableau 檢視或工作簿。

選取 Tableau 檢視或工作簿的名稱以直接在 Tableau 中將其開啟，或選取更多動作功能表 (...) 以共用收藏夾或最近查看的 Tableau 內容。

## 從 Slack 中接收 Tableau 通知

#### 註解

在評論中被@提及時收到通知，以保持對話繼續進行。有關詳情，請參閱[檢視的註解](https://help.tableau.com/current/pro/desktop/zh-tw/comment.htm)。

![Slack 通知顯示另一個使用者在 Tableau 的評論中提及您。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/slack_mention.png)

#### 共用

查看團隊成員何時傳送 Tableau 資產給您，包括檢視、工作簿等。有關共用詳情，請參閱[共用 Web 內容](https://help.tableau.com/current/pro/desktop/zh-tw/shareworkbooks.htm)。

![與您共用的 Tableau 工作簿的 Slack 預覽](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/slack_share.png)

#### 資料驅動型通知

可以指定資料閾值，在其達到時收到通知。有關詳情，請參閱[從 Tableau Cloud 或 Tableau Server 中傳送資料驅動型通知](https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm)。

![關於已達到定義閾值的 Tableau 儀表板 Slack 通知 ](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/slack_dda.png)

## 管理 Slack 的 Tableau 通知

Tableau 站台管理員可以開啟或關閉整個站台的所有通知。Tableau 管理員和 Slack 工作空間管理員將您的 Tableau 站台與 Slack 整合，並控制站台使用者是否可以接收通知。如果已啟用並且 Tableau 站台管理員允許通知，則所有站台使用者都可以用適用於 Slack 的 Tableau 應用程式接收 Slack 通知。有時通知偏好設定不可用，因為站台設定了其他影響通知的設定。

要控制在 Slack 工作區中顯示哪些通知，或關閉 Slack 通知，請在頁面頂端按一下個人檔案影像或縮寫，然後選取**我的帳戶設定**。

![Tableau 中的「我的帳戶設定」功能表](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/useracct_menus_acct.png)

在通知下，選取或清除 **Slack** 下評論提及、共用和資料通知的核取方塊。

![Slack 通知偏好設定，包含評論提及、共用和資料通知](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/slack_notifysettings.png)

選取儲存變更。

有關詳情，請參閱[管理您的帳戶設定](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm)中的**變更通知設定**。

## 將 Slackbot 連線到 Tableau 模型內容通訊協定 (MCP) 來獲得可信答案

連線 Tableau 模型內容通訊協定 (MCP) 和 Slackbot 後，可以使用純語言向 Slackbot 詢問您的資料。Tableau MCP 以您的內容和資料為基礎，因此您可以管理 Tableau 站台，並使用 Slackbot 跨 Slack 訊息、Slack 畫布或任何其他透過 MCP 連線到 Slackbot 的工具提出後續問題。要深入暸解 Tableau MCP，請參閱 [GitHub 中的 Tableau MCP 文件](https://tableau.github.io/tableau-mcp/)。

1. [將 Tableau 與 Slack 工作區整合](https://help.tableau.com/current/online/zh-tw/slack_admin.htm)。如果 Tableau 和 Slack 已整合，您的 Tableau 管理員可能需要 [斷開 Tableau 站台與 Slack 的連線](https://help.tableau.com/current/server/zh-tw/slack_admin.htm#disconnect-a-tableau-site-from-slack)，然後重新連線以獲取最新更新。
2. [新增適用於 Slack 的 Tableau 應用程式](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace)。此步驟可能需要 Slack 管理員。
3. 開啟 Slack，然後開啟與 Slackbot 的對話。
4. 按一下「應用程式」圖示（插頭）以確認 Tableau MCP 已連線。
5. 使用對話語言向 Slackbot 詢問有關資料的問題。

設定 Tableau MCP 後，嘗試詢問 Slackbot 一個問題，例如「您可以存取哪些資料來源？」或「您可以從我的 Tableau 資料中產生哪些見解？」

可以建立技能，以指定貴公司使用 Tableau 的特定工作流程或最佳做法。例如，建立一個 Slackbot 技能，該技能透過匯總檢視、資料來源和 Tableau Pulse 指標的見解來產生每週報告。有關詳情，請參閱[如何使用 Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot)。

至 [跨多個 Tableau 站台將 Tableau MCP 與 Slackbot 一起使用](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp)：

1. 斷開 Slack 與 Tableau 站台的連線。
2. 在 Slack 中登入另一個 Tableau 站台。
3. 在 Slackbot 中重新連線。