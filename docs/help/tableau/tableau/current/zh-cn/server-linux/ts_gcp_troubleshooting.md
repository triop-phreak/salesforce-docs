---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f2421e18d3d30b7d787bd7761f97f6feb5975bf0e7c83f57ac4ab9abd088d5e
title: Google 云平台上的 Tableau Server 疑难解答
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_gcp_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_gcp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a7d445420b4a75b54906d625f398453e0ed8ab5aefcdb76f2236a601ff78b90
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# Google 云平台上的 Tableau Server 疑难解答

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

如果在使用 Google 云计算引擎 (GCE) 虚拟机 (VM) 上的 Tableau Server 或在安装之后访问 Tableau Server 遇到问题，请查看以下疑难解答提示。

- **无法从远程浏览器中访问服务器**
    
    以下一个或多个问题可能会使您无法从远程浏览器中访问服务器：
    
    - 登录到实例并确保服务器正在运行。
    - 在 GCP 计算引擎控制台中，确保配置一个端点以允许进入实例的 HTTP 流量。
- **您收到以下错误消息：Tableau Server 未获许可**
    
    如果在未先停用许可证的情况下关闭实例，则可能出现此错误。请与 [Tableau 支持部门](http://www.tableau.com/zh-cn/support/request)联系。
- **Tableau Server 未使用所有 CPU 内核**
    
    在使用 Tableau Server 基于内核的许可时，可能会出现以下一个或多个症状：
    
    - 在安装 Tableau Server 时，对于运行 Tableau Server 的计算机，安装程序显示的内核数可能比预期显示的内核数少。
    - 在 Tableau Server 的“许可证”页面上，“正在使用的许可证”下列出的内核数比预期显示的内核数少。
    - 运行 `tsm licenses list` 时，Tableau Server 报告的内核数可能比预期显示的内核数少。
    
    有关详细信息，请参见 [Tableau Server 未识别所有内核](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=zh-cn)。