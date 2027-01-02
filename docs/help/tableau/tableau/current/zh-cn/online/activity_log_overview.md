---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e21b0df65789d8b39b08185a688d5472d53679ba11f5d9baaffab469e88bcfd
title: 活动日志
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/zh-cn/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41e9b23acd8ea543e2444184ceb2ad32168dd5f990df0a7f135a2bfa61d87597
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 活动日志

> [!TIP]
> 
> **重要信息：**在 2026 年 3 月 16 日到 3 月 31 日之间，Tableau Cloud 中的活动日志功能已迁移到 Hyperforce。有关所需策略更新和新文件夹结构的详细信息，请参见[关于 Hyperforce 迁移](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm#hyperforce-migration)。

Tableau Cloud 以 JSON 文本文件的形式记录租户和站点活动的事件日志。您的许可版本确定访问日志的方式、日志的更新频率以及数据保留多长时间。有关详细信息，请参见[事件更新频率和数据保留](#update-frequency-and-data-retention)。

使用这些日志可以：

- **查看和分析事件数据：**访问 Tableau Cloud 的详细事件数据，捕获合规性信息并跟踪您的租户和站点上的活动。所有事件都包括时间戳和参与者的 Id，如果相关，还包括受影响内容的 ID。
- **审核权限变更：**跟踪和审核权限变更，例如在组中添加或移除用户、在项目之间移动内容以及明确更改内容权限。这对于实施强有力的合规控制至关重要。
- **补充“在线管理见解”**增强“在线管理见解”和“管理视图”提供的信息，以跟踪站点活动和使用情况指标。您可以将活动日志数据与监控工具（例如 Splunk 或 Amazon EventBridge）集成，以查询日志字段并回答问题，例如用户执行的最后 10 个操作、谁最后对内容执行了事件，以及对内容执行的最后操作是什么。活动日志数据还可以导入到云数据仓库进行分析，例如 Snowflake、Data Bridge、Google BigQuery。

如果您有 Tableau Enterprise 或 Tableau+ 许可证，您还可以通过 Tableau Cloud Manager REST API 访问实体快照。这些是一种单独的数据类型，可捕获站点内容、用户和关系在某个时间点的完整状态。实体快照无法通过活动日志 S3 集成获得。有关详细信息，请参见[使用实体快照](https://help.tableau.com/current/online/zh-cn/activity_log_entity_snapshots.htm)。

## 访问活动日志事件

在进入活动日志之前，了解 Tableau Cloud 中的不同事件类型以及如何访问它们非常重要。

### 租户事件

租户事件记录 Tableau Cloud Manager (TCM) 内发生的更改。这些事件包括分配用户站点角色、更改站点角色容量限制以及监控站点的许可证消耗等活动。具有云管理员角色的用户可以使用 TCM REST API 中的平台数据方法获取租户事件。有关详细信息，请参见 TCM REST API 参考中的[平台数据](https://help.tableau.com/current/api/cloud-manager/zh-cn/docs/platform_data.html)。

有关租户事件的完整列表，请参见[活动日志租户事件类型参考](https://help.tableau.com/current/online/zh-cn/activity_log_tenant_schema.htm)。

### 站点事件

站点事件记录 Tableau 站点内发生的变化。这些事件包括登录成功和失败、权限更改以及用户与内容的交互等活动。

您可以通过两种方式获取站点事件。

- **TCM REST API：**使用平台数据方法。您必须是云管理员才能使用此 API。有关详细信息，请参见 TCM REST API 参考中的[平台数据](https://help.tableau.com/current/api/cloud-manager/zh-cn/docs/platform_data.html)。
- **Amazon S3：**配置活动日志将日志数据发送到 Amazon Simple Storage Service (S3) 存储桶进行分析。有关详细信息，请参见[设置活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm)。

有关站点事件的完整列表，请参见[活动日志站点事件类型参考](https://help.tableau.com/current/online/zh-cn/activity_log_schema.htm)。

## 事件更新频率和数据保留

根据许可版本，日志更新频率和数据保留的值有所不同。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau（默认）</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management、Tableau Enterprise 和 Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>访问方法</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Cloud Manager REST API</p><p>客户管理的 Amazon S3 存储桶</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>更新频率</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 天*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">少于 15 分钟</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>数据保留</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 天</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 天</p><ul><li><p>2025 年 12 月 2 日开始为 TCM REST API 平台数据方法保留数据。如果从 Tableau 许可版本升级到 Enterprise 或 Tableau+ 许可证，您将最多可以访问 365 天的历史数据。</p></li><li><p>Amazon S3 的数据保留取决于您的存储桶的 S3 生命周期配置。有关详细信息，请参见 AWS 帮助中的<a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">在存储桶上设置 S3 生命周期配置</a>。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*注意：**日志每天进行批处理，通常会在前一天活动的午夜过后几个小时到达。可用时间基于站点 pod 的本地时区。例如，对于托管在 prod-useast-a 上的站点，日志将根据东部时间变为可用。

## 此部分中的其他文章