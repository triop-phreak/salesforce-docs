---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77d013e2aff896cb3971798cdbcede3959842480379a191421c05c4992c8127c
title: 监视站点活动
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b027f723c251f769b433fd3db0d01044a72548c37644359487c75f15f711c413
description: Monitor site activity with administrative views and Admin Insights.
---
[跳转到主要内容](#main-content)

# 监视站点活动

使用这些预构建的管理视图和数据源监视站点使用情况和活动。

- **管理视图：**可从“状态”页面访问的一组嵌入式仪表板。这些仪表板显示有关您站点上正在发生的事情的近乎实时的信息。您可以使用这些仪表板查看站点活动，但无法更改或订阅它们。

- **在线管理见解：**在站点上的“在线管理见解”项目中发布的数据源和起始模板工作簿。数据每天更新，可用于为您的组织构建自定义管理仪表板。

若要审核数据的安全性或进行自定义分析，请使用这些附加功能获取租户和站点事件日志。

- **Tableau Cloud Manager (TCM) REST API：**平台数据方法获取租户和站点事件日志。具有云管理员角色的用户可以使用任何能够进行 API 调用的客户端访问这些事件。有关详细信息，请参见 TCM REST API 参考中的[平台数据](https://help.tableau.com/current/api/cloud-manager/zh-cn/docs/platform_data.html)。
- **活动日志：**活动日志将站点事件日志发送到 Amazon Simple Storage Service (S3) 存储桶进行分析。若要使用活动日志，您必须拥有 Amazon Web Services (AWS) 帐户、用于接收数据的 Amazon S3 存储桶以及 AWS Key Management Service (KMS) 密钥。有关详细信息，请参见[活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_overview.htm)。

## 此部分中的其他文章