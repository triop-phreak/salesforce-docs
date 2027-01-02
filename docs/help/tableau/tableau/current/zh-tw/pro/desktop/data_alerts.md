---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d68f1737ccc602dd825144bf50467f6287788ba2f491f039b8d4619fbe1a2a7b
title: 從 Tableau Cloud 或 Tableau Server 中傳送資料驅動型通知
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/data_alerts.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/data_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd0e2818d0c18587c11336230e73f998bba9fb02c249c5853f169460017e6910
description: Create and manage data-driven alerts that notify people when data crosses thresholds.
products:
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 從 Tableau Cloud 或 Tableau Server 中傳送資料驅動型通知

資料達到您業務的重要臨界值時，資料驅動型通知會自動向您指定的關鍵人員傳送通知。資料通知可以作為電子郵件傳送，也可以透過 Tableau for Slack 應用程式在 Tableau 網站或連線的 Slack 工作區中作為通知傳送。您可以在儀表板和檢視上設定資料驅動型通知，但不能設定故事點。

對於基於時間的圖表，請使用[相對日期篩選器](https://help.tableau.com/current/pro/desktop/zh-tw/filtering.htm#Filter)，以便使用者可在新資料出現時自動收到通知。如果您不是內容所有人，請要求作者進行此變更。

## 建立資料驅動型通知

1. 選取除甘特圖或地圖外的任何圖表的連續數位軸。（不支援數位資料桶和離散數位軸。）
2. 從 \[警示\] 側邊面板選取 \[建立\]。
3. 在檢視中，紅線顯示閾值在何處與您的當前資料相關。
    
    ![建立通知對話方塊，其中包含設定通知的欄位以及讓通知對其他人可見的核取方塊。欄位包括條件、臨界值、主旨、條件何時為 true、傳送通知和接收者。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/alert_dialog_small.png)
4. 指定電子郵件主題行、排程和收件人。若要讓其他使用者看到您的警示並將他們自己新增至警示中，請選取 \[對其他人顯示\] 有關詳情，請參閱[將自己新增至現有的資料驅動型警示](#Add)。
5. 按一下 \[建立警示\]。

## 將自己新增至現有的資料驅動型警示

任何人只要有存取檢視權限，都可以看到其他人建立的警示。選取警示以檢視詳細資料，包括閾值、排程和通知頻率。選取 \[新增我\]，將自己新增至警示。

![儀表板一的資料驅動通知旁醒目提示的「新增我」按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/alert-addme.png)

## 管理資料驅動型通知

您可以從 Tableau 網頁的[我的內容](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#YourContent)區域中管理通知，但直接從通知電子郵件中進行管理可能更快。按一下影像下面的連結以管理您的所有通知，或者從透過電子郵件傳送的通知中新增或移除您自己。如果您是通知所有者，請按一下 \[編輯此通知\] 變更諸如閾值、排程和收件人等通知設定。

**提示：**若要新增收件者至不屬於您的警示，您可以轉寄通知電子郵件，並要求對方按下 \[將我新增至此警示\]，或要求對方從 \[警示\] 側邊面板中選取 \[新增我\]。

![通知電子郵件，其中醒目提示管理通知的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/alert_email.png)

如果您是警示的擁有者，也可以透過儀表板或檢視的 \[警示\] 側邊面板，從 \[動作\] 功能表來管理該警示。

## 管理警示通知

可以透過 Tableau for Slack 應用程式在 Tableau 網站和連線的 Slack 工作區中以電子郵件形式接收資料驅動型通知。有關詳細資訊，請參閱[變更通知設定](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm#change-notification-settings)和[查看 Slack 中的 Tableau 通知](https://help.tableau.com/current/pro/desktop/zh-tw/slack_tableau.htm)。

## 修正失敗的資料驅動型警示

通知有時可能會失敗，原因通常包括以下幾項：

- 暫時的連線問題。在這種情況下，通知會自行修復。
- 移除了資料來源
- 資料的認證已過期
- 作為通知建立依據的工作簿或工作表已被移除。

如果通知失敗，您將收到一封通知電子郵件，告知您哪個通知失敗以及何時失敗，並提供一個連結，指向用於修復問題的網站。

若您是通知擁有者，要修復失敗的通知，請按一下 \[編輯此通知\] ，以變更臨界值、排程和接收者等通知設定。如果作為通知建立依據的工作簿或工作表已被移除，則會出現一條警告，告知您該情況。

通知恢復正常時，您將收到一封電子郵件通知。

## 繼續或刪除擱置的資料驅動型警示

如果通知失敗超過一定次數，您將會收到通知暫停的通知電子郵件。若您是通知擁有者或者管理員，則可透過以下幾種方式繼續暫停的通知：

- 在 \[Tableau\] 網頁的 \[我的內容\] 區域中，\[上次檢查\] 欄會出現圖示，表示通知已暫停。選取 \[...\]\> \[繼續通知\] 以恢復通知。
- 按一下通知電子郵件中的 **\[繼續通知\]** 以恢復通知。此通知可讓您繼續執行通知，或者指出檢視已經變更，而且應該刪除該通知。

通知恢復正常時，您將收到一封電子郵件通知。