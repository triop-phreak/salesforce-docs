---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0fa402fbdb9f6dae94f1de002ee69cbfaf24143af40f130232bb43867bf8065
title: 开始之前需要的内容：
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6e8a5f00720dcf9743c6e548a5b395396fea99e59620d8e6343da6dcb394ad8
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 开始之前需要的内容：

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在 Microsoft Azure 上部署 Tableau Server 之前，您必须具有以下内容：

- Microsoft Azure 订阅。如果还没有订阅，您可以在 [Microsoft Azure 免费试用](https://azure.microsoft.com/zh-cn/pricing/free-trial/)网站上注册免费试用。
- Tableau Server 许可证。
    
    - 对于独立 Tableau Server 部署，您必须[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)获取产品密钥。
    - 对于基于群集的部署，您需要基于用户的许可证（其涵盖 Tableau Server 的所有授权用户）、基于内核的许可证（至少 16 个内核）或 Tableau Server 订阅许可证。若要获得产品密钥，请[联系销售人员](https://www.tableau.com/zh-cn/about/contact#contact_sales)。
    
    有关 Tableau Server 许可选项的详细信息，请参见[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm)。
- 计算机上安装的安全 Shell (SSH) 客户端或远程桌面协议 (RDP) 客户端。如果您从运行 Microsoft Windows 的计算机中进行连接，则将需要安装 SSH 客户端（例如 [PuTTY](http://www.putty.org/)）或远程桌面协议 (RDP) 客户端（例如 [xrdp](http://www.xrdp.org/)），以连接到运行 Linux 的 Azure VM。有关详细信息，请参见 Microsoft Azure 网站上的[安装和配置远程桌面以连接到 Azure 中的 Linux VM](https://docs.microsoft.com/zh-cn/azure/virtual-machines/linux/use-remote-desktop)。
- Tableau Server 安装程序。可以从 [Tableau Server 试用版下载](https://www.tableau.com/zh-cn/products/server/download)页面下载安装程序。