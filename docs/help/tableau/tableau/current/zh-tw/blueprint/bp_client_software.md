---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3110f2ebc02cd7aa3f2417cb84400a2e9eaed1505cc726c4337d0106b0970221
title: Tableau Desktop 和 Tableau Prep Builder 部署
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55e0185383d1e52cedd3ab444c3c3f19f807ace1491c9f7838096ac9872ab134
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[跳至主要內容](#main-content)

# Tableau Desktop 和 Tableau Prep Builder 部署

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

管理員將為取得 Creator 授權的使用者發送和安裝 [Tableau Desktop 和 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_automate.htm)。如果您選擇建立封裝的安裝檔案，則可以自訂安裝，在不提示終端使用者的情況為使用者完成安裝程序。在 Windows 或 Mac 電腦上安裝 Tableau Desktop 或 Tableau Prep Builder 時，系統將安裝預設的資料庫連線驅動程式。如需預設驅動程式的完整清單，請參閱[安裝之前](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_intro.htm)。如果您不想要安裝某些或所有這些驅動程式，則可以從 Tableau Desktop 安裝程式的「自訂」窗格中自訂清單。如果仍需要安裝預設驅動程式之外的[其他驅動程式](http://tableau.com/zh-tw/support/drivers)，則需要在每台電腦上安裝驅動程式。

虛擬桌面支援讓您能在非永久的虛擬桌面或定期重新安裝映像檔的電腦上最佳化 Tableau 安裝項目。啟用虛擬桌面支援後，如果 Tableau Desktop 或 Tableau Prep Builder 無法連線到確認授權有效性的 Tableau 託管服務，則會在預定的時間過後自動停用 Tableau 授權產品金鑰或「基於登入的授權管理」。這表示使用 Tableau 授權產品金鑰或「基於登入的授權管理」時，不需要執行重新整理或停用作業。若於桌上型電腦使用 Tableau 授權產品金鑰，則需定期連線至網際網路。基於登入的授權管理虛擬桌面需要與 Tableau Server 通訊。有關詳細資訊，請參閲[設定虛擬桌面支援](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_license_deactivate.htm)。

最佳做法建議：

為了降低啟用次數上限錯誤、提升虛擬桌面體驗，並免除管理產品金鑰的需要，強烈建議使用「基於登入的授權管理」。  

使用「基於登入的授權管理」時，可透過預設管理檢視在 Tableau Server 上檢視 Tableau Desktop 使用情況。若使用產品金鑰，則可按照[設定 Tableau Desktop 授權報告](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_reporting_admin.htm)中的說明設定 Tableau Desktop 授權報告，並按照「授權追蹤」部分中概述的方式繼續進行伺服器設定。