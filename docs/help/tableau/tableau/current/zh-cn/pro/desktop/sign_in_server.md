---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dc4381771d6a13f14d3b4e866a6905419fc91a6e8c0e0ba276aaafa82a1118b
title: 登录 Tableau Server 或 Tableau Online
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56cfa1a46b6452fe7f83ee526129d040d9c50de109cdbf3d3946b31b8a9ed755
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 从 Tableau Desktop 登录 Tableau Server 或 Tableau Cloud

若要访问 Tableau Server 或 Tableau Cloud 上的内容，您必须登录。

**注意：**您无法使用 Tableau Desktop Free Edition 登录到 Tableau Server 或 Tableau Cloud。有关 Free Edition 的详细信息，请参见[Tableau Desktop Public Edition、Free Edition 和 Professional Edition 功能比较](https://help.tableau.com/current/pro/desktop/zh-cn/desktop_comparison.htm "有关 Desktop 版本的帮助主题的链接")。

## 从 Tableau Desktop 登录

> [!TIP]
> 
> **提示**：**“服务器”**菜单适用于 Tableau Cloud 和 Tableau Server。

### 从 Tableau Desktop 登录到 Tableau Cloud

1. 在 Tableau Desktop 中，选择**“服务器”**\>**“登录”**。单击左下角的**“Tableau Cloud”**。
    
    ![“Tableau Server 登录”窗口，其中包含服务器地址、用户名和密码字段。“快速连接”下拉菜单打开，并突出显示服务器地址。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/online_quickconnect.png)
2. 如果您的站点设置为使用 Tableau 身份验证，请输入用于 Tableau Cloud 的用户名（电子邮件地址）和密码，然后单击“登录”。
    
    如果通过 Tableau 身份验证启用了多重身份验证 (MFA)，系统会提示您使用您在 MFA 注册过程中选择的验证来验证您的身份。验证您的身份后，您将被重定向到您的站点。
    
    **注意：** 
    
    - 如果您是第一次登录 Tableau Cloud 或注册 MFA，请参见[注册多重身份验证](https://help.tableau.com/current/online/zh-cn/to_signin.htm#mfa_register_user)。
    - 您必须运行 Tableau Desktop 2021.1 及更高版本才能将 MFA 与 Tableau 身份验证结合使用。
    - 您无法从 Tableau Desktop 登录 Tableau Cloud Manager (TCM)。
3. 如果您能够访问多个站点，请选择要使用的站点。
    
    ![Tableau Cloud 登录页面，其中包含用户名、用于站点选择的下拉菜单和登录按钮。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/online_signin.png)

### 从 Tableau Desktop 登录 Tableau Server

1. 在 Tableau Desktop 中，选择“服务器”\>“登录”。输入 Tableau 服务器的名称或地址，然后单击“连接”。
    
    ![“Tableau Server 登录”窗口，其中包含服务器地址字段、连接按钮和取消按钮](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/desktopserversignin.png)
2. 执行以下操作之一，具体取决于是否针对[身份池](https://help.tableau.com/current/server-linux/zh-cn/identity_pools.htm)配置了您的 Tableau Server：
    
    - 输入您的用户名和密码，然后单击“登录”。如果您能够访问多个站点，请选择要使用的站点。您也可以输入站点的名称并搜索该站点。
        
        ![“Tableau 登录”屏幕，其中包含用户名和密码字段。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/idpools_no_landing_page.png)
    - 在 Tableau Server 登陆页面上，选择适用于您的登录选项，输入您的用户名和密码，然后单击“登录”。
        
        ![Tableau 登录登陆页面为总承包商和顾问提供了单独的登录选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/idpools_landing_page.png)

## 使 Tableau Desktop 自动保持连接到 Tableau Cloud 或 Tableau Server

如果您未注销，则连接到 Tableau Cloud 或 Tableau Server 时，Tableau Desktop 会在会话之间使您保持登录状态。下一次启动 Tableau Desktop 时，您会自动登录到最新的连接。您可以轻松切换到其他可用服务器和站点连接。

您可以在两个地方查看您所登录到的服务器以及您的登录身份：

- **“服务器”**菜单显示您所登录到的服务器和站点。“注销（用户名）”显示您的登录身份。
    
    ![Tableau Server 菜单，显示打开工作簿、发布数据、注销等选项。菜单还显示用户当前的登录状态。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/qs_connecteddesktop_2.png)
- 状态栏也提供了此信息。将光标悬停在用户名上可查看当前服务器和站点。

### 切换服务器，切换站点

若要切换服务器，请在“服务器”菜单上单击“登录到其他服务器”，然后输入服务器名称和您的登录凭据。

如果您能够访问多个站点，请在“服务器”菜单中单击“登录到其他站点”。此选项仅适用于 Tableau Server 站点。

![窗口显示已登录到 Tableau 服务器的用户，并提供登录到另一台服务器或注销的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/qs_connecteddesktop_3.png)

### 注销或清除所有保存的连接

当您登录到服务器和站点时，Tableau Desktop 会在安全令牌中存储您的凭据，此令牌会记住您的连接。采用此令牌后，您可以直接访问服务器，而不必登录。

单击“服务器”>“注销”以清除当前连接的登录凭据。若要移除所有现有服务器连接，请单击“帮助”>“设置和性能”>“清除已保存的服务器登录”。

![一个菜单，显示清除已保存的服务器登录和禁用自动产品更新的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/qs_connecteddesktop_4.png)

如果从来没有想要保存服务器登录，则 Tableau Server 管理员可以更改服务器设置以便不允许连接的客户端。请注意，此设置还会影响其他 Tableau 客户端，如 Tableau Mobile。有关详细信息，请参见 Tableau Server 帮助中的[已连接设备的身份验证](https://help.tableau.com/current/server/zh-cn/help.htm#devices_connected_credentials.htm)。

### 疑难解答

#### 服务器的证书不受信任错误

使用 Tableau 凭据 (TableauID) 从 Tableau Desktop 登录到 Tableau Cloud 时，可能会发生以下错误：

“_服务器的证书不受信任。_”

当本地网络未配置为允许访问所需的 Tableau Cloud 域时，可能会出现此问题。为了解决此问题，请联系您的站点管理员配置网络以允许 Tableau Cloud 浏览器访问所需的域。有关必要域的完整列表，请参见 Tableau Desktop 和 Tableau Prep 部署指南中的[所需的地址、代理和端口](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_proxy.htm)。

## 从 Tableau Desktop 中切换用户帐户（仅限 Kerberos 身份验证）

如果您的组织将 Tableau Desktop 与 Kerberos 身份验证结合使用，并且身份验证未成功，则会提示您提供用户名和密码。若要为测试目的以其他用户身份登录，请完成这些步骤：

1. 在“服务器”菜单上，选择“切换用户”。
    
    ![Tableau Server 菜单，其中突出显示了“切换用户”选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/examples_tableauserver5.png)
2. 在 Tableau Server 的“登录”对话框中，提供新的用户名和密码。

若要稍后使用您的正常凭据登录，请选择“服务器” >“**切换到自己**”。

![Tableau Server 菜单，其中突出显示了“切换到自己”选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/examples_tableauserver4.png)

## 直接登录 Tableau Cloud 或 Tableau Server

您从浏览器访问 Tableau Cloud 或 Tableau Server 站点的方式可能因组织的设置而异。您可能需要转到您的站点或服务器（例如 online.tableau.com 或 https://mytableauserver）的 URL，或者您可能有单点登录服务。

### 在浏览器中使用另一个用户帐户登录

如果已登录到错误的帐户，您可以切换到另一个帐户。

1. 单击页面右上角用户菜单上的“注销”。
    
    ![注销选项](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/useracct_menus.png)
    
    **注意：**如果在 Tableau Server 用户菜单上未看到“注销”命令，您必须使用组织的外部身份提供程序 (IdP) 提供的注销接口。有关详细信息，请与管理员联系。
2. 键入您的用户名和密码，然后单击“登录”
    
    ![Tableau 登录屏幕。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/sign_in.png)

### 在浏览器中登录到特定站点（仅限 Tableau Server）

如果您是多个站点的成员，则在您登录到服务器时，会提示您选择站点。单击可见的站点名称或搜索名称以从匹配的站点列表中进行选择。

![Tableau 站点搜索。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/site_login_1.png)

当前站点的名称会显示在站点选择器上。

![站点菜单中显示的站点名称 ](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/site_menu_user_ex.png)