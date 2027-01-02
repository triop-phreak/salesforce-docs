---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bb0ffa9bc0d06541eaebe05cebf9e5863677924a1f27e9d475b560b9d8e641d
title: 启用运行身份服务帐户以充当操作系统
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/zh-cn/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d63ab15eb958507da1fbbb91cb11317961096b6823348be693af72cc322d9a2c
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[跳转到主要内容](#main-content)

# 启用运行身份服务帐户以充当操作系统

要将 Kerberos 委派与 Tableau Server 一起使用，您必须将运行身份服务帐户配置为在每个 Tableau Server 节点上充当操作系统。

1. 在运行 Tableau Server 的计算机上，选择“开始”>“控制面板”>“管理工具”>“本地安全策略”。
2. 在“本地安全设置”窗口中，展开“本地策略”，单击“用户权限分配”，然后右键单击“以操作系统方式执行”并选择“属性”。
    
    ![“本地安全策略”窗口，显示用户权限分配设置，并突出显示“以操作系统方式执行””设置。](/tableau/current/zh-cn/server/zh-cn/Img/runas_os.png)
3. 在“以操作系统方式执行 - 属性”窗口中，单击“添加用户或组”。
4. 键入 Tableau Server 运行身份服务帐户的 `<domain>\<username>`（例如：`MYCOMPANY\tableau_server`），然后单击“检查名称”。
5. 当帐户解析正确时，会带有下划线。单击“确定”。
6. 单击“确定”关闭“本地安全策略”窗口。