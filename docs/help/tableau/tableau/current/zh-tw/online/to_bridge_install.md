---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 505fd38f1df97b0339a836127de26de02cff92baabe8d60e5a48a98f34290434
title: 安裝 Bridge
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8571d42865ed6d816d56d3489f7acb9de87ec37f019b21dab7346ca4f64b38da
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 安裝 Bridge

Tableau Bridge 是一款可以與 Tableau Cloud 一起安裝和使用的軟體。建議您安裝最新版本 Bridge 以利用最新的安全與功能更新。

Tableau Bridge 可用於 Windows 安裝，也可用於適用於 Docker 容器的 Linux。

**附註**：在 Tableau Cloud 版本的 2025.2（2025 年夏季）版本中新增對用於 OAuth 連線的一次性重新整理權杖（有時稱為一次性使用重新整理權杖、滾動重新整理權杖或重新整理權杖輪換）的支援，並在 2025.3 版本的 Tableau Server 中新增（如果資料來源提供程式的 IDP 支援）。與 Tableau Cloud 的 Tableau Bridge 連線尚不支援這些功能。若對連線使用外部 OAuth 設定，請參閱 GitHub 中的 [OAuth 設定和使用文件](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 設定文件")，以瞭解更多資訊。

## 安裝 Bridge 之前

無需產品金鑰也可使用 Bridge。使用 Bridge 須遵循使用者授權合約 (EULA)。Bridge 的使用者必須為 Tableau Cloud 的授權使用者。

[Tableau Bridge](https://www.tableau.com/zh-tw/support/releases/bridge) 產品下載與版本說明頁面提供有所版本。

### 網路存取

由於 Bridge 會加速私人網路資料與 Tableau Cloud 之間的連線，因此需要能夠透過網際網路進行出站連線。初始輸出連線後，通訊是雙向的。

#### 所需連接埠

Tableau Bridge 使用連接埠 443 向 Tableau Cloud 發出出站 Internet 請求，並使用連接埠 80 進行憑證驗證。

### 具有 MFA 的 Tableau

Bridge 支援多重要素驗證 (MFA)。有關具有 MFA 的 Tableau 的詳細資訊，請參閱[關於多重要素驗證和 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/security_auth.htm#mfa_requirement)。

### 資料庫驅動程式

Bridge 使用 Tableau 連接器連線到不同的資料庫來使資料保持最新。其中一些連接器需要驅動程式來與資料庫通訊。

若要取得用戶端支援的其他連接器的驅動程式，請移至 Tableau 網站的[驅動程式下載](http://www.tableau.com/zh-tw/support/drivers)頁面。確保篩選作業系統的清單並使用資料來源所列出的說明。

## 此區段的其他文章