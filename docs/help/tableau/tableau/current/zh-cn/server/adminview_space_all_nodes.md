---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13f296cb7ea556af00b330cea415a37f5e7118174b0637295e52e07764b648da
title: 服务器磁盘空间
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/zh-cn/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 898377a05a5a670d65fe9dacbd95c865f9ad116c991939b1da443a06c4740f9d
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[跳转到主要内容](#main-content)

# 服务器磁盘空间

**注意：** 只有服务器管理员才能使用此视图。若要访问多站点部署上的服务器页面，请单击站点菜单，然后选择**“管理所有站点”**。有关如何导航到管理视图的信息，请参见[管理视图](https://help.tableau.com/current/server/zh-cn/adminview.htm) 。

使用“服务器磁盘空间”视图查看在运行 Tableau Server 的一个或多个计算机上使用的磁盘空间量，其中磁盘空间仅指安装 Tableau Server 的分区。您也可以使用此视图确定磁盘空间使用量的突然变化。

此视图以十进制 GB 值的形式报告磁盘空间使用量。如果 Tableau Server 计算机的操作系统使用二进制 GB 报告该值，则数量可能会有所不同。

对于分布式安装，此视图显示了关于群集中的每台计算机的信息。

![条形图显示最近的磁盘空间使用情况，而折线图显示过去一个月内五台不同服务器的可用磁盘空间使用情况（以 GB 为单位）。](/tableau/current/zh-cn/server/zh-cn/Img/adminview_space_all_nodes.png)

“服务器磁盘空间”视图包括两个图表：

- **最近磁盘空间使用量如何？**— 该图表以千兆字节和百分比形式显示了过去 30 天的磁盘空间使用量。磁盘空间仅指安装 Tableau Server 的分区。
- **上个月的可用磁盘空间趋势如何？**— 此图表显示了上个月磁盘空间使用量的变化。将指针停留在一条线上，以查看此时刻确切的可用磁盘空间量。

当 Tableau Server 磁盘空间不足时，您可以删除文件来释放空间。

有关详细信息，请参见[Tableau Server 节点上的磁盘空间使用情况疑难解答](https://help.tableau.com/current/server/zh-cn/trouble_disk_space.htm)

**提示：**您可以让 Tableau Server 在可用磁盘空间低于指定阈值时通知您。有关详细信息，请参见[配置服务器事件通知](https://help.tableau.com/current/server/zh-cn/email.htm)。