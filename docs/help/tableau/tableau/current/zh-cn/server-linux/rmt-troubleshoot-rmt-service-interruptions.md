---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3e01a1f8340decb66b60dc13e6f628620748d2c6516935e4c8c92c695d3fd5c
title: 对 RMT Server 服务中断进行故障排除
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5aa854b9fa35dee4bf855271d6800629f87b465214d49d04f0b8bf2f4e5cadc
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 对 RMT Server 服务中断进行故障排除

由于 RMT Server 定期停止，您可能会遇到服务中断。这很可能是因为 Resource Monitoring Tool 配置了不符合您的内部 IT 策略的服务帐户。许多 IT 部门采用自动化工具，这些工具将撤销被视为不符合其标准的帐户的特权，这些帐户是服务中断的原因。

**临时解决方案：** 通过运行 `rmtadmin start -master`重新启动 RMT Server。

**长期解决方案：** 您可以配置 Resource Monitoring Tool 在符合您的内部治理策略的帐户下运行（推荐），或者与您的 IT 部门合作以获得该策略的例外情况。

## 谁可以执行此操作

您需要是计算机上的管理员，并且需要是 Resource Monitoring Tool 管理员，才能进行配置和数据库更改。