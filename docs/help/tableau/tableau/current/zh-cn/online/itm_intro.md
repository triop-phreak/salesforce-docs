---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee175e79264b47ff900b36dc4c8c810cdbbf324d452abe196bacf2925663411c
title: 关于 Advanced Management
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/zh-cn/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 841a1d6cefcce15d8b14794dc8eb6d318a33a4491a6f081cbfb93b48c29c58df
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 关于 Tableau Cloud 上的 Tableau Advanced Management

**重要信息：**自 2024 年 9 月 16 日起，Advanced Management 不再作为独立的附加选项提供。仅当您先前购买了 Advanced Management，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Advanced Management 功能才可用。

Tableau Advanced Management 是一组功能，旨在为您的 Tableau Cloud 部署提供增强的安全性、可管理性和可扩展性功能。

## Advanced Management 许可

Advanced Management 在 Tableau Cloud 中作为 Tableau Enterpris、Tableau Cloud+ 或 Tableau+ Bundle 的一部分，按部署进行许可。

- Advanced Management 只能用于 Tableau Cloud 部署。有关如何为现有 Tableau Cloud 部署购买 Advanced Management 的详细信息，请与您的客户经理联系。
- 如果 Advanced Management 已移除或从您的部署中停用时，您将无法再使用与 Advanced Management 关联的功能。

## 功能表

下表列出了 Advanced Management 附带的功能：

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>功能</th><th>描述</th><th>使用该功能的要求</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 提供了一种在 <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> 部署的 Tableau 项目之间复制或迁移内容的简便方式。<p>有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/cmt-intro.htm" class="xref">关于 Tableau Content Migration Tool</a>。</p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 必须安装在支持 .NET 4.6.1 的 Microsoft Windows 版本（Windows 7 或更高版本、Windows Server 2008R2 或更高版本）上。</li></ul></td></tr><tr><td>活动日志</td><td>活动日志记录租户和站点级别的事件，以供进一步审核和分析。根据您要查看的事件，使用 Tableau Cloud Manager (TCM) REST API 或 Amazon Simple Storage Service (S3) 访问日志数据。数据更新时间不到 15 分钟，保留时间长达 365 天。<p>有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/activity_log_overview.htm" class="xref">活动日志</a>。</p></td><td><ul><li><p>TCM REST API：需要具有云管理员角色的 Tableau 用户和能够进行 API 调用的客户端。有关详细信息，请参见 <a href="https://help.tableau.com/current/api/cloud-manager/zh-cn/index.html" target="_blank">TCM REST API 概述</a>。</p></li><li><p>Amazon S3：需要 Amazon Web Services (AWS) 帐户、用于接收数据的 Amazon S3 存储桶，以及 AWS Key Management Service 密钥。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm" class="xref">设置活动日志</a>。</p></li></ul></td></tr><tr><td>“在线管理见解”数据保留</td><td>“在线管理见解”数据源最多可保留 365 天的站点数据。<p>有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/adminview_insights.htm" class="xref">使用“在线管理见解”创建自定义视图</a>。</p></td><td>&nbsp;</td></tr><tr><td>客户管理的加密密钥</td><td>客户管理的加密密钥允许您使用客户管理的站点特定密钥加密站点数据提取，从而为您提供额外的安全性。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/to_customer_managed_encryption_keys.htm" class="xref">客户管理的加密密钥</a>。</td><td>&nbsp;</td></tr><tr><td>增加了站点容量</td><td>利用 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>，您获得许可的站点的容量在以下方面会增加：<ul><li>存储高达 5 TB</li><li>建议文件大小为 25 GB</li></ul><p>有关站点容量的详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm" class="xref">Tableau Cloud 容量</a>。</p></td><td>&nbsp;</td></tr></tbody></table>

## 此部分中的其他文章