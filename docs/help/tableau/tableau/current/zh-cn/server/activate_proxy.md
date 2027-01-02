---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc6701e518f46cf56d4773a6daaeff667bd31e3e217a1285b138578b1e122154
title: 使用转发代理配置产品密钥操作
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/zh-cn/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c806948f7e38628295f98d0fbfe9369326237ae73c4622cef8057f61484dd3d
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[跳转到主要内容](#main-content)

# 使用转发代理配置产品密钥操作

如果安装 Tableau Server 的计算机已配置为使用转发代理服务器进行连接，则您必须运行本主题中的过程来为 Tableau Server 激活、刷新或停用产品密钥。

或者，您可以脱机激活产品密钥，请参见[脱机激活 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate_off.htm)。

若要访问并随后配置 Tableau Server 安装的产品密钥信息，Windows 服务 **“Tableau Server 管理控制器”**必须使用运行身份服务帐户来运行。对于正常操作，此服务使用“Network Service”系统帐户运行。此过程描述如何将运行身份服务帐户指定为用于登录**“Tableau Server 管理控制器”**服务的临时帐户。成功运行产品密钥操作之后，您必须随后将登录凭据改回“Network Service”系统帐户。

## 开始之前

- 如果运行 Tableau Server 的分布式部署，请在群集中的初始节点上运行本主题中的过程。
- 若要运行此过程，您必须知道运行身份服务帐户名称和密码。请参见[更改运行身份服务帐户](https://help.tableau.com/current/server/zh-cn/runas_acct.htm)。
- 查看转发代理配置。下面的过程适用于已在运行 Tableau Server 的 Windows 计算机上使用“Internet 属性”设置了转发代理的组织。请参见[为 Tableau Server 配置代理和负载平衡器](https://help.tableau.com/current/server/zh-cn/proxy.htm)。

## 步骤 1：验证代理配置

1. 登录到已安装或将安装 Tableau Server 的计算机。
2. 打开“局域网 (LAN) 设置”对话框。（通过在 Windows 的“开始”菜单中搜索 `Internet Options` 可快速到达此对话框。在“Internet 属性”对话框中，单击“连接”选项卡，然后单击“局域网设置”。）
3. 在“代理服务器”下，验证是否选中了“为 LAN 使用代理服务器”，以及是否指定了代理服务器地址和端口。
    
    ![带有用于配置局域网选项的对话框。](/tableau/current/zh-cn/server/zh-cn/Img/proxy_forward_ie_lan_settings_config.png)

## 步骤 2：暂时更改 Tableau Server 管理控制器服务的登录帐户

1. 登录到在上面的步骤 1 中验证的同一计算机。
2. 打开“服务(本地)”Microsoft 管理控制台。（通过在 Windows 的“开始”菜单中搜索 `Services` 可快速到达此控制台。）
3. 右键单击**“Tableau Server 管理控制器”**，单击“属性”。在**“Tableau Server 管理控制器属性”**页上，单击“登录”选项卡。
4. 在“登录”选项卡上，将 `Network Service` 更改为您的运行身份服务帐户。输入密码，然后单击“确定”。
5. 在“服务(本地)”Microsoft 管理控制台中，右键单击**“Tableau Server 管理控制器”**，然后单击“重新启动”。

## 步骤 3：暂时更改 Tableau Server 激活服务的登录帐户

**注意：**此步骤适用于版本：2023.1.3 或更高版本、2022.3.7 或更高版本、2022.1.15 或更高版本。从这些版本开始，即使您使用旧版激活方法，也会安装激活服务。

1. 登录到在上面的步骤 1 中验证的同一计算机。
2. 打开 Microsoft 管理控制台。（通过在 Windows 的“开始”菜单中搜索 `Services` 可快速到达此控制台。）
3. 右键单击**“Tableau Server 激活服务”**，单击“属性”。
4. 在**“Tableau Server 激活服务属性”**页上，单击“登录”选项卡。
5. 在“登录”选项卡上，将 `Local System account` 更改为您的运行身份服务帐户。输入密码，然后单击“确定”。
6. 在“服务(本地)”Microsoft 管理控制台中，右键单击**“Tableau Server 激活服务”**，然后单击“重新启动”。

## 步骤 4：激活、刷新或停用 Tableau 产品密钥

在使用运行身份服务帐户运行 Tableau Server 管理控制器时，您可以激活、刷新或停用 Tableau 产品密钥。

- 若要在设置过程中激活，请参见[激活并注册 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate.htm)。
- 若要刷新产品密钥，请参见[刷新产品密钥的过期日期和属性](https://help.tableau.com/current/server/zh-cn/license_refresh.htm)。
- 若要停用产品密钥，请参见[tsm licenses deactivate](https://help.tableau.com/current/server/zh-cn/cli_licenses_tsm.htm#TSMDeactivate)。

## 步骤 5：将登录帐户恢复为 Network Service（管理控制器）

完成产品密钥操作之后，您必须将 Tableau Server 管理控制器的登录帐户改回为 `Network Service`帐户。

恢复管理控制器的登录帐户：

1. 打开“服务(本地)”Microsoft 管理控制台。
2. 右键单击**“Tableau Server 管理控制器”**，单击“属性”。在**“Tableau Server 管理控制器属性”**页上，单击“登录”选项卡。
3. 在“登录”选项卡上，单击“浏览”按钮。
4. 在“选择用户”对话框上，输入 `Network Service`，然后单击“确定”解析该名称并返回到“登录”选项卡。
5. 在“登录”选项卡上，清除 `Network Service` 帐户中的密码，然后单击“确定”。
6. 在“服务(本地)”Microsoft 管理控制台中，右键单击**“Tableau Server 管理控制器”**，然后单击“重新启动”。

## 步骤 6：将登录帐户恢复为本地系统帐户（激活服务）

如果您更改了 Tableau Server 激活服务的登录帐户（上述步骤 3），则在完成产品密钥操作后，必须将登录帐户更改回 `Network Service` 帐户。

恢复激活服务的登录帐户：

1. 打开“服务(本地)”Microsoft 管理控制台。
2. 右键单击**“Tableau Server 激活服务”**，并单击“属性”。
3. 在“Tableau Server 激活服务属性”页面上，单击“登录”选项卡。
4. 在“登录”选项卡上，选择“本地系统帐户”，然后单击“确定”。
5. 在“服务(本地)”Microsoft 管理控制台中，右键单击**“Tableau Server 激活服务”**，然后单击“重新启动”。