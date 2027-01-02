---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ada042444b3d8e57cc386b9dfcb5089a3eac8c0390d3c929ca1d579698fb38a
title: 卸载 Tableau Server 独立网关
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/zh-cn/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d856dd594db115c61a483314fa3af2dcb0cc3d79bd767a77d7be1804b351c71c
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 卸载 Tableau Server 独立网关

本主题将引导您完成卸载 Tableau Server 独立网关的过程。

## 卸载独立网关

卸载独立网关是一个两步过程：

1. 使用 TSM 在 Tableau Server 中禁用独立网关实例。
    
    若要在 Tableau Server 中禁用独立网关，请在初始 Tableau Server 节点的命令提示符处运行此命令：
    
    tsm topology external-services gateway disable
2. 从运行它的计算机上卸载您正在升级的独立网关实例。
    
    若要从 Windows 计算机卸载独立网关，请运行安装程序并选择“卸载”。当安装程序完成时，独立网关已被卸载。

若要卸载独立网关的实例，请使用 TSM 从服务器集群中将其移除，然后在完全重新配置 Tableau Server 后，从安装独立网关的计算机上卸载独立网关。当您使用 TSM 从 Tableau Server 中移除实例时，TSM 不再向独立网关实例发送任何通信，因此独立网关不知道任何配置更改。但独立网关会继续根据上次已知的配置做出响应，并且 Tableau Server 会继续接受这些响应。您还需要从运行它的计算机中移除独立网关实例。