---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1a02c68aa7ed8760447a36f93d3f3f77c1496ab8a63aab1bdcd4e435aa02d7b
title: 用於發佈工作簿的簡單步驟
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/publish_workbooks_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a690cf0b3762aede05b3a98ee956e525116612a6606ba8a412718fd7821fa2e3
description: Simple steps to publish a workbook to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 用於發佈工作簿的簡單步驟

當您想和您的同事共享一個工作簿時，您只需簡單地按就可將工作傳發佈到 Tableau Server 或 Tableau Cloud。在那裡，其他人可以檢視它、與它交互，並且如果他們的伺服器權限允許，甚至可以編輯它。

在您發佈您的工作簿之前，請確保您知道以下事項：

- 伺服器的名稱以及您登入的方式。如果您的組織使用 Tableau Cloud，您可以按一下 \[快速連線\] 連結。
- 您的 Tableau 管理員可能擁有的任何發佈指南，例如您應該用於發佈的專案名稱。

## 發佈您的工作簿

1. 在 Tableau Desktop 中開啟工作簿後，按一下工具列中的 \[共用\] 按鈕。
    
    ![分享圖示—按一下以分享伺服器上的工作簿。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/share_button.png)
    
    如果您尚未登入 Tableau Server 或 Tableau Cloud，請立即登入。如果您還沒有網站，您可以在 Tableau Cloud 上建立一個。
2. 在 \[發佈工作簿\] 對話方塊中，選取要發佈至的專案。
3. 根據您是建立新工作簿還是發佈現有工作簿來命名工作簿。
4. 在 \[資料來源\] 下，選擇 \[編輯\] 。對於 \[驗證\]，選取 \[允許重新整理存取\] 或 \[內嵌密碼\]。
    
    對於某些資料連線，只會顯示一個驗證選項。如果顯示 \[無\] ，請將其設定為該值。
    
    ![](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/publish-workbook-manage-datasources.png)
5. 按一下 \[發佈\]。
    
    如果這是您首次發佈工作簿，在告知其他使用者瞭解工作簿可用之前，請在伺服器對其進行測試並找出任何錯誤。

有關更多詳細資料，請參閱這些主題：

- [用於發佈工作簿的全面步驟](https://help.tableau.com/current/pro/desktop/zh-tw/publish_workbooks_howto.htm)
- [發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)
- [設定認證以存取您發佈的資料](https://help.tableau.com/current/pro/desktop/zh-tw/publishing_sharing_authentication.htm)

## 其他人知道在伺服器上的工作簿是可用的

1. 確保您的同事可以存取您發佈到的網站和專案。
2. 向他們傳送[指向您工作簿的直接連結](https://help.tableau.com/current/pro/desktop/zh-tw/shareworkbooks.htm)。
3. 在登入之後，工作簿將開啟以供檢視、互動或編輯。