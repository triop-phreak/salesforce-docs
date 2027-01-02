---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0e5a1a2ef5186d6faa036f35f621303dc41e3362994f53ed734c748f9ac4266
title: 停用自動用戶端驗證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/devices_connected_credentials.md
canonical_url: https://help.tableau.com/current/server/zh-tw/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 222fdcb7f390c5029942e7618e661f88bf846049d98e3929199c19d676451a0d
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[跳至主要內容](#main-content)

# 停用自動用戶端驗證

在 Tableau 連線的用戶端（例如 Tableau Desktop、Tableau Mobile、Tableau Prep Builder 等）和個人存取權杖 (PAT) 成功登入 Tableau Server 後，系統日後會自動對它們進行驗證。連線的用戶端工作階段和 PAT 均由 重新整理權杖。

預設情況下， 重新整理端權杖會在一年後重設。如果重新整理權杖在 14 天內未使用，則它將過期。作為伺服器管理員，可透過設定 `refresh_token.absolute_expiry_in_seconds` 和 `refresh_token.idle_expiry_in_seconds` 選項來變更這些值。請參閱 [tsm configuration set 選項](https://help.tableau.com/current/server/zh-tw/cli_configuration-set_tsm.htm)。

作為 Tableau Server 管理員，還可以為連線的用戶端停用 自動驗證。在這種情況下，工作階段是否到期僅由 Tableau Server 工作階段行為控制，該行為管理 Web 製作工作階段。請參閱 [10.驗證會話生命週期設定](https://help.tableau.com/current/server/zh-tw/security_harden.htm#10.)。Web 製作工作階段不會被視為「連線的用戶端」，並且它們不使用 重新整理權杖。

若要立即從 Tableau Server 中斷連線用戶端的連線並要求使用者在每次連線時登入：

1. 以伺服器管理員身分登入 Tableau Server。
2. 在網站功能表中，按一下 \[管理所有網站\] ，然後按一下 \[設定\] \> \[常規\] 。
3. 在「連線的用戶端」下，清除「讓用戶端自動連線到 Tableau Server」的核取方塊。
4. 按一下頁面頂端或底部的「儲存」按鈕。

**附註：**上述設定僅適用於連線的用戶端，不會影響 PAT 的建立和兌換。