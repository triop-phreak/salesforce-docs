---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d72db25a0951e24a31757a44df015d57357a540d67a550d0aa0b6628d02416af
title: 啟用自訂訂閱排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/schedule_enable_custom.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/schedule_enable_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8a7d4cd4f62c9ebeac86727dc8bb46befda8bffc40ab17450bb470f80b7fdee
description: Enable custom subscription schedules per site on Tableau Server.
---
[跳至主要內容](#main-content)

# 啟用自訂訂閱排程

自訂訂閱排程允許使用者按他們定義的排程接收電子郵件，而不是使用伺服器管理員定義的固定排程。自訂訂閱排程自 2017 年 3 月起已向 Tableau Cloud 使用者提供，現在可在 Tableau Server 版本 2018.2 中按網站啟用。啟用自訂訂閱排程是您進行此變更的任何網站上的一項永久性變更。您未啟用自訂排程的任何網站仍然採用伺服器管理員定義的固定計劃。

## 啟用自訂排程

您必須先在 Tableau Server 上啟用自訂排程，接著在該伺服器的一個或多個網站上啟用自訂排程，然後才能在一個或多個網站上啟用自訂排程。若要瞭解有關在 Tableau Server 上啟用訂閱詳情，請參閱[設定訂閱站點](https://help.tableau.com/current/server-linux/zh-tw/subscribe.htm)。

**步驟 1：在 Tableau Server 上啟用自訂排程**

從具有 Tableau 管理員權限的命令提示符中，執行以下命令：

```
tsm configuration set -k features.SelfServiceSchedules -v true
tsm pending-changes apply
```

此操作將重新啟動 Tableau Server。

**步驟 2：在網站上啟用自訂排程**

1. 使用 Web 瀏覽器以伺服器管理員身分登入到 Tableau Server：
    
    ```
    https://<hostname>/#/login
    ```
2. 瀏覽到網站的 \[**網站設定**\] 頁面，然後啟用自訂排程：
    
    1. 按一下 \[**所有網站**\]，然後從下拉清單中選取一個網站。
    2. 按一下 **\[設定\]**。
    3. 在 \[**常規**\] 索引標籤上的 \[**訂閱**\] 下，選中以下核取方塊： \[**將管理員建立的固定計劃永久轉換為使用者建立的自訂排程\] 。**（**您無法撤銷此操作**）。
    4. 按一下 **\[Save\] （儲存）**。

在網站上啟用自訂排程時，訂閱的所有固定計劃將轉換為等效的自訂排程。