---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 616328cba7ea63f4bce1cebaee03302a05e880baf10ece2b531aea2025cc6239
title: 在 Tableau Pulse 中关注指标并管理关注者
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45db0b97447af4982800c358b9a79256f5c1030859740f74210b78ab85c77005
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 在 Tableau Pulse 中关注指标并管理关注者

您可以通过关注 Tableau Pulse 指标来跟踪这些指标。关注者特定于每个指标，而不是指标定义。这样，您就可以关注您的角色范围内的指标，并仅收到相关的见解。每当您筛选指标时，如果不存在具有唯一筛选器组的指标，则会创建一个新指标。关注者不会从您查看的上一个指标延续下来，因此你需要关注新的指标。有关创建指标的信息，请参见[创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#create-metrics)。

## 关注指标

1. 打开您想要跟踪的指标。
2. 选择“关注”。您还可以从指标卡中选择“更多操作”菜单 (...)，然后选择“关注”。

您将在 Tableau Pulse 主页和摘要中看到此指标。有关配置摘要的信息，请参见[管理您的 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#manage-digest)。

当您关注两个或更多指标时，Tableau Pulse 在摘要和 Tableau Pulse 主页上提供见解摘要，以帮助您快速获取指标的最新更新。为了显示这些摘要，您的 Tableau 管理员必须启用见解摘要的站点设置。有关详细信息，请参见[启用指标见解摘要](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#pulse-insight-summaries)。

## 取消关注指标

1. 打开您不再想要关注的指标。
2. 选择“正在关注”。您还可以从指标卡中选择“更多操作”菜单 (...)，然后选择“取消关注”。

如果您取消关注某个指标，该指标将不再显示在您的 Tableau Pulse 主页或摘要中。如果您作为用户组的一部分关注某个指标，则您无法单独取消关注该指标。必须从关注者列表中移除该组。有关详细信息，请参见[移除关注者](#remove)。

## 添加关注者

您可以将其他用户或组添加为指标的关注者。

1. 打开您想要添加关注者的指标。
2. 选择“关注者”按钮。
3. 在搜索框中，输入要添加的用户或组的名称。
4. 选择“添加”。

如果将用户作为组的一部分添加到指标，这些用户无法单独移除自己。如果您希望用户能够控制他们所关注的指标，请将他们添加为个人。

## 移除关注者

1. 打开您想要从中移除关注者的指标。
2. 选择“关注者”按钮。
3. 在关注者姓名旁边，选择“移除”。

如果关注者被从指标中移除，他们不会收到通知，因此移除关注者组时要小心。如果组内的用户从 Tableau Pulse 接收的摘要比他们想要的多，他们可以关闭频道的摘要或通过调整其首选项来降低摘要频率。用户还可以关闭单个指标的通知。有关详细信息，请参见[管理您的 Tableau Pulse 摘要](https://help.tableau.com/current/online/zh-cn/pulse_explore_metrics.htm#manage-digest)和[针对指标关闭通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm#turn-off)。