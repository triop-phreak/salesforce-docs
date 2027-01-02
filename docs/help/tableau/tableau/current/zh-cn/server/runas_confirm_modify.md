---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76c91efad836d2605354bcc2e513b3d15b826ded3a61fb2c80a4cf545e5b5064
title: 验证注册表权限
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/zh-cn/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 636d2a600530c345dc798fb537370a4cfe4cdc6ae25dd19caa7c7aa92181a100
description: Verify and set registry permissions for the Run As service account.
---
[跳转到主要内容](#main-content)

# 验证注册表权限

用于运行 Tableau Server 服务的帐户需要在本地计算机上修改注册表的权限。

在多节点群集中，只会在群集中的 tsm 节点上授予注册表权限。

更新运行身份服务帐户时，TSM 将在 Tableau 计算机上为您指定的帐户配置注册表权限。您不太可能需要手动应用这些权限。

请验证是否为运行身份服务帐户授予了对 `HKEY_LOCAL_MACHINE\Software\Tableau` 注册表分支的权限。如果已指定为运行身份服务帐户的帐户是本地管理组的成员或者是域管理员安全组的成员，则此帐户将不会显示在“权限”页面上。

## 权限

TSM 将授予对这些分支的读取权限和以下特殊权限：

- 查询值
- 设置值
- 创建子项
- 枚举子项
- 通知
- 写入 DAC
- 写入所有者
- 读取控制

查看或编辑对注册表目录的权限：

1. 通过在 Windows 的“运行”中输入 `regedit`，然后单击**“确定”**，以打开注册表编辑器。
2. 在注册表编辑器中，导航到想要在其中查看或编辑权限的目录。右键单击此目录，然后单击**“权限...”**。
3. 在“权限”中的“安全性”选项卡上，选择运行身份服务帐户，然后单击**“高级”**。  
    如果您要添加运行身份服务帐户，则单击**“添加”**，并执行用于将用户帐户添加到“安全”选项卡的 Windows 过程。添加该帐户后，则选择运行身份服务帐户，然后单击**“高级”**
4. 在“高级安全设置”中的“权限”选项卡上，选择运行身份服务帐户，然后单击**“编辑”**。
5. 在“权限项”上的“基本权限”下面，验证是否选择了**“读取”**和**“特殊权限”**。验证是否未选择**“只将这些权限应用于此容器内的对象和/或容器”**。
6. 若要查看或编辑特殊权限，请单击**“显示高级权限”**。
7. 在“高级权限”下面，验证本主题开头所列举的权限是否已选中。验证是否未选择**“只将这些权限应用于此容器内的对象和/或容器”**。
8. 如果您已设置新的权限，则单击多个窗口中的**“确定”**以完成操作。如果您已查看权限并且未编辑任何内容，则单击**“取消”**以关闭所有窗口。