---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae12d48d3f3a1b34f1b7001a0d6c9eb349758ee7a5eb8a02a587d18b19e6d2db
title: 导入用户
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/users_import.md
canonical_url: https://help.tableau.com/current/online/zh-cn/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a707e51f5d7c5cc597de08ab96916e05794389091245ec8f3d74dbe85d039487
description: Import users to a Tableau Cloud site from a CSV file.
---
[跳转到主要内容](#main-content)

# 导入用户

若要自动完成向站点添加用户的过程，您可以创建一个包含用户信息的 CSV 文件，然后导入该文件。导入 CSV 文件时，您还可指定用户的身份验证类型。

本主题适用于站点管理员，讨论如何将用户导入特定站点。有关如何以云管理员身份在 Tableau Cloud Manager 中导入租户级别的用户的信息，请参见[使用 Tableau Cloud Manager 管理用户](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm)。

**注意：**本主题包含导入步骤，并且假定您已创建了该 CSV 文件。如果您尚未创建该文件，请参见 [CSV 导入文件准则](https://help.tableau.com/current/online/zh-cn/csvguidelines.htm)，以查看文件格式要求和导入选项的列表。

## 从 CSV 文件添加用户

1. 在登录 Tableau Cloud 站点时，选择**“用户”**。
2. 单击“添加用户”，然后单击“从文件导入用户”。
    
    ![站点管理员可以通过电子邮件添加用户或从文件导入。](/tableau/current/zh-cn/online/zh-cn/Img/users_add_online.png)
    
    “导入用户”对话框中可用的选项取决于用户登录站点的方式。
3. 如果您尚未在站点上创建或启用身份验证配置，请跳至下一步。
    
    如果已在站点上创建或启用了身份验证配置，您可以为新用户选择一种身份验证方法。
    
    - 如果您已创建并启用 Google、OIDC、SAML 或 Salesforce 身份验证，并希望导入的用户通过该外部身份提供程序 (IdP) 登录 Tableau Cloud，请选择身份验证方法。
    - 如果您希望这些用户拥有默认用户名（电子邮件地址）和密码身份验证，则选择“带有 MFA 的 Tableau”。
4. 对于“文件名”，单击“浏览”，导航到 CSV 文件，并单击**“打开”**。
5. 若要查看帐户特定信息，请选择“查看详细信息”。
    
    若要继续，请单击“导入用户”，然后在最后的对话框中单击“退出”。
    
    如果用户在 Tableau Cloud 站点中已存在，并且导入文件为用户定义了其他站点角色，则他们将获得 CSV 文件中定义的新站点角色，即使该站点角色比其当前站点角色限制性更大。这包括现有站点管理员。