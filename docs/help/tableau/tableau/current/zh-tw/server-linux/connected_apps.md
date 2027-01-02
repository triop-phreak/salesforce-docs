---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1f9ce9d58a2c77f956d9c494d1e5a404cb7b6b5fe2350b62f2d9971be1c34b2
title: 使用 Tableau 已連線應用程式進行應用程式整合
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9546bd2032ff76c7a92cd332fc3ce62f29223db983e5db903d15cc0fe7d31d8
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[跳至主要內容](#main-content)

# 使用 Tableau 已連線應用程式進行應用程式整合

從 Tableau Server 2022.1 開始，從已連線 Tableau 的應用程式可透過協助 Tableau Server 站台與內嵌 Tableau 內容的外部應用程式之間建立明確的信任關係，從而實現無縫且安全的驗證體驗。，Tableau 連線的應用程式擴展了其功能以支持 REST API 授權。自 2023 年 10 月起，還可透過 Tableau 中繼資料 API 支援由已連線應用程式完成的 REST API 授權。自 2025 年 2 月起，Tableau VizQL 資料服務支援使用已連線應用程式的 REST API 授權。

**附註：**Tableau 已連線應用程式和 Salesforce 已連線應用程式不同，並且提供不同的功能。如今，Tableau 連線應用程式已針對在外部應用程式中內嵌 Tableau 檢視和指標進行了最佳化，並用於授權對 Tableau REST API 的存取。（2023 年 10 月，Tableau 已淘汰 Tableau Cloud 和 Tableau Server 版本 2023.3 中內嵌指標的功能。）

可以設定兩種類型的連線應用程式：直接信任或 OAuth 2.0 信任。

### 直接信任

使用_直接信任_，您可以：

- 限制存取哪些內容可以內嵌，以及該內容可以內嵌的位置
- 可讓使用者使用單一登入 (SSO) 存取內嵌內容，而無需與身分識別提供者 (IdP) 進行整合
- 可讓使用者直接從外部應用程式進行驗證
- 使用 JSON Web 權杖 (JWT) 以程式設計方式代表使用者授權對 Tableau REST API 和 Tableau 中繼資料 API 的存取權（從 Tableau Server 2023 年 10 月開始）
- 使用 JSON Web 權杖 (JWT) 代表使用者以程式設計方式授權存取 Tableau REST API 和 Tableau VizQL 資料服務（自 Tableau Server 2025 年 2 月起）
- 範圍 Tableau REST API 功能使用者或應用程式可以執行
- 啟用其他功能，例如：
    - 使用聲明的動態群組成員資格（從 Tableau Server 2024.2 開始）
    - 使用者屬性函數（自 Tableau Server 2025.1 起）
    - 適用於 SCIM 的外部權杖（從 Tableau Server 2025.3 開始）

有關此連線的應用程式類型的更多資訊，請參閱[使用直接信任設定已連線應用程式](https://help.tableau.com/current/server-linux/zh-tw/connected_apps_direct.htm)。

### OAuth 2.0 信任

使用 _OAuth 2.0 信任_，您可以：

- 限制存取哪些內容可以內嵌，以及該內容可以內嵌的位置
- 可讓使用者使用單一登入 (SSO) ，透過識別提供者 (IdP) 存取內嵌內容
- 使用標準 OAuth 2.0 標準通訊協定提供存取
- 以程式設計方式代表使用者授權存取 Tableau REST API 和中繼資料 API（從 2023 年 10 月的 Tableau Server 開始）
- 代表使用者以程式設計方式授權存取 Tableau REST API 和 VizQL 資料服務（自 Tableau Server 2025 年 2 月起）
- 範圍 Tableau REST API 功能使用者或應用程式可以執行
- 啟用其他功能，例如：
    - 使用聲明的動態群組成員資格（從 Tableau Server 2024.2 開始）
    - 使用者屬性函數（自 Tableau Server 2025.1 起）
    - 適用於 SCIM 的外部權杖（從 Tableau Server 2025.3 開始）

更多資訊請參閱[使用 OAuth 2.0 信任設定已連線應用程式](https://help.tableau.com/current/server-linux/zh-tw/connected_apps_eas.htm)。

## 此區段的其他文章