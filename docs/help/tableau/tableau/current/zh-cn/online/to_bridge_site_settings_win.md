---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3161545fd6351d9bac767777da826592931f796eab0703ba092f0659e571de2a
title: 更改 Windows 客户端服务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 686d21455f4bda078ec08807c18db9fc637851c8808249a05800f52e5b6019f2
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 更改 Windows 客户端服务

为了将客户端包含在池中，客户端应以 Windows 服务形式运行（“服务”模式）。默认情况下，客户端设置为以 Windows 服务形式运行，以便它可以在后台对实时查询和刷新进行负载平衡，而无需专门的用户登录到计算机。客户端要以 Windows 服务形式运行，运行客户端的 Windows 用户帐户必须是计算机上“本地管理员”组的成员。

**注意：**如果您是数据源所有者并自行管理客户端，则您的客户端将不会包含在池中。但是，如果您希望即使在未登录到计算机的情况下 Bridge（旧版）计划也在后台运行，则客户端必须以 Windows 服务形式运行（“服务”模式）。

1. 打开 Windows 系统托盘，然后单击 Tableau Bridge 图标以打开客户端。
2. 从“模式”下拉菜单中，选择“服务”。将显示登录窗口。
    
    ![以 Windows 服务形式持续运行 Tableau Bridge](/tableau/current/zh-cn/online/zh-cn/Img/to_sync_run_as_service.png)
3. 输入您的本地管理员凭据。
    
    在您的 Windows 服务列表中，Bridge 显示为“Tableau Bridge 服务”。您可以在 Windows 服务控制台中或在任务管理器中的“服务”选项卡上看到此项。

### 重新启动 Windows 客户端

您重新启动客户端的方式取决于客户端是在应用程序模式还是服务模式下运行。

- 对于应用程序模式：从客户端菜单中选择“退出”。
- 对于服务模式：从“模式”下拉菜单中选择“应用程序”；从客户端菜单中选择“退出”。在对话框中，选中“退出客户端并停止活动”复选框，然后单击“关闭”。
- ![一个对话框，警告关闭 Tableau Bridge 客户端将停止实时查询和计划的刷新操作。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_exit_service.png)

### 取消链接 Windows 客户端

右键单击 Windows 系统托盘中的 Bridge 图标，然后选择“取消链接”。

![菜单显示“帮助”、“取消链接”和“退出”选项。](/tableau/current/zh-cn/online/zh-cn/Img/to_sync_unlink.png)

有关“取消链接”选项的详细信息，请参见[通过 Bridge 停止使数据保持最新](https://help.tableau.com/current/online/zh-cn/to_sync_signout_unlink.htm#unlink-effects)。

### 停止以 Windows 服务形式运行 Bridge

若要阻止客户端以服务形式运行，请更改其模式。

1. 打开 Windows 系统托盘，然后单击 Tableau Bridge 图标以打开客户端。
2. 从“模式”下拉菜单中，选择“应用程序”。
    
    ![以应用程序而不是服务形式运行 Tableau Bridge。](/tableau/current/zh-cn/online/zh-cn/Img/to_sync_revert_to_application.png)

当客户端在“应用程序”模式下运行时，只有当用户在客户端从中运行的计算机上登录到 Windows 用户帐户时，实时查询和计划刷新才能运行。

### 切换与客户端关联的站点

如果您希望使用客户端使发布到其他 Tableau Cloud 站点的内容保持最新，则可以取消链接现有客户端，并从客户端中向新站点进行身份验证。

1. 打开 Windows 系统托盘，然后单击 Tableau Bridge 图标以打开客户端。
2. 从下拉菜单中，选择“取消链接”。
    
    ![取消链接以移除所有数据信息并停止发送刷新到 Tableau Cloud](/tableau/current/zh-cn/online/zh-cn/Img/to_sync_unlink.png)  
    
    “取消链接”会从使用 Bridge（旧版）计划、计划和连接信息的客户端中移除数据源列表。
3. 打开 Windows 系统托盘，然后单击 Tableau Bridge 图标以打开客户端。
4. 出现提示时，使用站点管理员凭据登录到新站点。
5. 执行以下一项或两项操作来配置客户端：
    
    - 如果此客户端刷新与特定客户端关联的数据源，请要求数据源所有者重新配置其数据源并刷新计划。
    - 如果希望此客户端促进实时连接或使用 Online 计划的数据提取连接，请确保新客户端是池的一部分。有关详细信息，请参见[配置池](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm)

取消链接客户端时，可能还需要为客户端刷新的数据源移除 Bridge（旧版）计划。其他数据源仍然有由池中的其他注册客户端执行的数据新鲜度任务。

有关详细信息，请参见[通过 Bridge 停止使数据保持最新](https://help.tableau.com/current/online/zh-cn/to_sync_signout_unlink.htm#unlink-effects)。