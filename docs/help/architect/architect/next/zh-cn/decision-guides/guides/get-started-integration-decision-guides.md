---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: e82d4d0130e7496bd4ef9a5d92a02152328a28d64eb8f1f1ff4ca9ef867decc2
title: 集成决策指南入门
collection: architect
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/architect/next/zh-cn/decision-guides/guides/get-started-integration-decision-guides.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-cn/decision-guides/guide/get-started-integration-decision-guides.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: eb7ed445066bd8abd07389552a1282cf4afbe52193506417b65cef9d048a57e4
products:
  - 决策指南
  - Architect Site Content Repo
---
# 集成决策指南入门

本节提供了为 Salesforce 选择正确数据集成工具和方法的实用指导。它涵盖了出站集成、入站集成和跨组织场景，帮助架构师设计和实施平衡性能、可维护性和成本的数据层集成。

---

## 与 Salesforce 的数据集成

[数据集成 Salesforce](https://staging.architect.salesforce.com/docs/architect/zh-cn/decision-guides/guide/data-integration) 提供了 Salesforce 数据集成工具和最佳实践的全面概述：

- **集成工具环境**:Salesforce 数据集成工具概述，包括低代码、混合和专业代码选项，以及针对特定用例选择正确工具的指导。
- **出站集成**:将数据从 Salesforce 发送到外部系统的方法，包括变更数据捕获、外部服务、Heroku Connect、OmniStudio 集成程序、Salesforce Connect、MuleSoft Anypoint 和自定义 Apex 解决方案。
- **入站集成**:将外部数据导入 Salesforce 的方法，以及关于数据复制与虚拟化以及何时使用每个工具的指导。
- **跨组织集成**:Salesforce 组织之间共享数据的推荐方法，包括 MuleSoft Anypoint、Heroku Connect、本地 Salesforce API、变更数据捕获和使用跨组织适配器的 Salesforce Connect，包括替换原有 Salesforce 到 Salesforce 实施的指导。
- **决策框架**:选择集成工具的关键注意事项，例如现有工具和环境、数据流要求（时间、方向性、预期用户体验）、实施复杂性、可维护性、数据量和平台限制。

使架构师能够为每个场景选择正确的集成工具和模式，最大限度地减少不必要的数据复制，利用现有的 ESB/ETL 解决方案，并确保符合企业架构原则的可扩展、可维护的集成。
