---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82c6f4fb5f28736bc7c28ebf5109b80ca1c2d4dc3493dad4e3098c929201524a
title: 使用 Tableau Pulse 设置手动目标
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42b7a666db1bbb2cb304b61fe8b11d94abfa803234c9450d5e8119d68880d663
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使用 Tableau Pulse 设置手动目标

Tableau Pulse 可让您跟踪重要指标并在工作地点（通过电子邮件或 Slack）接收更新。如果您在 Tableau Pulse 中设置了目标或阈值，则可以跟踪与该值相关的指标性能。对于目标，Tableau Pulse 显示指标在目标值方面的进展。如果开启了目标进度见解，您还会看到该指标是否有望在周期结束时达到目标。对于阈值，Tableau Pulse 显示指标与阈值的距离。

有两种方法可以在 Tableau Pulse 中定义目标和阈值：作为数据源的一部分定义，或者手动定义。数据源目标和阈值是根据指标定义设置的。这些目标和阈值依赖于数据源中的字段来显示可筛选的动态值。若要了解数据源目标和阈值，请参见[配置数据源目标和阈值](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#ds-goal)。

手动目标或阈值是根据单个指标设定的，并且是一个单一的静态数字。如果您根据具有数据源目标或阈值的指标设置手动目标或阈值，则手动值将覆盖数据源值。查看该指标的任何人都可以看到您创建的手动目标或阈值。

## 创建手动目标或阈值

当您创建手动目标或阈值时，它基于应用于当前指标的筛选器。例如，月初至今指标具有每月目标值。

1. 打开电子邮件或 Slack 摘要中或 Tableau Pulse 主页中的某个指标。
2. 从右上角选择“操作”菜单 (...)。
3. 选择“设置目标或阈值”。如果存在数据源目标或阈值，则选项为“覆盖目标或阈值”。
4. 对于“类型”，选择是设置目标还是阈值。
5. 输入值。您可以输入正数、负数或 0。
6. 如果您要设置阈值，请为“不利范围”选择高于或低于阈值是否不利。不利范围在指标图表上显示为红色阴影。当聚合指标值进入此范围时，关注者将收到通知。有关详细信息，请参见[获取 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-cn/pulse_alerts.htm)。
7. 若要更改目标或阈值的标签，请在**“自定义目标标签”**下输入名称。此自定义标签显示在目标进度指标、图表和见解中。
8. 选择“保存”。

创建手动目标或阈值后，您将在 Tableau Pulse 摘要和 Tableau Pulse 主页上看到该目标或阈值。

![已达到 30.0k 目标的 53.6% 的 Tableau Pulse 指标。距离实现此目标还有 9 天。](/tableau/current/zh-cn/online/zh-cn/Img/Pulse_goals.png)

若要更改值，请返回“见解探索”页面，选择“操作”菜单 (...)，然后选择“编辑目标或阈值”。您也可以从“设置手动目标或阈值”对话框中选择“删除”。编辑或删除操作会改变关注该指标的所有用户的目标或阈值。

## 管理谁可以创建、编辑或删除手动目标或阈值

默认情况下，所有用户都可以创建、编辑和删除目标和阈值。如果您有权编辑指标定义，则可以限制谁可以修改手动目标和阈值。有关指标定义的权限设置的信息，请参见[限制对定义以及手动目标和阈值的编辑](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#edit-permissions)。

## 了解限制

您无法为筛选到上一个完整期间的指标设置手动目标或阈值。这包括日期范围为昨天、上周、上个月、上个季度和去年的指标。

如果编辑了指标定义，则基于该定义的所有指标也会更新。举例来说，如果编辑定义以使用其他度量或时间维度，则现有的手动目标和阈值仍然存在，即使指标数据可能已更改。检查任何预先存在的手动目标或阈值，以确认它们对更新后的指标数据仍然有意义。