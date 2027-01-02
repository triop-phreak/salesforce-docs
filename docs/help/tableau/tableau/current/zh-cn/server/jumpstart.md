---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c18650410a75057b29a71da1da3544511a73be0f7920144f310f1f5d8ef97410
title: 快速启动安装
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/jumpstart.md
canonical_url: https://help.tableau.com/current/server/zh-cn/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50431795e3b7a11e7c763eb2c5db515d49c1cdf0775ef6fe12a27f6ea3dddfb6
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 快速启动安装

本主题提供执行 Tableau Server 的基本快速启动安装所需的所有步骤。本文描述的配置用途是提供最快、最简单的途径以安装 Tableau Server。使用此过程作为方法，在实际部署服务器之前尝试 Tableau Server 安装、管理和用户体验。

**重要信息**：请勿将此过程用作将 Tableau Server 部署到生产环境中的独立资源。若要将 Tableau Server 部署到生产环境，请参见[安装和配置 Tableau Server](https://help.tableau.com/current/server/zh-cn/install_config_top.htm)中的内容。

本主题中的过程将安装使用本地身份存储的 Windows 版 Tableau Server 实例：

## 开始之前

查看[安装之前...](https://help.tableau.com/current/server/zh-cn/requ.htm)主题。本文中的过程假设您已经在合规的硬件上按照本主题中指定的环境要求安装了 Windows。

请注意，您安装该软件所在的计算机必须符合[Tableau Server 的最低硬件要求和推荐配置](https://help.tableau.com/current/server/zh-cn/server_hardware_min.htm)中规定的最低硬件要求。安装程序不会将 Tableau Server 安装到不符合最低硬件要求的系统上。

## 步骤 1：安装 Tableau Server 并启动 Tableau 服务管理器

1. 双击安装文件。
2. 按照屏幕指示完成安装并安装应用程序。
    
    ![安装程序允许您更改文件路径的图像](/tableau/current/zh-cn/server/zh-cn/Img/tsm-install-path.png)
    
    默认安装路径为 `C:\Program Files\Tableau\Tableau Server`。您可以通过浏览到或键入新路径来选择其他位置，包括其他驱动器。
    
    如果 Windows Defender 防火墙提示，请单击“允许访问”。您可能需要执行此操作多次才能完成安装。
3. 单击“下一步”。
    
    ![安装程序中的允许您更改安装类型的图像](/tableau/current/zh-cn/server/zh-cn/Img/tsm-install-type.png)
    
    在“服务器安装类型”页面上，可以指定您是在安装服务器安装的第一个节点，还是多节点安装中的附加节点。除非您在安装多节点 Tableau Server，否则无需将此项更改默认值（创建新的 Tableau Server 安装）。如果要安装多节点 Tableau Server，请参见[安装和配置附加节点](https://help.tableau.com/current/server/zh-cn/install_additional_nodes.htm)。
4. 单击“下一步”。
    
    ![安装程序中的允许您更改安装类型的图像](/tableau/current/zh-cn/server/zh-cn/Img/tsm-install-activation-type.png)
    
    在“产品激活类型”页面上，选择是否要使用授权运行 (ATR) 服务来激活 Tableau Server，然后单击“安装”。
5. 安装完成后，单击“完成”。安装程序随后将在安装 Tableau Server 的计算机上打开 TSM 配置网页。

## 步骤 2：激活并注册 Tableau Server

配置 Tableau Server 之前，您必须激活许可证并注册。有关更多详细信息，请参见[激活并注册 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate.htm)。

1. [登录到 Tableau 服务管理器 Web UI](https://help.tableau.com/current/server/zh-cn/sign_in_tsm.htm).
2. 在“**激活**”页面上，输入或粘贴您的产品密钥，并单击“**激活产品密钥**”。
    
    激活产品密钥后，它将显示在**“已激活的产品密钥”**下。
    
    ![Tableau Server 激活屏幕，其中有一个用于输入 20 个字符的许可证产品密钥的字段。](/tableau/current/zh-cn/server/zh-cn/Img/install_01_activate.png)
3. 若要激活另一个产品密钥，请输入新产品密钥，然后单击“激活产品密钥”。激活产品密钥后，它将显示在“已激活的产品密钥”下。
4. 产品密钥激活完成后，单击“下一步”。
    
    **注意**：如果您激活的产品密钥没有必要的容量（例如内核不足或仅是 Viewer（查看者）角色产品密钥），Tableau 服务管理器将显示 “应用的许可证不足”对话框。单击“激活另一个产品密钥”以添加另一个产品密钥，并增加 Tableau Server 安装的容量。
    
    ![有关 Tableau Server 部署的产品密钥激活不足的通知。](/tableau/current/zh-cn/server/zh-cn/Img/install_01_insufficient_product_keys.png)
5. 在“注册”页面上的字段中输入您的信息，然后单击“注册”。
    
    ![Tableau Server 激活向导的注册步骤，其中必填字段用于填写联系信息、公司信息和区域详细信息。](/tableau/current/zh-cn/server/zh-cn/Img/install_02_register.png)

## 步骤 3：配置本地身份存储

您必须配置身份存储设置。此过程通过将身份存储设置为本地身份验证来简化安装。有关自定义这些默认值的更多详细信息，请参见[配置初始节点设置](https://help.tableau.com/current/server/zh-cn/config_general.htm)。

![具有可定制安装设置的配置表单。](/tableau/current/zh-cn/server/zh-cn/Img/config_setup_default_win.png)

在此页上配置了选项之后，单击“初始化”。

初始化过程需要一段时间。初始化完成后，将显示以下页面：

![初始化完成成功对话框。](/tableau/current/zh-cn/server/zh-cn/Img/config_setup_initialize_complete.png)

## 步骤 4：添加管理员帐户

激活 Tableau Server 的最后一步是添加初始管理员帐户。管理员将具有服务器的完全访问权限，包括管理用户、组和项目的权限。有关更多详细信息，请参见[添加管理员帐户](https://help.tableau.com/current/server/zh-cn/startup.htm)。

Tableau Server 完成初始化后，安装程序将显示一个用于创建 Tableau Server 管理员的页面。

指定要用于管理帐户的名称和密码。

如果以远程方式进行安装，则必须登录到安装了 Tableau Server 的物理计算机上的 TSM，或者可以远程连接到该计算机，并从 shell 中运行 tabcmd [initialuser](https://help.tableau.com/current/server/zh-cn/tabcmd_cmd.htm#initialu) 命令。

使用在此步骤中创建的管理员帐户访问 Tableau Server 管理员网页。请参见[登录到 Tableau Server 管理区域](https://help.tableau.com/current/server/zh-cn/sign_in_server_admin.htm)。

## 步骤 5：验证安装

这是一个可选步骤，但验证 Tableau Server 是否正确安装并正常运行的一种好方法是查看内置的[管理视图](https://help.tableau.com/current/server/zh-cn/adminview.htm) 。