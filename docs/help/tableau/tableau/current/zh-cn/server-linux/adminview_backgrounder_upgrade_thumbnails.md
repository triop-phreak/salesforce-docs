---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad586ba6fd2a1e540137973cea848a6b4af7c322747fb78a52f08e00a75f33c4
title: “升级缩略图”作业
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_backgrounder_upgrade_thumbnails.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrounder_upgrade_thumbnails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a90d849e9069a2e30fc85b70a8ffa2a0175da5324abab1e7edfda6f3830e8472
description: Understand the Upgrade Thumbnails backgrounder job that refreshes higher-resolution thumbnails after upgrade.
---
[跳转到主要内容](#main-content)

# “升级缩略图”作业

在 Tableau Server 版本 2019.1 及更高版本中，工作簿和视图使用更高分辨率的缩略图。升级到 Tableau Server 版本 2019.1 或更高版本时，后台程序将运行“排队缩略图升级”作业和“升级缩略图”作业，后者将刷新自 Tableau 版本 2018.2 以来未编辑或发布的任何视图的缩略图，并将它们从低分辨率缩略图图像（192 x192 像素）转换为高分辨率缩略图图像（300 x 300 像素），如下图中所示。

**注意：**从 Tableau Server 版本 2020.2 及更高版本开始，默认情况下将关闭“升级缩略图”作业。服务器管理员可以使用 tabcmd 运行“升级缩略图”作业。有关详细信息，请参见[upgradethumbnails](https://help.tableau.com/current/server-linux/zh-cn/tabcmd_cmd.htm#upgradethumbnails)。

![各国各种健康指标的热图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_backgrounder_upgrade_thumnails.png)

当“升级缩略图”作业刷新缩略图图像时，视图的修改日期将更改为与缩略图更新日期相匹配。“升级缩略图”作业在更新包含的视图的缩略图时不会更改工作簿的修改日期。

根据您拥有的工作簿的数量，“升级缩略图”作业可能要运行几分钟到几个小时。您可能会注意到，在“升级缩略图”作业运行期间，后台程序节点上的 CPU 使用率要比平常高。您还可能会注意到，在“升级缩略图”作业处理工作簿中使用的所有缩略图的同时，缩略图可能会在升级到 Tableau Server 2019.1 或更高版本后以低分辨率显示长达一周时间。我们建议您在备份 Tableau Server 之前等待“升级缩略图”作业完成。

“升级缩略图”作业第一次运行后，它将按预定义的每周计划运行。“升级缩略图”作业以最低优先级运行，并将在 background\_jobs 表中为每个工作簿创建一个任务，以便升级任何低分辨率缩略图。每周“升级缩略图”作业运行时，会自动清理 Tableau Desktop 版本 2018.3 及更低版本发布到 Tableau Server 的低分辨率缩略图。

## 疑难解答

您可以使用[“非数据提取后台任务”管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrnd_nonextract.htm)检查“升级缩略图”作业的状态。“升级缩略图”作业可能显示成功或错误状态。

“升级缩略图”作业失败，或者该作业完成，但某些缩略图仍为低分辨率。

如果您的凭据错误，“升级缩略图”作业可能会显示错误状态。在这种情况下，工作簿缩略图将仍然以模糊的低分辨率（192 x192 像素）显示。更新您的凭据，“升级缩略图”作业将在下次运行时更新工作簿缩略图。