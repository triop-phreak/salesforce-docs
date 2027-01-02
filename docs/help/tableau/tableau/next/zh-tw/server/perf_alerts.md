---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1711db1266b48bd595be3d6e5557c8e7eed915550a2715475d90d6e7c9e84ded
title: Tableau Server 通知
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d7d655a9ca38cb60195055f3eced5dbf7b531704bf33688f10a9a42dae26c21
description: Set up email notifications for disk space and process events on Tableau Server.
---
[跳至主要內容](#main-content)

# Tableau Server 通知

您可以設定伺服器磁碟空間不足電子郵件通知，或設定伺服器處理序停止或啟動電子郵件通知。這些情況通常意味著存在緊迫的問題。

為了傳送通知，Tableau Server 必須能夠連線到郵件伺服器，郵件伺服器也稱為簡單郵件傳輸通訊協定 (SMTP) 伺服器。SMTP 伺服器是您可以將輸出電子郵件傳送到的服務（它不處理傳入電子郵件）。在設定通知之前，您必須先將 Tableau Server 設定為與 SMTP 郵件伺服器通訊。有關詳情，請參閱[設定 SMTP 設定](https://help.tableau.com/v0.0/server/zh-tw/config_smtp.htm)。

設定了 SMTP 郵件伺服器後，您可以設定用於監視伺服器執行狀況事件的通知。有關詳情，請參閱[設定伺服器事件通知](https://help.tableau.com/v0.0/server/zh-tw/email.htm)。