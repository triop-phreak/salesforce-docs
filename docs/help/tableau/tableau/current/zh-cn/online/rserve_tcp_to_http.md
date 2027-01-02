---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48ed04894bd30e66427462b55059259ce784ca33bc3e1fec17921d878a6fafcb
title: 将 Rserve 连接从 TCP 迁移到 HTTP
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/zh-cn/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91b092f486cae48032ca4799c7eb00ecf7b911a8db4ec90794ec164bdd7f9289
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[跳转到主要内容](#main-content)

# 将 Rserve 连接从 TCP 迁移到 HTTP

从 2026 年 10 月 开始，您可以通过 HTTP 连接到 Rserve。在2026 年 10 月 之前，Tableau 仅在传输层 (TCP) 与 Rserve 通信。Rserve-by-HTTP 连接使用[分析扩展程序 API](https://tableau.github.io/analytics-extensions-api/)，因此具有与 Tableau 中的 TabPy 和其他分析扩展程序相同的优势：

- 访问[模型计算](https://help.tableau.com/current/pro/desktop/zh-cn/r_connection_manage.htm#directly-query-external-analytics-models)和[函数资源管理器](https://help.tableau.com/current/pro/desktop/zh-cn/r_connection_manage.htm#custom-functions-explorer-for-deployed-models)。
- 对您的扩展程序发出的简单请求速度最高可提升 10 倍。
- 有效负载限制从 6 MB 增加到 100 MB。
- 请求超时从 30 秒增加到 60 分钟。

**注意**：Rserve-by-TCP 没有弃用日期，但最终 Rserve 将仅可通过 HTTP 使用。如果您现在迁移，您将立即获得 Rserve-by-HTTP 的优势，以后无需采取任何行动。

迁移是一次性过程：

1. [步骤 1：为 Rserve 设置 HTTP 端点](#step1RserveHTTP)
2. [步骤 2：替换或更新 Rserve 连接](#step2RserveHTTP) - 执行以下任一操作：
    - **创建新的 Rserve HTTP 连接**。此方法可让您在创建和测试新的 Rserve 连接时保留现有连接。您需要逐个编辑工作簿才能完成迁移。
    - **编辑现有 Rserve 连接，使其使用 HTTP**。此方法更快，但会自动更新所有使用它的工作簿的连接。
3. （可选） [步骤 3：更新工作簿连接](#step3RserveHTTP) - 如果您选择创建新的 Rserve HTTP 连接，您需要更新使用旧连接的任何工作簿，以便它们使用新连接。

有关配置分析扩展程序的常规信息，请参见。[配置与分析扩展程序的连接](https://help.tableau.com/current/online/zh-cn/config_r_tabpy.htm)。。有关在工作簿中使用分析扩展程序的信息，请参见 _Tableau Desktop 和 Web 制作帮助_中的[使用分析扩展程序传递表达式](https://help.tableau.com/current/pro/desktop/zh-cn/r_connection_manage.htm)。

## 对用户的影响

将 Rserve 连接迁移到 HTTP 后，对作者和业务用户应该几乎没有或完全没有影响。除了性能可能更快以及可以访问函数资源管理器之外，分析体验不会改变。现有内容在其连接更新后将继续工作。

## 步骤 1：为 Rserve 设置 HTTP 端点

若要将 Rserve 从 TCP 迁移到 HTTP，您需要将现有 Rserve 连接替换为通过分析扩展程序 API 运行的连接。您可以使用任何方法，只要它实现分析扩展程序 API，特别是 `/info` 和 `/evaluate` 端点。

我们推荐 [RestRserve](https://restrserve.org/)，这是本节介绍的方法。或者，您可以使用 [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/)（以前称为 RStudio Connect）作为 R 集成，但该方法需要更改现有工作簿。

有关使用 RestRserve 的示例，请参见 Tableau 分析扩展程序 API GitHub 站点上的 [示例 - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "GitHub 上的 RestRserve 示例")。

## 步骤 2：替换或更新 Rserve 连接

新的 Rserve 连接默认使用 HTTP。若要在 HTTP 和 TCP 之间切换连接，请在“Rserve 连接”对话框右上角单击“使用 TCP”或“使用 HTTP”。该选项将根据配置的连接类型而变化。对于默认 HTTP 连接，该对话框如下所示：

![“新建 Rserve HTTP 连接”对话框，右上角带有“使用 TCP”链接，以及连接名称、主机名、端口、用户名和密码字段。](/tableau/current/zh-cn/online/zh-cn/Img/rserve-http-connection-dialog.png)

通过以下两种方式之一切换到 HTTP Rserve 连接：

- **创建新连接**：使用 Rserve 作为连接类型（默认为 HTTP）创建新连接，同时保留您现有的 TCP 连接。
    
    使用此方法，您可以使用一个或多个工作簿创建并测试新连接，以确保其按预期工作。然后，您需要将每个工作簿从旧连接切换到新连接。将所有工作簿更新为使用新连接后，您可以删除旧连接。
    
    有关详细信息，请参见[配置与分析扩展程序的连接](https://help.tableau.com/current/online/zh-cn/config_r_tabpy.htm#configure-analytics-extensions-settings)。
    
    或
- **就地编辑连接**：编辑现有 Rserve 连接，并通过单击“使用 HTTP”将其从 TCP 更改为 HTTP。
    
    使用此方法，您可以通过编辑现有 Rserve 连接来快速更新所有工作簿。编辑完成后，使用现有连接的任何工作簿都将自动使用更新后的 HTTP 连接。
    
    **重要信息**：就地编辑连接会立即将使用该连接的每个工作簿切换到 HTTP。因此，在编辑现有连接之前，您应该使用单个工作簿测试新的 HTTP 端点。

## 步骤 3：更新工作簿连接

如果您创建了新连接而不是编辑现有连接，请在测试以确保新 HTTP 连接正常工作后，更新使用 Rserve 分析扩展程序的每个工作簿中的连接。您可以按照 Desktop 和 Web 制作帮助中中的步骤手动执行此操作，也可以使用 [更新工作簿的分析扩展程序](https://help.tableau.com/current/api/rest_api/zh-cn/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection) API 方法自动执行该过程。