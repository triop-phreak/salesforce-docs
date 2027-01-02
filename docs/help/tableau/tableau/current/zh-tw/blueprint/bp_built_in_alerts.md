---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d56b0ef46135c014805a7d9bf608514c46ad22ba586053368a205e3cec32bfcf
title: 內建警示
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 968ee53317dab0ca0f31f073b5be57e1f3e3c30d473a6dcab95c70604494513c
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[跳至主要內容](#main-content)

# 內建警示

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

## Tableau Server

如果 Tableau Server 程序故障，則視發生故障的程序而定，應用程式狀態將降級或甚至失敗。在安裝和配置過程中 ([Windows](https://help.tableau.com/current/server/zh-tw/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/install_config_top.htm))，系統會[使用 SMTP 電子郵件伺服器](https://help.tableau.com/current/server/zh-tw/config_smtp.htm)來配置 Tableau Server，以便將[系統警示和故障](https://help.tableau.com/current/server/zh-tw/email.htm)的情況通知指定的電子郵件發送清單中的對象。啟用系統警示後，系統將透過電子郵件通知您有關程序啟動、關閉和故障轉移事件以及磁碟機空間限制的資訊。如需建議的設定，請參閱下文。

![設定伺服器事件電子郵件通知的對話方塊。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_built_in_alerts.png)

最佳做法建議：

在 Tableau 服務管理員中針對程序啟動啟動、關閉與故障轉移事件、授權報告和磁碟空間，啟用系統運行狀況監控。進行通知時，請使用管理員的電子郵件通訊群組，而非使用個人的電子郵件地址。如果使用 [Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-intro.htm)，請保持閾值同步。

## Tableau Cloud

Tableau Cloud 站台管理員應訂閱 [Salesforce Trust](https://status.salesforce.com/products/tableau) 更新，以在 Tableau 建立、更新或解決事件時接收電子郵件或簡訊通知。隨時可以造訪 [Salesforce Trust](https://status.salesforce.com/products/tableau) 頁面來檢視系統狀態。

如果擷取重新整理失敗，Tableau Cloud 站台管理員應該啟用 Tableau Cloud，以便在資料來源的預定擷取重新整理沒有成功完成時，向其擁有者發送電子郵件。然後，資料來源擁有者可以在其帳戶設定中個別選擇退出。如需詳細資訊，請參閱擷取[在重新整理失敗時通知擁有者](https://help.tableau.com/current/online/zh-tw/to_refresh_enable_emails.htm)。對於透過 Tableau Bridge 重新整理的資料來源，通知將有所不同。有關詳情，請參閱[管理 Bridge 的電子郵件警示](https://help.tableau.com/current/online/zh-tw/to_bridge_alerts.htm)。