---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a95cf5c844d19223a369489afa1620cbadd8964281d4da9803bc3cce9680c7ae
title: 在 Tableau Cloud 站点上启用 Tableau Prep Conductor
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/prep_conductor_configure_online.md
canonical_url: https://help.tableau.com/current/online/zh-cn/prep_conductor_configure_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d886d5424113b7489f4ffbbad23817824772eef40dc95bffa8e1f026b6117e4f
description: Verify Tableau Prep Conductor is enabled on your Tableau Cloud site.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 在 Tableau Cloud 站点上启用 Tableau Prep Conductor

购买 Data Management 后，Prep Conductor 会自动在您的 Tableau Cloud 站点上启用。有关如何购买 Data Management 的信息，请与您的客户经理联系。

## 验证 Tableau Prep Conductor 是否已启用

1. 在 Tableau Prep Builder 中，通过选择**“服务器”**\>**“登录”**登录到 Tableau Cloud.
    
    如果您的站点设置为使用 Tableau 身份验证，请输入用于 Tableau Cloud 的用户名（电子邮件地址）和密码，然后单击“登录”。如果通过 Tableau 身份验证启用了多重身份验证 (MFA)，系统会提示您使用您在 MFA 注册过程中选择的验证来验证您的身份。如果您是第一次登录 Tableau Cloud 或注册 MFA，请参见[注册多重身份验证](https://help.tableau.com/current/online/zh-cn/to_signin.htm#mfa_register_user)。
    
    验证您的身份后，您将被重定向到您的站点。
2. 打开您的任何流程。
3. 验证是否有**“计划任务”**选项卡。如果有该选项卡，则 Prep Conductor 已启用。