---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ff17e387eb0169308e208cc5c318530c028a2985c187fb25b52a1528f77b6ae
title: 使用執行身分服務帳戶進行模擬
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/zh-tw/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc691456f7fa8a62c2e4053084f80696d7f037395cca9102eea79c6c0b595ced
description: Configure SQL Server impersonation using a Run As service account.
---
[跳至主要內容](#main-content)

# 使用執行身分服務帳戶進行模擬

建議透過執行身分服務帳戶進行模擬。執行身分服務帳戶是一個 Active Directory 使用者帳戶，Tableau Server 服務可在裝載 Tableau Server 的電腦上執行（請參閱 [執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas.htm)）。該帳戶必須擁有 SQL Server 中資料庫使用者帳戶的 IMPERSONATE 使用權限。從資料安全性角度看，透過使用 Tableau Server 執行身分服務帳戶進行模擬，管理員可進行最靈活的控制。

設定執行身分使用者帳戶模擬：

1. 在安裝期間設定 Tableau Server 時，選取 Active Directory 作為識別身分存放區，並指定具有 \[IMPERSONATE\] 使用權限的使用者帳戶作為執行身分服務帳戶。請參閱[設定初始節點設定](https://help.tableau.com/current/server/zh-tw/config_general.htm)。
    
    如果安裝了 Tableau Server，並將識別身分存放區設定為使用 Active Directory，則可以在安裝之後設定執行身分服務帳戶。請參閱[變更執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas_acct.htm)。
2. 在 Tableau Desktop 中建立一個工作簿。在建立資料連線時，對工作簿到 SQL Server 資料庫的即時連線選取 \[使用 Windows NT 整合安全性\] ：
    
    ![「SQL Server 連線」設定視窗，其中包含使用選定的 Windows NT 整合安全性登入伺服器的選項。](/tableau/current/zh-tw/server/zh-tw/Img/impers_runas_nt.png)
3. 在 Tableau Desktop 中，將該工作簿發佈到 Tableau Server（ \[伺服器\] > \[發佈工作簿\] ）。
4. 在 \[發佈\] 對話方塊中，按一下 \[驗證\] ，然後在 \[驗證\] 對話方塊中，從下拉清單中選取 \[透過伺服器執行身分帳戶進行模擬\] ：
    
    ![「身分驗證」對話方塊，其中圈出了「透過伺服器「執行身份」帳戶進行模擬」選項。](/tableau/current/zh-tw/server/zh-tw/Img/impers_runas_publish.png)
5. 按一下 \[OK\] （確定）。
6. 透過以使用者身分登入到 Tableau Server 來測試該連線。按一下檢視時，不應看到要求輸入資料庫認證的提示，只應看到該使用者有權檢閱的資料。