---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f27fb6a0953f6b0585b7a0a79fae05167bb5a6fa2c767a1c53674e52296fbd5
title: 清除保存的数据连接密码
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ba6975a65ab7a76b6e81002db0b9dac7b52d98739f0c1e4d2706402e0c58575
description: Clear saved data connection passwords for all Tableau Server users.
---
[跳转到主要内容](#main-content)

# 清除保存的数据连接密码

作为服务器管理员，如果您允许用户保存数据源密码，那么服务器用户就可以保存数据源密码以供多次访问和通过多个浏览器使用，这样在每次连接到数据源时就不会提示他们输入其凭据。

您可以重置所有 Tableau Server 用户的数据源密码。这样，当用户下次访问需要进行数据库身份验证的视图时，会强制他们登录到数据源。服务器用户也可通过[“用户首选项”](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm)页面单独清除保存的数据连接密码。

### 清除为所有服务器用户保存的数据连接密码：

1. 在单站点服务器中，单击“设置”\>“常规”。在多站点服务器上，单击“管理所有站点”，然后单击“设置”\>“常规”。
    
    ![Tableau 站点设置页面的“常规”选项卡。](/tableau/next/zh-cn/server-linux/zh-cn/Img/maintenance1a.png)
2. 在“保存的凭据”下，单击“清除所有已保存的凭据”。
    
    ![“保存的凭据”设置，并突出显示用于清除所有已保存凭据的按钮。](/tableau/next/zh-cn/server-linux/zh-cn/Img/maintenance5.png)