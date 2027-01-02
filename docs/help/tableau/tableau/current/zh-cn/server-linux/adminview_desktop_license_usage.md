---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b927d904c68f15793bc67a0ce655117835cdeadfe3621cb03ea51d195fcce02
title: Tableau Desktop 许可证使用情况
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_desktop_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_desktop_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a09bf814ddce113846f106c0480b0c65f30e190ada4fa3bd8a32ac8ed45da15
description: Use the Desktop License Usage view to see who used Tableau Desktop licenses and which are idle.
---
[跳转到主要内容](#main-content)

# Tableau Desktop 许可证使用情况

**注意：** 只有服务器管理员才能使用此视图。若要访问多站点部署上的服务器页面，请单击站点菜单，然后选择**“管理所有站点”**。有关如何导航到管理视图的信息，请参见[管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview.htm) 。

利用“Tableau Desktop 许可证使用情况”视图，服务器管理员可以查看您的组织中 Tableau Desktop 许可证的使用情况数据。这可能会帮助您有效地管理许可证，并确定是需要更多还是更少的许可证。该视图可以帮助您回答以下问题：

- 谁正在我的企业中使用 Tableau Desktop 许可证？
- 是否共享或转让了任何许可证？
- 是否正在本不需要许可证的计算机上使用任何许可证？
- 特定用户是否在使用其许可证？
- 正在我的企业中使用哪些类型的许可证？

**注意：**为了获取有关许可证的数据，需要将 Tableau Desktop 的每份副本配置为将数据发送至 Tableau Server。通过使用脚本或第三方软件安装和配置 Tableau，此配置可以在安装时完成；或者通过修改注册表或属性列表文件，此配置可以在安装后完成。有关详细信息，请参见[配置 Tableau Desktop 许可证报告](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_reporting_admin.htm)。  
  
为了查看许可证数据，必须在 Tableau Server 上启用 Tableau Desktop 许可证报告。请参见[启用和配置 Tableau Desktop 许可证报告](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_reporting_admin.htm#enable)。

筛选器

- **产品密钥**。键入字符串来筛选仪表板，以只显示产品密钥中的任何地方包括该字符串的那些许可证。例如，若要仅查看以 TDTD 开头的许可证，请键入 TDTD 并按“返回”以筛选视图。单击字符串后面的 X 以重置筛选器。
- **操作**。使用此筛选器根据执行的操作来控制仪表板显示的内容。动作为**“激活”**、“使用”和“返回”（停用）。如果未选择“使用”操作，则顶部条形图中不显示任何内容。
- **部门**。使用此筛选器控制仪表板显示的许可证所属的部门。系统根据注册 Tableau Desktop 时所指定的“部门”值来填充此筛选器。
- **选择持续时间天数**。使用此滑块指定仪表板显示信息的持续时长天数。默认值为 183 天。

将光标悬停在前三个筛选器中的筛选器卡上时，将会显示一个下拉图标。单击此图标以指定视图是应该包括与筛选器匹配的数据（默认），还是排除与筛选器匹配的数据：

![带有两个选项的下拉菜单：“包括值”和“排除值”。](/tableau/current/zh-cn/server-linux/zh-cn/Img/filter_include_exclude.png)

## **谁在最近 <nn> 天使用过 Tableau？**

此仪表板区域显示各种类型的 Tableau Desktop 许可证（永久和短期）的条形图，以及指定时间期内使用每种许可证类型的用户数目。将光标悬停在许可证类型段上以查看许可证类型的说明。单击段来筛选仪表板的其余部分，以只显示该许可证类型。此动作既筛选显示已使用许可证的表，又筛选显示未使用许可证的表。例如，若要查看该时间期内使用的短期许可证的列表，请单击“短期”条。“已用过”和“未用过”列表会进行筛选，以仅显示短期许可证。

详细信息表显示在条形图下面。对于表中的每个行，动作图标显示在向您显示动作上次发生时间的时间线的右上方。

若要以某种格式查看基本数据列表，以便能够选择和复制像电子邮件或产品密钥之类的值，请单击许可证列表中的行，并单击“查看数据”图标：

![“查看数据”图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/view_data.png)

数据以摘要形式显示。单击“完整数据”以查看所有数据。从此视图中，您可以选择和复制单个值，或者将数据下载为文本文件。

## **最近 <nn> 天中未使用哪些许可证**

此仪表板区域显示了在指定时间期内没有使用的许可证的列表。时间线显示了上次使用日期。如果将光标悬停在上次使用标记上，则会向您提供信息，其中包括 Tableau 副本的注册用户。