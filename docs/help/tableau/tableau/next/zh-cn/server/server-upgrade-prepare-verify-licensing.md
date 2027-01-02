---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd6dffde2f61fafe8b42140065dadadb05dae155ba3703716dc6f66b0eaed860
title: 服务器升级 - 验证许可状态
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/v0.0/server/zh-cn/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e7af658685710c42c715863e47f20d2db1afef6aecba20a611c0ee8e08d2eec
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[跳转到主要内容](#main-content)

# 服务器升级 - 验证许可状态

在升级 Tableau Server 之前，请查看当前安装的产品密钥，并将其与 Tableau 客户门户中列出的产品密钥、维护过期日期和许可证过期结束日期进行比较。

升级前，与产品密钥关联的所有过期日期和结束日期必须为最新，这一点很重要。

步骤 **1：查看许可证过期信息**。

运行以下命令以查看安装在 Tableau Server 安装上的所有许可证：

tsm licenses list

[tsm licenses list](https://help.tableau.com/v0.0/server/zh-cn/cli_licenses_tsm.htm#TSMLicenseList) 命令返回所有许可证，每个许可证都具有多个字段。为了进行升级，您需要记下两个字段：

- 对于每个订阅许可证，记下 LIC EXP 字段中的日期。LIC EXP 显示许可证过期和 Tableau Server 将停止工作的日期。
- 对于每个旧版永久密钥，请记下 MAINT EXP 字段。MAINT EXP 显示 Tableau Server 部署维护合同的到期日期。

步骤 2：将 TSM 中的许可证过期日期与 [Tableau 客户门户](http://customer.tableausoftware.com/)中的许可证的许可证进行比较。

**步骤 3：在需要的情况下请更新许可证。**

如果您的 TSM 维护日期不是最新的，或者到期日期将很快到来或与 Tableau 客户门户中列出的日期不同，请刷新许可证。

若要刷新许可证，请执行以下操作：

1. 如果已将运行 Tableau Server 的计算机配置为通过转发代理连接到 Internet，请按照[使用转发代理配置产品密钥操作](https://help.tableau.com/v0.0/server/zh-cn/activate_proxy.htm)主题中的过程进行操作，然后再继续。
2. 在浏览器中打开 TSM：
    
    http://<tsm-computer-name>:8850
3. 单击“**配置**”和“许可”，并单击“全部刷新”：
    
    ![许可配置页面，显示 Tableau Server 许可证及其到期日期的列表。](/tableau/next/zh-cn/server/zh-cn/Img/licensing.png)

如果此操作未更新维护或过期结束日期，但 Tableau 客户门户确实显示更新的结束日期，请联系 [Tableau 技术支持](http://www.tableau.com/zh-cn/support/request)。

升级过程中将重新激活产品密钥。

继续执行[服务器升级 - 验证帐户](https://help.tableau.com/v0.0/server/zh-cn/server-upgrade-prepare-verify-accounts.htm)。