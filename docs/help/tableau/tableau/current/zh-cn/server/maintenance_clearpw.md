---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59c29d165ebecd6587bbc7f5e5d31be9f95e8bc2de42709b3f3d69845a1cc45f
title: 清除保存的数据连接密码
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/zh-cn/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f25a23e281e6fe77d64b6eaee2ab5c3425063440443b52bba585196af39bbf8
description: Clear saved data connection passwords for all Tableau Server users.
---
[跳转到主要内容](#main-content)

# 清除保存的数据连接密码

作为服务器管理员，如果您允许用户保存数据源密码，那么服务器用户就可以保存数据源密码以供多次访问和通过多个浏览器使用，这样在每次连接到数据源时就不会提示他们输入其凭据。

您可以重置所有 Tableau Server 用户的数据源密码。这样，当用户下次访问需要进行数据库身份验证的视图时，会强制他们登录到数据源。服务器用户也可通过[“用户首选项”](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm)页面单独清除保存的数据连接密码。

### 清除为所有服务器用户保存的数据连接密码：

1. 在单站点服务器中，单击“设置”\>“常规”。在多站点服务器上，单击“管理所有站点”，然后单击“设置”\>“常规”。
    
    ![Tableau 站点设置页面的“常规”选项卡。](/tableau/current/zh-cn/server/zh-cn/Img/maintenance1a.png)
2. 在“保存的凭据”下，单击“清除所有已保存的凭据”。
    
    ![“保存的凭据”设置，并突出显示用于清除所有已保存凭据的按钮。](/tableau/current/zh-cn/server/zh-cn/Img/maintenance5.png)