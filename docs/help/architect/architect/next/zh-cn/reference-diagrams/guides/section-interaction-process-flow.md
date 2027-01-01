---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: c124d3216d37fb92cd930c94ad4cf46ecc8c5394dc4472f6aac17142f9265803
title: 交互流程流
collection: architect
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/architect/next/zh-cn/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 76efbbb25c5d88a0dc61b8426b92f7190604677618e5dbe0a26f4733cfe456e4
products:
  - 参考图表
  - Architect Site Content Repo
---
# 交互流程流

交互流程流程图说明了系统组件、服务和用户之间的交互、数据流和流程步骤的顺序。这些图表帮助架构师和开发人员了解系统的不同部分如何通信，事件如何通过架构传播，以及异步和同步流程如何编排。它们为了解系统行为、识别瓶颈和优化流程提供了基本文档。

本节包含 6 个与交互流程流相关的参考图表：

| 图表名称                                                                                                                        | 描述                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [通过平台事件异步处理](https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/asynchronous-processing-via-platform-events) | 显示异步处理如何处理平台事件。发布到总线的事件由订阅者消耗进行处理。                              |
| [索赔检查](https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/claim-check)                                                                 | 显示修改记录时正在发布的事件。事件的消息正文存储在数据库中，并且只有引用通过消息总线传递。 |
| [客户个性化流](https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/customer-personalization-flow)                             | 显示从客户交互到个性化引擎到交付系统的端到端信息流中涉及的基于时间的交互。             |
| [通过 Http 进行外部集成](https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/external-integrations-via-http)                           | 构建表单决策指南中的示例解决方案架构图，显示了使用 HTTP 协议的外部集成。                                   |
| [酒店忠诚度管理流程](https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/hospitality-loyalty-management-process)           | 显示酒店忠诚度管理流程中基于时间的系统交互。                                                                                    |
| [排队](https://staging.architect.salesforce.com/docs/architect/zh-cn/reference-diagrams/guide/queuing)                                                                         | 显示队列模式的示例，该模式描述了正在发布并写入队列的事件，订阅者按顺序处理事件。                       |
