---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ec75f8a323c14880603174f41e6ced1e92c77727dec976c249db0c5fca6578b
title: 刷新产品密钥的过期日期和属性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/license_refresh.md
canonical_url: https://help.tableau.com/current/server/zh-cn/license_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f38a6b5ab2f6fe11d1d70c66bacd87f437a1f64592657301132e414046c98d2
description: Refresh the expiration date and attributes of a Tableau Server product key.
---
[跳转到主要内容](#main-content)

# 刷新产品密钥的过期日期和属性

使用服务器 ATR 和可更新的订阅许可 (USL) 时，您无需在购买新订阅期限或者向您的部署中添加角色和/或功能时刷新产品密钥。这是因为 USL 产品密钥可以随着时间的推移进行更新，以反映您的 Tableau Server 许可证容量、功能和订购期限的变化，并且服务器ATR会作为后台进程自动为您刷新产品密钥。

**注意：**如果您最近在订阅续订的同时启用了 USL，则您无法按照此处所述刷新您的许可。相反，请参阅 Tableau 客户门户以获取必须在您的部署中激活的新的 USL 兼容产品密钥；请参见[激活并注册 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate.htm)。您的原始产品密钥尚未更新，不应再在您的部署中使用。

如果您不使用服务器 ATR，则可以手动刷新您的产品密钥。如果在过期日期之前刷新订阅（短期）产品密钥，则产品密钥不会更改，但过期日期将更改。这会造成 Tableau 客户门户中列出的产品密钥与 Tableau Server TSM 产品密钥列表中列出的产品密钥不匹配。产品密钥将在过期日期或不久之后更改。如果订阅（短期）产品密钥未刷新且已过期，Tableau 将停止工作，您必须从 Tableau 客户门户中激活新的产品密钥来重新许可您的 Tableau Server 安装，而不管您使用的是服务器 ATR 还是手动激活方法。

另一方面，如果产品密钥是永久的（旧版），并且其维护已过期，Tableau 将继续运行，但在续订维护之前，您将无法访问升级。续订维护后，如果您未使用服务器 ATR，则必须刷新现有产品密钥以更新其维护过期日期。产品密钥永远不会更改。有关不同产品密钥类型和关联许可证的详细信息，请参见[tsm licenses list](https://help.tableau.com/current/server/zh-cn/cli_licenses_tsm.htm#TSMLicenseList)。

**注意**：本主题介绍如何刷新 Tableau Server、Advanced Management 和 Data Management 的过期日期。有关在 Tableau Desktop 上刷新维护日期的信息，请参见 Tableau Desktop 和 Tableau Prep 部署指南中的[刷新产品密钥](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only)。

## 开始之前

验证许可证的过期日期。您可以按照下面的 TSM Web 界面过程或在 CLI 中运行 [tsm licenses list](https://help.tableau.com/current/server/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 来查看过期日期。

- 将日期与 [Tableau 客户门户](http://customer.tableausoftware.com/)中显示的日期进行比较。
- 如果门户未显示您期望的日期，请联系[客户成功](https://www.tableau.com/zh-cn/support/customer-success)。
- 若要续订许可证，请访问 [Tableau 续订](https://www.tableau.com/zh-cn/support/renew)网页。

如果 TSM 日期与 Tableau 客户门户中显示的日期不匹配，并且以下刷新操作失败，请联系 [Tableau 支持](https://www.tableau.com/zh-cn/support)。

**注意：**若要在脱机环境中刷新您的产品密钥，请访问 Tableau 客户门户以获取您最新续订的脱机激活 ID，然后将其激活。有关脱机激活的详细信息，请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate_off.htm)。在启动 Tableau Server 之前激活所有产品密钥。否则，某些用户可能会变为未获许可。

1. 如果已将运行 Tableau Server 的计算机配置为通过转发代理连接到 Internet，请按照[使用转发代理配置产品密钥操作](https://help.tableau.com/current/server/zh-cn/activate_proxy.htm)主题中的过程进行操作，然后再继续。
2. 在浏览器中打开 TSM：
    
    https://<tsm-computer-name>:8850
3. 单击“**配置**”和“许可”，并单击“全部刷新”：
    
    ![许可页面，其中“全部刷新”按钮突出显示。](/tableau/current/zh-cn/server/zh-cn/Img/licensing-refresh.png)

1. 在初始节点（安装了 TSM 的节点）上以管理员身份打开命令提示符。
2. 运行以下命令：
    
    `tsm licenses refresh`