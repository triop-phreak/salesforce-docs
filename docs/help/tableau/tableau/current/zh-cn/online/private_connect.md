---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dfd6de722e70c771d3d1cc5550005b71d7ef3ca35628d5921e350ead3f32151
title: 私人连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/zh-cn/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ca2974d92bb01a5103f6b504f6c9da579cc09c4f3ff82efdd19ab16afbd6e46
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 私人连接

私人连接使用 AWS PrivateLink 在您的网络环境和 Tableau Cloud 之间提供安全、私有的专用连接。通过完全经由私有地址空间路由流量，您的数据永远不会遍历公共互联网。这种网络隔离有助于满足严格的安全策略和合规性法规，例如 GDPR、HIPAA 和 CCPA。

## 出站私人连接

出站私人连接允许用户安全地从 Tableau Cloud 连接到云托管数据提供程序。它将数据流量限制到专用网络，并且不再需要使用 Tableau Bridge 等其他工具，从而可简化架构。建立连接后，Creator 只需使用一个特殊的连接地址，就像使用标准数据库连接一样。

有关详细信息，请参见[出站私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_setup_overview.htm)。

## 入站私人连接

入站私人连接可保护从组织网络流向 Tableau Cloud 的流量。它支持通过专用连接进行的标准交互，包括 Web 浏览器访问、Tableau Desktop 发布、Tableau Bridge 连接和 API 调用。这会将您的分析数据、用户会话和登录页面与公共 Web 完全隔离。

有关详细信息，请参见[入站私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_inbound.htm)。

## 此部分中的其他文章