---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea35e1540fe2d5de72f90af158b45388137e2c5eafff76edf56b3ceddffc41b3
title: 使用嵌入式 SQL 凭据进行模拟
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 084f0094d280f868a412de72bbf67a0fb424c61be46cfb4db56f0aa5157f68ba
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[跳转到主要内容](#main-content)

# 使用嵌入式 SQL 凭据进行模拟

通过让视图发布者将其 SQL Server 帐户凭据嵌入到视图中，也可以执行模拟。Tableau Server 可在任何类型的帐户下运行，但它使用发布者提供的凭据连接到数据库。

如果处理模拟的帐户不能是 Active Directory (AD) 帐户，而您希望为工作簿发布者提供具有 SQL Server 上较高权限级别的帐户，这种方式可能适合您的站点。

**注意：**

若要使用这种方法，必须在 Tableau Server 中的服务器“设置”页面上启用[嵌入式凭据](https://help.tableau.com/current/server-linux/zh-cn/maintenance_set.htm)：

![用于启用嵌入式凭证的复选框。](/tableau/current/zh-cn/server-linux/zh-cn/Img/embedded.png)

使用工作簿发布者的 SQL 帐户进行模拟：

1. 在 Tableau Desktop 中创建一个工作簿。在创建数据连接时，请为工作簿的 SQL Server 数据库实时连接选择“使用特定用户名和密码”：
    
    ![SQL Server 连接配置窗口，其中包含使用选定的特定用户名和密码登录到服务器的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/impers_SQL_sql.png)
2. 将该工作簿发布到 Tableau Server（“服务器”>“发布工作簿”）。
3. 在“发布”对话框中，单击“身份验证”，然后在“身份验证”对话框中，从下拉列表中选择“通过嵌入式密码进行模拟”：
    
    ![“身份验证”对话框，其中圈出了“通过嵌入式密码进行模拟”选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/impers_sql_publish.png)
4. 单击“确定”。
5. 通过以用户身份登录到 Tableau Server 来测试该连接。单击视图时，不应看到要求输入数据库凭据的提示，只应看到该用户有权查看的数据。