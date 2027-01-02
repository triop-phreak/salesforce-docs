---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1dafe86fa7708f5de0d0bbae3e7b04239becd4c9b641e876e8a57191cb58dff
title: 設定 Snowflake 以進行金鑰組驗證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa29c7f6734ad007b6364b7c9838f0dab96e74bf61b65ccb1a8196eda29d6c08
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 設定 Tableau 以進行 Snowflake 金鑰組驗證

若要將使用受金鑰組驗證保護的 Snowflake 資料來源的工作簿或流程從 Tableau Desktop 或 Tableau Prep 發佈到 Tableau Cloud 或 Tableau Server 站台，也必須設定該站台以支援這些認證。這涉及將 Snowflake 金鑰組驗證的新或更新的驗證詳細資訊新增至帳戶設定的「已儲存認證」區段。

**說明**

- 若要支援使用金鑰組驗證連線到 Snowflake，必須安裝 Snowflake 提供的 ODBC 驅動程式，版本為 3.4.0 或更高版本。
- 需要使用 OpenSSL 3.x 或更高版本來建立此驗證的金鑰。
- 每個使用受金鑰組驗證保護的 Snowflake 資料的 Tableau Desktop 執行個體都會要求使用者在連線到資料時提供金鑰檔案。有關詳情，請參閱 [Snowflake](https://help.tableau.com/current/pro/desktop/zh-TW/examples_snowflake.htm)。
- 包含金鑰組驗證的工作簿、資料來源和 Prep 流程必須從 Tableau Desktop 或 Tableau Prep Builder發佈至 Tableau Cloud 或 Tableau Server。
- 下列項目目前不支援金鑰組驗證：
    
    - 工作簿或資料來源 Web 製作，包括在 Web 上編輯現有的已發佈工作簿或資料來源
    - Prep Web 製作，包括在 Web 上編輯現有 Prep 流程
    - 虛擬連線 (VCon)

## 新增金鑰組驗證詳情

1. 登入 Tableau Cloud 或 Tableau Server，然後瀏覽至我的帳戶設定頁面。
2. 在安全性區段中找到已儲存的資料來源認證。
3. 在 Snowflake 旁邊，按一下新增。
4. 在新增新的已儲存認證窗格，選取金鑰組驗證，然後按一下新增。
5. 在新增金鑰組驗證認證視窗中，輸入 Snowflake 伺服器、角色（可選）以及與這些認證關聯的使用者名稱。
    
    附註：角色和使用者名稱區分大小寫，必須與 Tableau Cloud 或 Tableau Server 上「我的帳戶設定」 > 「Snowflake 金鑰組資訊」下儲存的內容一致。
6. 對於私人金鑰檔案，按一下選擇檔案，然後選取包含私人金鑰的 .p8 檔案。
7. （可選）如果金鑰有與之關聯的密碼或複雜密碼，請將其輸入到密碼欄位，然後按一下新增。

現在，可以將受金鑰組驗證保護的工作簿和流程從 Tableau Desktop 或 Tableau Prep Builder 共用到站台。

## 另請參閱

- [Snowflake](https://help.tableau.com/current/pro/desktop/zh-TW/examples_snowflake.htm) - 了解如何建立與 Snowflake 的連線以檢索和分析資料。