---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 599b13a412b6ea636e6cec3550e9295468ecdc9554640e53975a19b411ef38f0
title: 登录 Tableau Cloud Manager
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/cloud_manager_signin.md
canonical_url: https://help.tableau.com/current/online/zh-cn/cloud_manager_signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0fa3e9e567de85afa8126cb798b4325987d851909db31bc10570c7fdfe2dc2e
description: Sign in to Tableau Cloud Manager and navigate between sites and tenants after authenticating.
---
[跳转到主要内容](#main-content)

# 登录 Tableau Cloud Manager

云管理员可以从 Tableau Cloud 登录页面登录 Tableau Cloud Manager (TCM)。如果您有权访问多个资源（例如站点或租户），则可以在经过身份验证后通过站点选择器菜单在它们之间导航。当您被添加为云管理员后，您会收到一封电子邮件，其中包含访问 TCM 的链接。有关添加用户的详细信息，请参见[使用 Tableau Cloud Manager 管理用户](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm)。

## 登录选项和步骤

根据 Tableau Cloud Manager (TCM) 的设置方式，您将使用以下方式之一以云管理员身份登录（也称为_身份验证_类型）：

- **单点登录**
    
    单点登录 (SSO) 意味着 TCM 被设置为使用您用于公司中其他应用程序的相同用户名和密码（凭据）。
    
    使用SSO，您的凭据由第三方身份提供程序 (IdP) 在 Tableau 之外进行管理。登录 TCM 时，是 IdP 让 Tableau 知道您是经过批准的用户。TCM 支持通过 Google，OIDC、Salesforce 和 SAML 进行身份验证。

- **带有 MFA 的 Tableau**
    
    当通过 Tableau 身份验证（也称为 TableauID）启用多重身份验证 (MFA) 时，您可以结合使用带有 MFA 的 Tableau 凭据和验证方法来访问 TCM 。
    
    TableauID 凭据由用于访问 TCM 的电子邮件地址和密码组成。利用这些凭据，您还可以访问 Tableau 网站上的其他内容（例如白皮书）。您可以在注册 MFA 后选择一种验证方式。有关详细信息，请参见[注册多重身份验证](#mfa-register-user)。

### 如何知道 TCM 使用何种类型的凭据

如果 Tableau Cloud Manager (TCM) 设置为单点登录 (SSO) 凭据，云管理员会通知您，您可以使用与登录组织中其他应用程序相同的用户名和密码。

如果 TCM 未设置 SSO，您可以使用带有 MFA 的 Tableau 登录。在这种情况下，您会收到一封访问 TCM 的电子邮件邀请。单击电子邮件中的链接时，您可以创建密码。该电子邮件地址和密码将成为您的 TableauID。然后，系统会提示您注册至少一种验证方法，用于在您每次登录时确认您的身份。

### 登录 Tableau Cloud Manager

根据身份验证类型执行以下操作之一：

#### 对于 SSO

1. 在 [ableau Cloud Manager 登录](https://cloudmanager.tableau.com/)页面上，输入您的电子邮件地址，然后单击“登录”。
2. 输入要访问的 Tableau Cloud Manager (TCM) 的统一资源标识符 (URI)，然后单击“继续”。您将被定向到身份提供程序的登录表单以完成身份验证。
    
    URI 是 TCM 的唯一标识符，并在进行身份验证后显示在 URL 中。例如，https://**cloudmanageruri**.cloudmanager.tableau.com。为了快速重定向并向 TCM 进行身份验证，请将 URL 加入书签。
    
    **注意：**如果您不记得 Cloud Manager URI，请单击“忘记 URI”并按照说明验证您的电子邮件地址。五分钟内只能发出一个验证码。如果您没有看到电子邮件，请检查垃圾邮件文件夹中是否有来自 Tableau 的消息。请务必正确输入验证码，因为多次错误尝试可能会导致验证码过期。验证后，您将被重定向到显示与您的用户名相关联的 TCM 和站点的列表。在此客户端上，30 天内您无需再次验证您的电子邮件地址。

#### 对于带有 MFA 的 Tableau

1. 在 [Tableau Cloud Manager 登录](https://cloudmanager.tableau.com/)页面上，输入您的电子邮件地址和密码，然后单击“登录”。
2. 输入要访问的 Tableau Cloud Manager (TCM) 的统一资源标识符 (URI)，然后单击“继续”。
3. 输入您的密码，并再次单击“登录”。
4. 若要完成登录过程，请按照 Tableau Cloud 提示使用您在 MFA 注册期间选择的方法验证您的身份。
    
    - 如果您是第一次登录 TCM 或注册 MFA，请参见[注册多重身份验证](#mfa-register-user)。
    - 如果您在登录 TCM 时只注册了一种验证方法（内置验证器、安全密钥或恢复代码），系统将提示您注册其他备用验证方法。

### 注销

若要注销，请在任意页面的右上角中选择您的显示名称，然后选择“注销”。

![](/tableau/current/zh-cn/online/zh-cn/Img/to_signout.png)

如果 Tableau Cloud Manager (TCM) 使用单点登录，并且您没有看到注销选项，请关闭浏览器标签页或窗口。如果TCM和管理公司用户信息的身份提供程序未配置为支持单点注销，则不会显示注销链接。

## 记住您的登录凭据

如果希望 Tableau Cloud 记住您的用户名，请在登录页面上选择“记住我”。这将在您下次登录时填充您的用户名，但您仍需要输入密码。

对于 SSO 身份验证，Tableau 会记住您的用户名并设置默认的 Tableau Cloud Manager (TCM)。当您再次登录时，您的用户名将被填充，并且您会被重定向到 IdP 进行身份验证，而不会提示您输入 Cloud Manager URI。

在这两种情况下，如果出现以下情况，默认 TCM 将被替换：

- 您登录到不同的 TCM 并再次选择“记住我”。
- 您使用深层链接（指向特定页面的 URL）来访问 Tableau Cloud，并在登录该 TCM 时选择“记住我”。

若要让 Tableau Cloud 忘记您的用户信息，请清除 Web 浏览器的 Cookie。

## 注册多重身份验证

为了帮助确保帐户安全，多重身份验证 (MFA) 是所有 Tableau Cloud 帐户的必需安全措施。启用 MFA 后，每次登录 Tableau Cloud Manager 时，必须注册至少一种身份确认验证方法。

MFA 是一种安全的帐户身份验证方法，它要求您在登录 Tableau Cloud 时通过提供两条或更多条验证信息（也称为“因素”）来证明您的身份。第一个因素是您用于登录 Tableau Cloud 的用户名和密码（即您的 TableauID 凭据）。附加因素是由身份验证程序应用软件生成的代码，例如 Salesforce Authenticator 或第三方基于时间的一次性密码 (TOTP) 应用软件。

若要比较支持的验证方法并查看使用要求，请参见 Salesforce 帮助中的[多重身份验证的验证方法](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm)。

重要信息：

- 在大多数情况下，Tableau Cloud 的验证方法是您必须在手机上安装的移动身份验证程序应用软件。
- 仅在注册初始验证方法集后，您才可以使用恢复代码选项。

注册 MFA：

1. 使用您的用户名和密码登录到 Tableau Cloud Manager。系统会提示您注册 MFA。
2. 选择验证方法。
    
    例如，单击“Salesforce Authenticator”。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/mfa_methods_prompt.png)
3. 按照对话框中的步骤将选定的验证方法与您的 Tableau Cloud 帐户相关联。
    
    举例来说，如果您在步骤 2 中选择了 Salesforce Authenticator 应用软件，系统会提示您执行以下操作：
    
    1. 在 iOS 或 Android 移动设备上，从 App Store 或 Google Play 下载并安装免费的 Salesforce Authenticator 应用软件。
    2. 在移动设备上，应用软件安装完成后，打开应用软件并点按“添加帐户”。
    3. 在 Tableau Cloud 中的对话框中输入应用软件中的两个词短语，然后单击“连接”。
        
        ![](/tableau/current/zh-cn/online/zh-cn/Img/mfa_methods_sfauth_prompt.png)
4. 为了完成登录过程，Tableau Cloud 会提示您通过移动设备上的身份验证器应用程序批准请求。接受请求即表示您在验证您的身份。然后您将被重定向到 Tableau Cloud Manager。
    
    举例来说，如果使用 Salesforce Authenticator 验证方法，请执行以下操作：
    
    1. 当 Tableau Cloud 向您显示以下提示时，响应移动设备上的推送通知。
        
        ![](/tableau/current/zh-cn/online/zh-cn/Img/mfa_desktop_prompt.png)
    2. 在 Salesforce 身份验证器应用程序中，验证请求详细信息是否正确。
    3. 点按“批准”。您将被重定向到 Tableau Cloud Manager。