---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3759d48fb7eb172ebaf43cfd6e01bd5f5066d0b60a4b290210c0d61f4afc8919
title: Tableau 版本相容性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc7e43e7abfb95215c205636878bcc0c2b0724b5cbd0e53d03a1e6299d4c0508
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau 版本相容性

本文介紹了不同的版本號碼格式以及如何找到您的版本號碼。更多資訊請參閱[查找和解決相容性問題](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_compatibility.htm)。

## 版本號碼格式

_版本升級_是指 Tableau 提供新功能並更新產品的外觀。_維護升級_可確保產品包含安全性和錯誤修復。

從 2022.3 開始，Tableau Desktop 與 Tableau Server 以及 Tableau Prep Builder 的版本號遵循相同的序列。

在以前的版本中，版本號沒有遵循相同的序列。例如：

|   | 版本升級範例 | 第一個維護版本範例 |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| 桌面和伺服器 | 2022.1 | 2022.1.1 |

發行版本通常包括一系列新功能和更新。如果嘗試將更新的工作簿或流程發佈到先前版本的 Tableau Server，且這些功能不存在該版本中，則工作簿或流程將變得不相容

_維護_（或帶點）版本沒有相容性問題 — 例如，Tableau Desktop 版本 2022.2.1 與 Tableau Desktop 2022.2.2 之間或者 Tableau Desktop 2022.1.4 與 Tableau Server 版本 2022.1.7 之間沒有相容性問題。

有一點例外。Tableau 有時會隨維護版本引入新的連接器支援。已升級 Tableau Desktop 但未升級 Tableau Server，則可能會導致 Tableau Desktop 與 Tableau Server 之間出現相容性問題。

## 尋找版本

可以通過查看 UI 中的版本號碼找到已安裝的 Tableau 產品的主要和次要版本。

### Tableau Prep Builder

若要尋找您的產品發行版本，請開啟 Tableau Prep Builder，然後在頂端功能表中執行以下操作：

- **Windows**：在頂部功能表中，按一下說明 > 關於 Tableau Prep Builder 或關於 Tableau Prep。
- **Mac**：在頂部功能表中，按一下 Tableau Prep Builder > 關於 Tableau Prep Builder 或 Tableau Prep > 關於 Tableau Prep。

### Tableau Prep Conductor

Tableau Prep Conductor 作為 Tableau Server 版本 2019.1 中 資料管理 的一部分引入。若要排定在 Tableau Server 上執行的流程，必須使用 Tableau Server 版本 2019.1 或更高版本，並且必須啟用 Tableau Prep Conductor。

### Tableau Desktop

要確定使用的是哪個版本的產品，請開啟 Tableau Desktop：

**Windows**

從頂部功能表中選取「說明」 > 「關於 Tableau」。

**Mac**

從頂部功能表中選取「Tableau」 > 「關於 Tableau」。

### Tableau Server

若要尋找 Tableau Server 的版本，在 Web 瀏覽器中開啟 Tableau Server。在頂端功能表列中按一下右上角的資訊圖示 ![圓圈中的問號。](/tableau/current/zh-tw/desktopdeploy/zh-tw/Img/prep_info_icon_server.png)，然後選取「關於 Tableau Server」。此時會開啟一個對話方塊，告訴您正在使用的 Tableau Server 的版本

### Tableau Cloud

要尋找 Tableau Cloud 版本，請在 Web 瀏覽器中開啟 Tableau Cloud。在頂端功能表列中，按一下右上角的資訊圖示，然後選取「關於 Tableau Cloud」。此時會開啟一個對話方塊，顯示正在使用的 Tableau Cloud 版本。

Tableau Prep Conductor 作為 Tableau Cloud 版本 2019.3 中 資料管理 的一部分引入。要排程在 Tableau Cloud 中執行的流程，您必須使用 Tableau Cloud 版本 2019.3 或更高級的版本，且必須啟用 Tableau Prep Conductor。

## 此區段的其他文章