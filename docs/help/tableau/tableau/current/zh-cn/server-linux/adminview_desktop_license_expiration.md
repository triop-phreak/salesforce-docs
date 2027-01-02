---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 422388da90821cb862b5c722f2f3943fee11508b04e21ecfdd06d1836cc95107
title: Tableau Desktop 许可证过期
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a57c771f8321b2c0242a0203904ebc436cb1cb4408c9511f071c3a6b68d3f63
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[跳转到主要内容](#main-content)

# Tableau Desktop 许可证过期

**注意：** 只有服务器管理员才能使用此视图。若要访问多站点部署上的服务器页面，请单击站点菜单，然后选择**“管理所有站点”**。有关如何导航到管理视图的信息，请参见[管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview.htm) 。

“Tableau Desktop 许可证过期”视图为服务器管理员提供有关组织中已过期或需要维护更新的 Tableau Desktop 许可证的信息。这可能会帮助您有效地管理许可证。该视图可以帮助您回答以下问题：

- 哪些短期许可证已过期？
- 哪些永久许可证已过了维护期？
- 哪些永久许可证即将进行维护更新？

若要续订许可证或获取其他续订信息，请参见[如何续订 Tableau 许可证](https://www.tableau.com/zh-cn/support/renew)。

**注意：**为了获取有关许可证的数据，需要将 Tableau Desktop 的每份副本配置为将数据发送至 Tableau Server。通过使用脚本或第三方软件安装和配置 Tableau，此配置可以在安装时完成。有关详细信息，请参见[配置 Tableau Desktop 许可证报告](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_reporting_admin.htm)。  
  
为了查看许可证数据，必须在 Tableau Server 上启用 Tableau Desktop 许可证报告。请参见[启用和配置 Tableau Desktop 许可证报告](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_reporting_admin.htm#enable)。

筛选器：

- **产品密钥** - 键入字符串来筛选仪表板，以只显示包括该字符串的那些许可证。例如，若要仅查看以 TDTD 开头的许可证，请键入 TDTD 并按“返回”以筛选视图。单击字符串后面“x”以重置筛选器。
- **部门** - 使用此筛选器控制仪表板显示的许可证所属的部门。系统根据注册 Tableau Desktop 副本时所使用的“部门”值来填充此筛选器。
- **持续时间** - 使用此筛选器控制仪表板显示信息的时长。

该视图包括以下表格，您在视图顶部设置的筛选器会影响这些表格：

- 哪些密钥过了维护期 - 该表格用垂直线指明六个月的更新维护窗口的关闭点，以显示维护已经到期的产品密钥。如果密钥维护已过期了六个多月，则需要购买新密钥以便有资格获得支持或升级。
- **哪些短期许可证已过期** — 此视图显示了已过期的短期产品密钥。
- 密钥维护计划是什么 - 此视图显示了密钥及其维护状态。