---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4731c3d63f4a6d41b3de036be07c42214fea640eba0434e988638e11fe01975
title: 在 Tableau Cloud 網站上啟用 Tableau Prep Conductor
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/online/prep_conductor_configure_online.md
canonical_url: https://help.tableau.com/v0.0/online/zh-tw/prep_conductor_configure_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb8beb96f04c55c6f3c9d0279633de02a46372aaaf6c7a3b4c5f18dfbbec8139
description: Verify Tableau Prep Conductor is enabled on your Tableau Cloud site.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 在 Tableau Cloud 網站上啟用 Tableau Prep Conductor

購買 資料管理 後，Prep Conductor 會自動在您的 Tableau Cloud 站台上啟用。有關如何購買 資料管理 的資訊，請聯絡您的帳戶管理員。

## 確認 Tableau Prep Conductor 是否已啟用

1. 在 Tableau Prep Builder 中選取「**伺服器** >**登入**」登入 Tableau Cloud。
    
    若站台設定為使用 Tableau 驗證，請輸入用於 Tableau Cloud 的使用者名稱（電子郵件地址）和密碼，然後按一下「登入」。如果使用 Tableau 身分驗證啟用多重要素驗證 (MFA)，系統會提示您使用在 MFA 註冊過程中選擇的驗證方式來驗證身份。若是第一次登入 Tableau Cloud 或登錄 MFA，請參閱[註冊多重要素驗證](https://help.tableau.com/v0.0/online/zh-tw/to_signin.htm#mfa_register_user)。
    
    驗證身分後，系統會將您重新導向到您的網站。
2. 開啟任何一個流程。
3. 驗證是否有**排程工作**索引標籤。如果該索引標籤在那裡，表示 Prep Conductor 已啟用。