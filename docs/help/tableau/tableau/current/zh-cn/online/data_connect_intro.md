---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 843edb3f045b280e71ea0d1b63251b2430c5ca510887e2bb54db55ea770a6d0c
title: 适用于私有网络数据的 Data Connect
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/zh-cn/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76f869f872fd4b9b045fa42ebef26f520988b51acc83a84c5947248e6eda0068
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 适用于私有网络数据的 Data Connect

自 2025 年 9 月起，Tableau Data Connect 不再可用于新部署。我们建议现有客户将其 Data Connect 部署迁移到[私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/data_fresh_sync_section.htm)。Data Connect 将来将停用。

Data Connect 是面向 Tableau Cloud Enterprise 和 Tableau+ 客户的付费订阅服务。购买 Data Connect 后，站点管理员将能够在 Tableau Cloud 的设置页面中配置该服务。

Tableau Bridge 提供了一种访问位于公司防火墙后面或锁定在虚拟私有云内的私有网络数据的方法。与 Tableau Cloud 建立连接后，Bridge 会在请求到达时查询您的本地数据，并将私有结果发送回 Tableau Cloud。

与 Tableau Bridge 类似，Data Connect 提供对私有网络数据的访问，但提供远程管理、监控和简化的解决方案来连接您的本地数据。

![Data Connect 环境的各种组件以及管理这些组件的责任。](/tableau/current/zh-cn/online/zh-cn/Img/data_connect-security_656x447.png)

Data Connect 采用责任共担模式运行。使用此模式，您提供计算资源，这些资源由托管在您的环境中的 Data Connect Kubernetes 群集组成，而 Tableau 负责管理该群集。Tableau 通过远程管理、监控和维护 Kubernetes 群集来减少管理开销。由于能够执行补救措施以实现持续可用性，Tableau 无需监控流量和连接状态。此外，为了减少延迟和降低网络拥塞，Data Connect 允许您确定最符合您的性能要求的数据中心和边缘位置和环境。

## 此部分中的其他文章