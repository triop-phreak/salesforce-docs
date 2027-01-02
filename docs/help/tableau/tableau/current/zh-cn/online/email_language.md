---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80f7a461634c7736cef038ec3d95f7508675f425d7a9e0c9efe82e8a4b3f7dc5
title: 设置邀请电子邮件的语言
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/email_language.md
canonical_url: https://help.tableau.com/current/online/zh-cn/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddb82dff16a08e0634ae8a11b20be3d9e21ae204a4a0bf70e925b0cc4e824fe9
description: Set the default language for invitation emails.
---
[跳转到主要内容](#main-content)

# 设置邀请电子邮件的语言

您可以为站点邀请电子邮件（也称为欢迎通知）设置默认语言，此类电子邮件会在您将新用户添加到 Tableau Cloud 站点或 Tableau Cloud Manager (TCM) 租户时发送给他们。为邀请电子邮件通知设置单一语言，或通过 Tableau REST API 或 TCM REST API 为每个用户设置语言。

## 方法 1：配置站点级别默认语言（仅限 Tableau Cloud）

站点级别的“电子邮件语言”设置可为每个站点邀请电子邮件通知提供可预测的语言。新邀请电子邮件通知对未配置单独语言的任何用户（所有新用户）使用默认语言。如果未设置默认语言，则用户的邀请电子邮件通知将以英语（美国）发送。

1. 以站点管理员身份登录到 [Tableau Cloud](https://online.tableau.com/)。
2. 从左侧的导航窗格中，转到“设置”并滚动到“电子邮件语言”。
3. 从“语言”下拉菜单中，选择您要用于站点邀请电子邮件通知的语言。
4. 单击“保存”。

## 方法 2：为用户配置语言

这种针对每个用户的方法可让您为单个用户（例如区域团队的成员）配置语言。如果未为用户设置语言，则用户的邀请电子邮件通知将以英语（美国）发送。

### Tableau Cloud

作为站点管理员，您可以使用 Tableau REST API 为特定用户设置语言。以这种方式配置的语言将覆盖该用户的邀请电子邮件通知的站点级别“电子邮件语言”设置。

有关详细信息，请参见[将用户添加到站点](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_users_and_groups.htm#add_user_to_site)和[更新用户](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_users_and_groups.htm#update_user)方法。

### Tableau Cloud Manager (TCM)

作为云管理员，您可以使用 TCM REST API 为租户和站点上的特定用户设置语言。设置 TCM 用户（云管理员）的语言会设置租户级邀请电子邮件通知的语言。为站点用户设置语言也会设置站点级别邀请电子邮件通知的语言，并覆盖可能已设置的默认站点级别“电子邮件语言”设置。

有关详细信息，请参见[添加租户用户](https://help.tableau.com/current/api/cloud-manager/zh-cn/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole)和[更新租户用户](https://help.tableau.com/current/api/cloud-manager/zh-cn/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole)方法。