---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42e7758dd28612e8ee027e61b42942d7681e6c186fe790e36630ac5e08ba009f
title: 關於 Tableau Server 和 PostgreSQL 中的 pgvector 擴充功能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c059b0b7987ae1ef7b0f41ffc9d32195a2cf9a4c69a067dc86b6e312fb25052
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 關於 Tableau Server 和 PostgreSQL 中的 pgvector 擴充功能

從版本 2026.3.0 開始，Tableau Server 會安裝需要開放原始碼 PostgreSQL 擴充功能（稱為 pgvector 擴充功能）的服務。此擴充功能必須安裝在執行 PostgreSQL 的電腦的作業系統層級，若存在，Tableau 管理服務會在安裝或升級期間在 PostgreSQL 中啟用。本主題會概述安裝或升級 Tableau Server 時，您需要執行的步驟（如有）。

## 安裝或升級 Tableau Server 的一般準則

在大多數安裝或升級情境中，不需要額外的步驟或動作。您唯一需要採取特殊動作的情況是：

- 外部存放庫使用 Azure 或獨立 PostgreSQL 安裝的全新安裝或升級：
    
    - 將 Azure 用於外部存放庫
        
        若使用 Azure，在安裝 Tableau Server 之前，需要確保 pgvector 擴充功能在作業系統層級可用，且可由 PostgreSQL 伺服器的允許清單存取。有關更多資訊，請參閱 [pgvector 開放原始碼 GitHub 存放庫](https://github.com/pgvector/pgvector)中的文件，以及 Azure 文件，以瞭解更多詳細資訊。
        
        或
    - 將 PostreSQL 的獨立執行個體用於外部存放庫
        
        若使用獨立的外部存放庫，步驟取決於您擁有的 PostgreSQL 類型和版本。請參閱您特定 PostgreSQL 類型的文件，以及[pgvector 開放原始碼 GitHub 存放庫](https://github.com/pgvector/pgvector)中的文件。

所有其他安裝和升級情境都不需要額外步驟。請遵循您企業的正常步驟：

- [安裝和設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/install_config_top.htm)，
- [使用外部 PostgreSQL 存放庫安裝 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_new_install.htm)
- [升級 Tableau Server 概觀](https://help.tableau.com/current/server-linux/zh-tw/upgrade.htm)
- [升級使用外部存放庫的 Tableau Server，以適配全新的 PostgreSQL 主要版本](https://help.tableau.com/current/server-linux/zh-tw/server_external_repo_upgrade_postgres.htm)

## 產品相容性

下表列出了 Tableau Server 支援的 PostgreSQL 版本。請使用此表確定要為外部存放庫安裝的 PostgreSQL 版本。

**附註：** 任何 Tableau Server 版本的最高相容性版本是最低主要版本或對其的任何次要更新。例如，若 PostgreSQL 最低相容版本為 17.7，則最高相容版本為 17.x，其中 <x> 等於或高於 7。

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server 版本</th><th>PostgreSQL 最低相容版本</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## 誰可以執行此動作

Tableau Server 管理員可以升級和設定 Tableau Server。