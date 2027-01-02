---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60e270f693fa5b62b8d33648566b9b09888922623472d300e3b6768bd06c062d
title: 关于 Tableau Server 和 PostgreSQL 中的 pgvector 扩展程序
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03f909309bcfe43bfc57409f24d69b6e53f82b81799bbc558aa74c494644b5ed
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 关于 Tableau Server 和 PostgreSQL 中的 pgvector 扩展程序

从版本 2026.3.0 开始，Tableau Server 会安装一个需要开源 PostgreSQL 扩展程序（名为 pgvector 扩展程序）的服务。此扩展程序必须安装在运行 PostgreSQL 的计算机的操作系统级别，如果存在，Tableau 管理服务会在安装或升级过程中在 PostgreSQL 中启用该扩展程序。本主题概述了在安装或升级 Tableau Server 时您需要采取的步骤（如果有）。

## 安装或升级 Tableau Server 的一般准则

在大多数安装或升级方案中，不需要额外的步骤或操作。您只有在以下情况下才需要执行特殊操作：

- 使用 Azure 或独立 PostgreSQL 安装作为外部存储库的外部存储库全新安装或升级：
    
    - 使用 Azure 作为外部存储库
        
        如果使用 Azure，您需要在安装 Tableau Server 之前确保 pgvector 扩展程序在操作系统级别可用，并且可在 PostgreSQL 服务器的允许列表中访问。有关详细信息，请参见 [pgvector 开源 GitHub 存储库](https://github.com/pgvector/pgvector)中的文档以及 Azure 文档以了解更多详细信息。
        
        或
    - 为外部存储库使用独立的 PostgreSQL 实例
        
        如果使用独立的外部存储库，具体步骤取决于您拥有的 PostgreSQL 类型和版本。请查阅适用于您的特定 PostgreSQL 变体的文档以及 [pgvector 开源 GitHub 存储库](https://github.com/pgvector/pgvector)中的文档。

所有其他安装和升级方案都不需要额外的步骤。按照适用于您企业的正常步骤进行操作：

- [安装和配置 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm)，
- [随外部 PostgreSQL 存储库一起安装 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server_external_repo_new_install.htm)
- [升级 Tableau Server 概述](https://help.tableau.com/current/server-linux/zh-cn/upgrade.htm)
- [针对 PostgreSQL 新的主要版本升级包含外部存储库的 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server_external_repo_upgrade_postgres.htm)

## 产品兼容性

下表列出了 Tableau Server 支持的 PostgreSQL 版本。使用此表可以确定要为外部存储库安装的 PostgreSQL 版本。

**注意：**任何 Tableau Server 版本的最高兼容性版本是最低主要版本或对该版本的任何次要更新。举例来说，如果 PostgreSQL 最低兼容版本为 17.7，则最高兼容版本为 17.x，其中 <x> 等于或高于 7。

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server 版本</th><th>PostgreSQL 最低兼容版本</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## 谁可以执行此操作

Tableau Server 管理员可以升级和配置 Tableau Server。