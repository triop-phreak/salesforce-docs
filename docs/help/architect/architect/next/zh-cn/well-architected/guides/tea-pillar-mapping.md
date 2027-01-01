---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 9158e98b361372905c30f149b03609eb6f0bba7961e1031cbd337437b2c70d92
title: 原有框架映射
collection: architect
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/architect/next/zh-cn/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: eb1b3a85dc7abf014269165bdd98c4ef1d58e88bef75be653f190a94424e2301
products:
  - 架构良好的框架
  - Architect Site Content Repo
---
# 原有框架映射

<br/>

原有架构良好的框架围绕三个功能进行组织 — **— 受信**、**容易**和可**适应** — — 每个功能都有自己的子支柱。现行框架将这一指导重新组织为五个支柱。此页面将每个原有子支柱映射到单个文件，其中的指导现已**得到最直接**的处理，因此您可以直接从现有概念跳转到当前主页。

每个目标链接到实时页面。新框架将几个子支柱拆分为多个支柱，因此我们链接了主要（最常见）主页，并在备注中调出任何次要主页。

<div style="width: 95%; margin: 0 auto;">

## 受信

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">副支柱</th><th style="width: 33%;">现在大部分地址位于</th><th style="width: 45%;">备注</th></tr>
</thead>
<tbody>
<tr><td><strong>安全</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/trust">信任</a></td><td>组织、会话和数据安全性；通过 Agentforce 客服人员-用户身份验证和数据公开进行扩展。</td></tr>
<tr><td><strong>可靠</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/reliability">可靠性</a></td><td>可用性、性能和可扩展性；添加 Scale Center 和 ApexGuru。数据生命周期方面也出现在<a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization">资源和成本优化</a>中。</td></tr>
<tr><td><strong>合规</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/fairness">公平</a></td><td>道德标准、AI 公平性、可访问性和隐私权。法律合规和数据驻留仍由 <a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/trust">Trust</a> 负责。</td></tr>
</tbody>
</table>

## 轻松

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">副支柱</th><th style="width: 33%;">现在大部分地址位于</th><th style="width: 45%;">备注</th></tr>
</thead>
<tbody>
<tr><td><strong>意图</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/operational-excellence">卓越运营</a></td><td>战略、优先级和治理。可维护性和可读性适用于<a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization">资源和成本优化</a>。</td></tr>
<tr><td><strong>自动</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/operational-excellence">卓越运营</a></td><td>流程设计和数据完整性。批量化/查询机制和业务价值/投资回报率转移到<a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization">资源和成本优化</a>。</td></tr>
<tr><td><strong>参与</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/fairness">公平</a></td><td>公平相关的 UX（外形规格/设备等效性、形式认知负载、有意的应用程序内指导）是公平的。</td></tr>
</tbody>
</table>

## 可调整

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">副支柱</th><th style="width: 33%;">现在大部分地址位于</th><th style="width: 45%;">备注</th></tr>
</thead>
<tbody>
<tr><td><strong>弹性</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/operational-excellence">卓越运营</a></td><td>应用程序生命周期管理、运营事件响应。灾难恢复/连续性转向<a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/reliability">可靠性</a>;安全事件响应转向<a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/trust">信任</a>。</td></tr>
<tr><td><strong>可合成</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/resource-and-cost-optimization">资源和成本优化</a></td><td>关注点分离和架构效率。消息传递/事件和 API 管理在<a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/integration-patterns">集成模式中</a>实时运行；在 <a href="https://staging.architect.salesforce.com/docs/architect/zh-cn/well-architected/guide/operational-excellence">Operational Excellence 中</a>打包。</td></tr>
</tbody>
</table>

</div>

---

## 如何阅读此地图

- **"Now Most Addressed In"** 是该子支柱的大部分指导现在所在的单个文件 — 最好的第一次单击。这不是主题出现的唯一位置。
- 当一个子支柱被故意分成几个支柱时(例如,法律遵守:信任中的基础设施/安全、公平中的个人权利),在说明中就要求**拆分**。
- **参与 (简化和帮助)** 有助于公平性 (响应/外形等效、形式认知负载和有意的应用程序内指导) 的公平相关指导。
