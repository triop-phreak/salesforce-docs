---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbed7e9d5f7f22075fc46a146286de71a6c23d0011ce2de0577550cfbb995da9
title: 从 Tableau Cloud 或 Tableau Server 中发送数据驱动型通知
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/data_alerts.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/data_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bebeb8264aec550df4d9d09f0741fbddbe8075fb4c991ae06f83edf8fa09fccf
description: Create and manage data-driven alerts that notify people when data crosses thresholds.
products:
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 从 Tableau Cloud 或 Tableau Server 中发送数据驱动型通知

当数据达到您的重要业务阈值时，数据驱动型通知会自动向您指定的关键人员发送通知。数据通知可以作为电子邮件发送，也可以通过 Tableau for Slack 应用程序在您的 Tableau 站点或连接的 Slack 工作区中作为通知发送。您可以在仪表板和视图上设置数据驱动型通知，但不能设置故事点。

对于基于时间的图表，请使用[相对日期筛选器](https://help.tableau.com/current/pro/desktop/zh-cn/filtering.htm#Filter)，以便用户可在新数据出现时自动收到通知。如果您不是内容所有者，请要求作者进行此更改。

## 创建数据驱动型通知

1. 选择除甘特图或地图外的任何图表的连续数字轴。（不支持数字数据桶和离散数字轴。）
2. 从“通知”侧边面板中选择“创建”。
3. 在视图中，红线显示阈值在何处与您的当前数据相关。
    
    ![“创建通知”对话框，其中包含用于配置通知的字段以及使通知对其他人可见的复选框。字段包括“条件”、“阈值”、“主题”、“当条件为真时发送通知”和“收件人”。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/alert_dialog_small.png)
4. 指定电子邮件主题行、计划和收件人。如果您希望其他用户看到您的通知并将自己添加到其中，请选择“对其他人可见”。有关详细信息，请参见[将自己添加到现有数据驱动型通知](#Add)。
5. 单击“创建通知”。

## 将自己添加到现有数据驱动型通知

具有视图访问权限的任何人都可查看其他人创建的通知。选择通知以查看其详细信息，包括其阈值、计划以及通知频率。通过选择“添加我”将自己添加到通知。

![仪表板一的数据通知旁边突出显示的“添加我”按钮。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/alert-addme.png)

## 管理数据驱动型通知

您可以从 Tableau 网页的[我的内容](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm#YourContent)区域中管理通知，但直接从通知电子邮件中进行管理可能更快。单击图像下面的链接以管理您的所有通知，或者从通过电子邮件发送的通知中添加或移除您自己。如果您是通知所有者，请单击“编辑此通知”更改诸如阈值、计划和收件人等通知设置。

**提示：**若要向您不是所有者的通知中添加收件人，您可以转发通知电子邮件并要求用户单击“将我添加至此通知”，或者要求他们从“通知”侧边面板中选择“添加我”。

![一封通知电子邮件，其中突出显示了用于管理通知的选项。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/alert_email.png)

如果您是通知的所有者，则还可以通过仪表板或视图的“通知”侧边面板中的“操作”菜单管理该通知。

## 管理您的警报通知

您可以通过 Tableau for Slack 应用程序在 Tableau 站点和连接的 Slack 工作区中以电子邮件形式接收数据驱动型通知。有关详细信息，请参见[更改通知设置](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm#change-notification-settings)和[在 Slack 中查看 Tableau 通知](https://help.tableau.com/current/pro/desktop/zh-cn/slack_tableau.htm)。

## 修复失败的数据驱动型通知

通知有时可能会失败，原因通常包括以下几项：

- 暂时的连接问题。在这种情况下，通知会自行修复。
- 移除了数据源
- 数据的凭据已过期
- 作为通知创建依据的工作簿或工作表已被移除。

如果通知失败，您将收到一封通知电子邮件，告知您哪个通知失败以及何时失败，并提供一个链接，指向用于修复问题的站点。

如果您是通知所有者，若要修复失败的通知，请单击“编辑此通知”更改诸如阈值、计划和收件人等通知设置。如果作为通知创建依据的工作簿或工作表已被移除，则会出现一条警告，告知您该情况。

通知恢复正常时，您将收到一封电子邮件通知。

## 恢复或删除挂起的数据驱动型通知

如果通知失败足够的次数，您将会收到一封通知电子邮件，指明您的通知已挂起。如果您是通知所有者或管理员，则可通过以下几种方式来恢复挂起的通知：

- 从 Tableau 网页的“我的内容”区域中，一个图标出现在“上次检查”列中，指明通知已挂起。选择“...”\>“恢复通知”以恢复通知。
- 在通知电子邮件中单击“**恢复通知**”以恢复通知。该通知电子邮件将允许您恢复通知，或指示视图已更改，应删除通知。

通知恢复正常时，您将收到一封电子邮件通知。