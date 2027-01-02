---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 938777f1be503cf3377ad64ab7ffc56801843190e144d039c858fbfab4c674da
title: 在 Salesforce 發佈檢視
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b6efb5215ccd78fb0459fb1e4e0ffc46d603feee4e5a38f79cb9975c629eb49
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在 Salesforce 發佈檢視

透過將檢視發佈到 CRM Analytics 應用程式或 Salesforce Lightning 頁面，可將檢視直接從 Tableau Cloud 或 Tableau Server 匯入 Salesforce 生態系統。

有關詳情，請參閱 Salesforce 說明中的[在 CRM Analytics 發佈 Tableau 內容](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=zh_TW&type=5)。

## 必要條件

在 Salesforce 說明中查看 [必要條件](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5)完整清單，包括所需的授權、帳戶設定和權限。

## 將檢視發佈到 Salesforce

選取一個或多個檢視，包括儀表板、工作表和故事。然後，從您有權編輯或管理的 CRM Analytics 應用程式清單中選取目標。

1. 選取要發佈到 Salesforce 的檢視。

**附註**：一次最多可以選取 25 個檢視發佈到 Salesforce。

3. 對於動作，選取發佈到 Salesforce 。
4. 選取要用於發佈的 Salesforce 認證。
5. 選取要發佈到的目標應用程式。只能查看可以以已登入的 Salesforce 使用者身分編輯或管理的應用程式。
  
![發佈到 Salesforce 對話方塊會顯示可以從中選取的應用程式清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/publish-to-salesforce-dialog.png)  
9. 按一下發佈。

## 誰可以在 Salesforce 中查看已發佈的檢視？

將檢視發佈到 Salesforce 時，有權存取所選 CRM Analytics 應用程式或 Lightning 頁面的任何人都可以看到內容存在。但是，只有具有現有 Tableau 權限的已登入使用者才能看到該檢視。