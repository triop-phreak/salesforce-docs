---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 90f2762185b69c4e291e3fe7d2e6f8d796605842d1944388de2948b2c969d662
title: 资源和成本优化 — 模式
collection: architect
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/architect/next/zh-cn/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 8b8f46b6a137dc2278efdced8c59ebb506bc67606ba03a358d90f1bef5e440e1
products:
  - 架构良好的框架
  - Architect Site Content Repo
---
# 资源和成本优化 — 模式

资源和成本优化支柱重点关注高效的架构、代码质量和优化的资源利用率，以最大限度地提高平台功能，以及治理和成本意识，从而将支出与交付的业务价值保持一致。这些模式将支柱的设计原则转化为具体的、可审查的实践：解决方案中寻找什么，好的是什么样子，以及破坏它的反模式。

## 设计原则

这些模式将资源和成本优化支柱的设计原则付诸实践。与[资源和成本优化](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization.md)支柱一起阅读它们，了解每个支柱背后的完整指导。

- **优化总拥有成本** — 评估整个生命周期成本的决策，而不是短期成本最小化。
- **使支出与业务价值**保持一致 — 将每项投资与可衡量的业务结果联系起来，以便您可以发现不再获得回报的支出。
- **在平台限制内设计** — 将调控器限制视为初始设计中包含的架构约束，并有增长空间。
- **优化您已经支付**的资源 — 在购买更多容量之前，最大限度地提高配置的资产的吞吐量和效率。
- **将许可和**消耗与实际使用相匹配 — 将每个用户与工作所需的许可证相匹配，并设计自动化以高效调用计量服务。
- **建立财务治理和成本意识文化** — 将成本效益分析作为一项共同责任纳入设计决策，而不是部署后发现。
- **持续优化** — 持续监控支出和消耗，因为废物会逐渐累积，优先级也会发生变化。

## 如何使用这些模式

每个类别将**模式**(看起来不错)与**反模式**(应避免的内容)配对，这样您就可以逐个地区查看解决方案。从您需要的优化结果开始：

- **设计高效的解决方案形状？**使用**架构**实现可扩展的架构、数据模型设计和集成效率。
- **收紧代码本身？**使用**代码质量**进行批量化、调控器限制优化和性能最佳实践。
- **控制许可证支出？**使用**许可证管理**进行许可证优化、用户分配和权利管理。
- **减少存储和 API 消耗？**将**存储和 API 优化**用于数据归档、存储效率和 API 调用减少。
- **建立成本监督？**将**治理**用于成本跟踪、预算控制、使用情况监控和构建-购买决策。
- **生产中的操作客服人员？**将**代理模式**用于令牌效率、模型选择、信用消耗和客服人员成本监控。

## 模式类别

### [代理模式](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
客服人员系统的资源和成本优化模式，包括令牌效率、模型选择、客服人员资源管理、信用消耗、TCO 建模和客服人员成本监控。

### [架构](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
可扩展架构、数据模型设计、集成效率和系统优化的模式。

### [代码质量](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
高效代码、批量化、调控器限制优化和性能最佳实践的模式。

### [许可证管理](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
许可证优化、用户分配、功能许可和权利管理的模式。

### [存储和 API 优化](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
数据归档、存储效率、API 调用减少和集成优化的模式。

### [治理](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
成本跟踪、预算控制、使用情况监控、成本分配和构建与购买决策的模式。

## 相关资源

- [资源和成本优化](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization.md)支柱 — 这些模式实施的设计原则和架构指导
- [客服人员企业资源和成本](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md)优化 — 基于客服人员的解决方案的优化指导
- [架构良好的框架](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/framework.md) — 资源和成本优化如何与其他支柱相结合
- [模式和反模式](https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/patterns-and-anti-patterns.md) — 所有支柱的完整模式库
