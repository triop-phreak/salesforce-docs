---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b701e76afc2b11ee58648eb4ca8e244785322a91fb01f361ad4f34d481a9bde
title: 使用“以用户身份预览”测试行级安全性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e02cc46c7d71b79f74a02d24c9d65240e0c5edb335381dd9807d459bde8b3805
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 使用“以用户身份预览”测试行级安全性

使用“以用户身份预览”测试您的数据策略。您可以看到用户看到的数据，并确保行级安全性按预期工作。当数据策略阻止您查看表中的行时（例如，如果只有销售人员可以查看行，而您不是销售人员），这会有所帮助。

在应用数据策略时预览数据：

1. 选择一个表。
2. 在“表详细信息”部分，选中“策略已应用”复选框。
3. 单击“以用户身份预览”，选择一个组（可选）和一个用户。
4. 验证策略在表详细信息中是否显示该用户的正确数据。
5. 根据需要为其他用户重复该操作。

> [!TIP]
> 
> **提示：**在“表详细信息”中，单击 ![显示数据策略列中值范围的窗格图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ipa_Panes_show_16px_medium.png) 显示列的值范围，包括显示的值和数据策略筛选掉的值。选择很好地表明策略正在正确筛选数据的一两列。

## 谁可以执行此操作

若要测试虚拟连接，您必须

- 拥有虚拟连接所连接到的数据库的凭据，并且
- 是服务器或站点管理员，或是 Creator。

## 后续步骤

测试数据策略后，当您准备好与他人共享虚拟连接时，请参见[发布虚拟连接并设置权限](https://help.tableau.com/current/server-linux/zh-cn/dm_vconn_publish_save.htm)。