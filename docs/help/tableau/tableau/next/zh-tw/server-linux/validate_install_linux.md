---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a2a3ad8b12e068a9e39f60b1eb9331ddf04cb01b81d93ea8b2e3ff29c8487df
title: 驗證安裝
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f11af7d92fcdf55fa6910f4b85efe9a71be46f43cf055bc49f64aa0717ad2665
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[跳至主要內容](#main-content)

# 驗證安裝

若要驗證 Tableau Server 是否已安裝並正常執行以及查看內建管理檢視，您必須安裝 PostgreSQL 驅動程式。

## 必要條件

在繼續執行本主題中的過程之前，請完成[安裝和設定 Tableau Server](https://help.tableau.com/v0.0/server-linux/zh-tw/install_config_top.htm)中概述的以下先決條件：

- [安裝和初始化 TSM](https://help.tableau.com/v0.0/server-linux/zh-tw/setup.htm)
- [啟用並註冊 Tableau Server](https://help.tableau.com/v0.0/server-linux/zh-tw/activate.htm)
- [設定初始節點設定](https://help.tableau.com/v0.0/server-linux/zh-tw/config_general.htm)
- [新增管理員帳戶](https://help.tableau.com/v0.0/server-linux/zh-tw/startup.htm)

## 安裝 PostgresSQL 驅動程式並驗證安裝

驗證安裝：

1. 從[驅動程式下載頁面](https://www.tableau.com/zh-tw/support/drivers)下載 PostgreSQL 驅動程式。
2. 將 .jar 檔案複製到此資料夾（可能必須手動建立）：`/opt/tableau/tableau_driver/jdbc`。
3. 重新啟動 TSM：
    
    `tsm restart`
4. 要驗證安裝的驅動程式，請巡覽到 Tableau Server 中的[管理檢視](https://help.tableau.com/v0.0/server-linux/zh-tw/adminview.htm) 。