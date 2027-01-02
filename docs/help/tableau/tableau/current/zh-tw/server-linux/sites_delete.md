---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 651838fc1f0a021b253b5053ef4d92ce9cd799636ba4eb270e8b111585502bb6
title: 新增或刪除站點
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 500a86816246faf8e5c38cf582bef3fc58a579d8ac059b65cad40dcff2dd8b3e
description: Add or delete sites on Tableau Server.
---
[跳至主要內容](#main-content)

# 新增或刪除站點

Tableau Server 附帶一個名為「預設」的站點。伺服器管理員可以隨著組織需求的變化新增或刪除站點。

## 新增站點

1. 執行以下操作之一：
    
    - 如果是首次向伺服器新增站點，請選取**「設定」**\>**「新增站點」**，然後按一下**「新增站點」**。
        
        ![包含在 Tableau Server 上託管多個站台說明的「新增站台」選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_add_ss.png)
    - 如果您之前新增過站點，請在站點功能表中按一下**「管理所有站點」**，然後按一下**「新建站點」**。
        
        ![用於新增站台的 Tableau Cloud 選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sites_add_multi.png)
2. [編輯站點的設定](https://help.tableau.com/current/server-linux/zh-tw/sites_add.htm)，以便為您的組織自訂。

## 刪除站點

伺服器管理員可以刪除已新增到 Tableau Server 的網站。刪除網站會同時刪除發佈到該網站的工作簿和資料來源以及使用者。如果使用者屬於其他網站，則不會將其刪除。若要永久刪除使用者，請轉到 \[伺服器使用者\] 頁面。

**附註：** Default 網站無法刪除。

1. 在網站功能表上，按一下 **\[管理所有網站\]**，然後按一下 **\[網站\]**。
2. 選取您要移除的網站，然後在 \[動作\] 功能表上，按一下 \[刪除\]。
3. 在出現的確認對話方塊中按一下 **\[刪除\]** 。