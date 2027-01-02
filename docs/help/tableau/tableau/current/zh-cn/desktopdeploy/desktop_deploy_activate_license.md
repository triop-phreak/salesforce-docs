---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 513fc8500c5278c849e8d49cfe9256ece5f85d67251dcfe2975ceeb4e8356979
title: 通过用户界面注册和激活
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9867408f9f7a8a169968a18c6bdfca2c11615e87084afb0feb4dec79a51364bd
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# 通过用户界面注册和激活

安装过程完成后，下一步是注册并激活产品。

**注意：**Tableau Desktop Free Edition 不需要激活，但系统会提示您登录 Tableau.com 进行注册。

您可以使用以下选项之一来激活许可证：

- **通过用户界面**：按照本主题中的说明操作。您需要之前保存的产品密钥。如果安装产品的计算机能够访问 Internet，安装过程将引导您激活产品。
- **使用 基于登录名的许可证管理**：如果通过启用了基于登录名的许可证管理的产品密钥使用 Tableau Server，您只需单击便可激活 Tableau Desktop 和 Tableau Prep Builder。有关详细信息，请参见[基于登录名的许可证管理](https://help.tableau.com/current/server/zh-cn/license_lblm.htm)。
- **脱机安装：**如果要在无法访问 Internet 的计算机上安装产品，或者您的公司防火墙或代理限制访问 `licensing.tableau.com` 站点，请按照[脱机激活产品](#offline)中的附加说明进行操作来完成激活过程。若要脱机激活 Tableau Prep Builder，您必须使用 Tableau Desktop。
- **通过命令行**：有关说明，请参见[激活 Tableau Desktop 和 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_automate.htm#license)以及[注册 Tableau Desktop 和 Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_automate.htm#register)。
- **在线激活**：如果您有 Tableau Cloud，请登录到 Tableau Cloud 激活和使用 Tableau Desktop 或 Tableau Prep Builder。有关详细信息，请参见[激活 Tableau Cloud 站点](https://www.tableau.com/zh-cn/support/online-admin/license-based-management)。

**注意**：若要移动或停用您的产品密钥，请参见[转移或停用产品密钥](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_move_or_deactivate.htm)。[转移或停用产品密钥](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_move_or_deactivate.htm)

如果您是 Tableau Cloud 客户或启用了 LBLM（基于登录的许可证管理）的 Tableau Server 客户，或者您购买了 Creator 许可证，请按照以下步骤操作。

1. 安装过程完成后，打开 Tableau Desktop。这将启动“Tableau 注册”表单，您可以在其中注册并激活产品。
2. 填写注册表单上的字段，然后单击“激活 Tableau”。
    
    ![Tableau Prep Builder 试用版注册表单。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/OfflineActivation_ActivateDialogRegTab.png)
3. 选择以下选项之一：
    
    - 免费使用 Tableau：随时使用 Tableau Desktop Free Edition。随时激活付费许可证以访问包括共享和发布在内的全部功能。
    - 使用产品密钥激活：如果使用用户界面激活并且有产品密钥，请使用此选项。
    - 通过登录到服务器激活：如果使用 基于登录名的许可证管理 来激活产品，请使用此选项。
    
    ![Tableau 激活屏幕，其中包含使用产品密钥或登录服务器的选项](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_offline_act.png)

- **免费使用 Tableau**：登录或创建 Tableau 帐户以安装 Tableau Desktop Free Edition。
- **使用产品密钥激活**：如果您使用产品密钥激活，请删除“输入产品密钥”字段中的任何现有文本。（从您在[查找产品密钥](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_product_key.htm)过程中所保存到的位置）复制产品密钥并粘贴到文本框中，然后单击“激活”。
    
    ![要求输入产品密钥的 Tableau 激活页面。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_activation_product_key.png)
    
    将出现用于完成激活过程的第二个屏幕。单击“继续”以完成该过程。
    
    ![确认 Tableau 已成功激活的绿色复选标记。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_activation_success.png)
    
    如果 Tableau 无法连接到验证该产品密钥的站点，则它无法完成激活，并且您必须脱机激活产品。按照[脱机激活产品](#offline)中的说明进行操作，完成激活过程。

- **通过登录到服务器激活**：如果使用 基于登录名的许可证管理 激活，请输入服务器的 URL，并单击“连接”。
    
    ![Tableau 的服务器登录窗口，其中包含用于输入服务器地址的字段以及用于连接或取消的按钮。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_activate_reg.png)
    
    登录到服务器，然后根据需要填写注册页面，并单击“注册”。
    
    ![Tableau 的登录页面，其中包含用户名、密码字段和登录按钮。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_activate_lblm2.png)

- **通过登录 Tableau Cloud 服务器激活**：如果您使用 Tableau Cloud 激活，请单击“Tableau Cloud”。
    
    ![Tableau 的服务器登录窗口，其中包含用于输入服务器地址的字段以及用于连接或取消的按钮。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_activate_reg.png)
    
    登录您的 Tableau Cloud 帐户。
    
    ![Tableau Cloud 的登录屏幕，显示一个表单，供用户输入其电子邮件地址并登录。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_activate_cloud.png)

1. 启动 Tableau Prep Builder。
2. 在“激活”页面中，选择以下选项之一：
    
    - 开始试用：如果您没有产品密钥但想要试用 Tableau Prep Builder，请选择此选项。
    - 使用产品密钥激活：如果使用用户界面激活并且有产品密钥，请使用此选项。
    - 通过登录到服务器激活：如果使用 基于登录名的许可证管理 来激活产品，请使用此选项。
    - 购买许可证：选择此选项可导航到 Tableau 网站以购买许可证。
    
    ![Tableau Prep Builder 激活窗口解释了如何激活该软件。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_activate.png)

- **使用产品密钥激活**：如果使用产品密钥激活，请删除“输入产品密钥”字段中的任何现有文本，将您的产品密钥（从您在[查找产品密钥](https://help.tableau.com/current/desktopdeploy/zh-cn/desktop_deploy_product_key.htm)过程中所保存到的位置）复制并粘贴到文本框中，然后单击“激活”。

> ![Tableau Prep Builder 产品密钥激活对话框。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_productkey.png)

> 填写注册表单，然后单击“注册”。
> 
> ![Tableau Prep Builder 试用版注册表单。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **使用 基于登录名的许可证管理 激活**：如果使用 基于登录名的许可证管理 激活，请输入 Tableau Server 或 Tableau Cloud 的 URL，并单击“连接”。

> ![Tableau Prep Builder 激活屏幕，提示输入服务器 URL 来激活产品。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_prep_activate.png)

> 登录您的服务器。

> ![Tableau 的登录页面，其中包含用户名、密码字段和登录按钮。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud 客户将被重定向以登录云服务器。
> 
> ![Tableau Cloud 的登录屏幕，显示一个表单，供用户输入其电子邮件地址并登录。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_activate_cloud.png)

> 如果需要，填写注册页面，然后单击“注册”。注册完成后，Tableau Prep Builder 将打开，您可以开始准备数据。

> 不熟悉 Tableau Prep Builder？试用[入门指南教程](https://help.tableau.com/current/prep/zh-cn/help.htm#prep_get_started.htm)来了解如何构建您的第一个流程。

## 脱机激活产品

**注意：**Tableau Desktop 和 Tableau Prep Builder 的 Apple Silicon 安装程序目前不支持脱机激活。此功能计划在未来版本中推出。如果需要脱机激活，请使用基于 Intel 的安装程序。

如果要在无法访问 Internet 的计算机上安装产品，或者您的公司防火墙或代理限制访问 `licensing.tableau.com` 站点，则必须完成下面的步骤来完成激活产品的过程。您需要访问另一台具有 Internet 访问权限的计算机，才能完成此过程中的所有步骤。

如果要升级版本，并且已支付自上次完成脱机激活之后的维护费用（仅限 Tableau Desktop），请先通过电子邮件联系 [Tableau 客户服务](mailto:customerservice@tableau.com)以获取更新的产品密钥，然后再继续进行脱机激活。

若要脱机激活 Tableau Prep Builder，您将需要产品密钥，以及处于脱机状态的同一计算机上安装的 Tableau Desktop 版本 2018.1 或更高版本。

1. 在“激活 Tableau”对话框中，单击“使用产品密钥激活”。
    
    ![Tableau 激活屏幕，其中包含使用产品密钥或登录服务器的选项](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_offline_act.png)
2. 输入您的产品密钥，并单击“激活”。
    
    ![Tableau 激活窗口。输入产品密钥以激活软件。提供了 Tableau 支持站点的链接。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/Offline_activate_prod_key.png)
3. Tableau 会提示您保存一个可用于脱机激活的文件。单击“保存”。
    
    ![Tableau 激活错误消息。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/OfflineActivation_SaveDialog.png)
    
    **注意：** 如果您因为防火墙或代理限制的原因而执行脱机激活，则可能不会提示您保存激活文件。在这种情况下，请手动断开计算机与网络的连接，然后重新启动此过程，以便可以收到保存激活文件的提示。
4. 将该文件保存到一个您可以通过能够访问 Internet 的计算机访问的位置。使用默认文件名 (`offline.tlq`)。
5. 单击**“退出”**。
6. 从能够访问 Internet 的计算机中，打开 Web 浏览器并转到 Tableau 网站上的[激活](http://www.tableau.com/zh-cn/support/activation)页面。
7. 完成“脱机激活”说明的步骤，以提交 `offline.tlq` 文件并创建 `activation.tlf` 文件。
8. 保存 `activation.tlf` 文件，然后将其复制到安装 Tableau Desktop 的计算机。
9. 在脱机计算机上，双击 `activation.tlf` 文件以执行脱机激活。

1. 启动 Tableau Desktop。
2. 从顶部菜单中，选择“帮助”\>“管理产品密钥”。
3. 在“管理产品密钥”对话框中，单击“激活”。
    
    ![“管理产品密钥”对话框，其中突出显示了“激活”按钮。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_offlineactivate.png)
4. 单击“使用产品密钥激活”，输入您的 Tableau Prep Builder 产品密钥，然后单击**“激活”**。
    
    ![Tableau 激活屏幕，其中包含使用产品密钥或登录服务器的选项](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop 会检测到您处于脱机状态，并显示以下消息。单击“保存”创建激活文件。
    
    ![表明无法激活产品的脱机 Tableau Prep 激活窗口。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_offline_activation2.png)
6. 将该文件保存到一个您可通过脱机计算机访问的位置。使用默认文件名 (`offline.tlq`)。
7. 从能够访问 Internet 的计算机中，打开 Web 浏览器并转到 Tableau 网站上的[激活](http://www.tableau.com/zh-cn/support/activation)页面。
8. 按照说明进行操作，并选择您刚刚创建的 (`offline.tlq`) 文件，将其上载以创建一个 `activation.tlf` 文件。您将需要此文件来激活 Tableau Prep Builder。
    
    ![脱机 Tableau Prep 激活故障排除步骤。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_offline_activation3.png)
9. 单击“上载激活文件”。您应会看到指出上载成功的确认对话框。
    
    ![脱机 Tableau Prep 激活成功确认消息。](/tableau/current/zh-cn/desktopdeploy/zh-cn/Img/prep_offline_activation4.png)
10. 在确认对话框中，单击链接下载激活文件以完成激活过程。
11. 将 activation.tlf 文件复制到已安装 Tableau Prep Builder 的计算机。
12. 在脱机计算机上，双击 activation.tlf 文件以执行脱机激活。
13. 关闭 Tableau Desktop。
14. 启动 Tableau Prep Builder。系统将提示您填写注册过程表单以注册产品。如果您以前注册过 Tableau 产品，字段可能已自动填充。