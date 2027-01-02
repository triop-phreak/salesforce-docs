---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c10f5d7d445de52a1c111823dd536458ad59c0cae0805821a402fbcfcff0374e
title: 发布虚拟连接并设置权限
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_vconn_publish_save.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_publish_save.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22ecb604be2984691d48d7fbbcbda8dd68b77fffb1b878bb7f4cb1b53c83000f
description: Publish a virtual connection and set permissions so others can use it.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 发布虚拟连接并设置权限

当您在虚拟连接编辑器中工作时，所做的更改会在您工作时自动保存为草稿。若要与其他用户共享新的虚拟连接，您需要发布它。

## 保存草稿

您可以通过单击工具栏中的保存图标 ![“保存”图标](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Save_16px_medium.png) 或从菜单中选择“文件”\>“保存草稿”来手动保存草稿。

编辑已发布虚拟连接时，连接在当前已发布状态下仍可供用户使用。在编辑器中处理连接时，您可以将更新另存为草稿。若要与其他用户共享虚拟连接的更新，您需要发布它。

### 正在起草

如果您在更新已发布的虚拟连接时关闭编辑器，则下次在 7 天内在编辑器中打开连接时，您可以选择继续编辑现有草稿、开始新草稿或通过单击“取消”打开处于当前已发布状态的连接。

![“草稿已经存在”消息](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_vconn_draft_exists.png)

若要返回未发布的虚拟连接的草稿版本，您需要关闭编辑器**之前**手动保存草稿的 URL。下次要在 7 天内处理连接时，可以使用 该URL 在编辑器中打开草稿。例如：

`https://yourserver.test.com/published-connection-editor/?draft=d1789edc-5d9f-40ae-988d-9fc879f37a98`

## 发布连接

发布新连接：

1. 单击编辑器右上角的“发布”按钮，或从菜单中选择“文件”\>“发布”。
2. 在“发布”对话框中：
    1. 在“名称”字段中键入名称。
    2. 选择一个项目来保存连接。
3. 单击“发布”。

若要发布更新的连接，请单击编辑器右上角的“发布”按钮，或从菜单中选择“文件”\>“发布”。

## 设置虚拟连接的权限

发布虚拟连接后，您需要设置权限，以便其他人可以使用它。默认情况下，所有用户都可以查看连接，即看到它在 Tableau 中的“虚拟连接”下列出，但除非您将“连接”能力设置为“允许”，否则只有您和管理员才能使用虚拟连接。有关“连接”能力的详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_overview.htm#VConnOverviewPermissions)。

设置权限：

1. 导航到虚拟连接。
2. 打开“操作”菜单 (...)，并单击“权限”。
3. 选中“连接”图标下的框，以便所有用户都可以使用连接。
    
    ![连接“允许”权限复选框](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_vconn_connect_allowed.png)
    
    > [!TIP]
    > 
    > **提示：**如果您只想将权限授予某些用户或组，您可以添加其他规则。
4. 单击“保存”。

有关 Tableau 内容上的权限的详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm#contentlevel-permissions)。有关在发布 Tableau 内容（例如使用虚拟连接的数据源或工作簿）时嵌入密码的信息，请参见 Tableau Server 帮助中的[虚拟连接](https://help.tableau.com/current/server/zh-cn/publishing_sharing_authentication.htm#virtual-connection-embedded-password)。

## 谁可以执行此操作

若要发布虚拟连接或设置权限，您必须

- 拥有虚拟连接所连接到的数据库的凭据，并且
- 是服务器或站点管理员，或是 Creator。

## 后续步骤

发布虚拟连接并设置其权限后，您可以[使用虚拟连接](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_use.htm)。