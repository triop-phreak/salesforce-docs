---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5977853bee45e48b65fc4566e15f0c2f42236f5cf8ded9b9546f0e71f36167e
title: 針對 OpenID Connect 設定身分識別提供者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/zh-tw/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb61b4222abe08245f85597027bec721f0c6801c57b90f3525968b870f1d4c7f
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[跳至主要內容](#main-content)

# 針對 OpenID Connect 設定身分識別提供者

本主題提供有關設定身分提供程式 (IdP) 的資訊，以便將 OpenID Connect (OIDC) 用於 Tableau Cloud 或 Tableau Cloud Manager (TCM)。這是多個步驟過程中的一步。以下主題提供在 Tableau 中設定和使用 OIDC 的資訊。

1. [OpenID Connect](https://help.tableau.com/current/online/zh-tw/openid_auth.htm) 概觀
2. 針對 OpenID Connect 設定身分識別提供者（此部分）
3. [為 OpenID Connect 設定 Tableau Cloud 或 TCM](https://help.tableau.com/current/online/zh-tw/openid_auth_server_config.htm)

在將 OpenID Connect 用於 Tableau Cloud 和 TCM 之前，您必須擁有一個身分提供程式 (IdP) 的帳戶以及一個具有 IdP 的專案或應用程式。設定 Tableau Cloud 和 TCM 時，您需要能夠提供以下資訊：

- **用戶端 ID：**這是 IdP 指派給應用程式的識別碼。
- **用戶端密碼：**這是 Tableau 用於驗證來自 IdP 的回應真實性的權杖。此值是密碼，應妥善保管。
- **設定 URL：**這是提供者設定探索文件的 URL，該文件包含 OpenID 提供者中繼資料。

**附註：**為 TCM 啟用 OIDC 驗證需要獨立於 Tableau Cloud 進行設定與應用程式整合。

#### 重新導向 URL

某些 IdP 將需要針對 Tableau Cloud 站台或 TCM 租用戶的重新導向 URL。

#### 簽署演算法

Tableau Cloud 支援 RS256（使用 SHA-256 的 RSA）。