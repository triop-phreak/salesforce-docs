---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f129be7e18c2bd338b49243d4f4879df187d9223e1664f35229e2622d8d71b73
title: 针对数据驱动型通知进行设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/data_alerts_admin.md
canonical_url: https://help.tableau.com/current/online/zh-cn/data_alerts_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a1c4dac31d13bf79f64517f0abca925351bbf85d675bc7afb23e13f38ef4584
description: Set up, manage, and fix data-driven alerts on Tableau Cloud or Tableau Server as a site administrator.
---
[跳转到主要内容](#main-content)

# 针对数据驱动型通知进行设置

当数据达到重要业务阈值时，数据驱动型通知会自动向您指定的关键人员发送电子邮件通知。作为 Tableau Cloud 管理员，您设置数据驱动型通知的方式与设置订阅非常相似。有关用户如何创建和管理这些通知的信息，请参见 Tableau 用户帮助中的[发送数据驱动型通知](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#data_alerts.htm)。

## 管理站点中的所有数据驱动型通知

1. 在浏览器窗口的顶部，单击“任务”，然后单击“通知”。
2. 选择要更新的任何通知。
3. 从“动作”菜单中，执行以下任意操作：
    
    - 添加或移除自己的收件人身份。
    - 编辑通知以更改数据阈值、交付计划以及收件人完整列表。
    - 将通知所有权更改为其他用户，或者删除通知。

## 为站点禁用数据驱动型通知

所有站点默认情况下都支持数据驱动型通知，但管理员可以为特定站点禁用这些通知。

1. 查看站点时，单击左侧导航窗格中的“设置”。
2. 在“数据驱动型通知”下, 取消选中“允许用户创建通知和接收通知电子邮件”。
3. 单击“保存”。

## 挂起数据驱动型通知

### 恢复挂起的通知

如果通知失败足够的次数，您将会收到一封通知电子邮件，指明您的通知已挂起。管理员或通知所有者可以通过以下几种方法恢复挂起的通知：

- 从 Tableau 网页的“任务”>“通知”区域中，一个 ![挂起数据通知图标。](/tableau/current/zh-cn/online/zh-cn/Img/suspend.jpg) 图标出现在“上次检查”列中，指明通知已挂起。选择“...”\>“恢复通知”以恢复通知。
- 在通知电子邮件中单击“**恢复通知**”以恢复通知。该通知电子邮件将允许您恢复通知，或指示视图已更改，应删除通知。
- 从受影响的视图或工作簿的“通知”面板中。若要从视图或工作簿中恢复通知，请选择“**通知**”以打开“通知”面板。 挂起的通知旁边将显示一个图标。在受影响的通知上选择“操作”\>“恢复通知”以进行恢复。

通知恢复正常时，通知所有者将收到一封电子邮件通知。

## 确定和修复失败的通知

作为管理员，您可以主动确定用户可能未觉察到的失败通知。进行检查：

1. 在站点菜单中选择“状态”。
2. 选择“非数据提取后台任务”。
3. 从“任务”下拉菜单中，选择 “检查数据通知条件是否得到满足”。
4. 在最右侧，单击“错误”以查看失败通知的列表。
5. 将鼠标指针悬停在红色失败图标上可显示包含通知详细信息的工具提示。

若要确定通知所有者，请在 Tableau Cloud 存储库的 [data\_alerts 表](https://help.tableau.com/current/server/zh-cn/data_dictionary.htm#data_alerts_anchor)中查找通知 ID 号。（在站点的[通知管理](#Manage)区域中，您也可以查找跟在编号后面的通知名称，但请注意，多个不同的通知可能使用相同名称。）

**注意：**当通知失败十次时，将自动向通知所有者发送通知。管理员可以自定义通知所有者收到通知的时间。

![检查数据通知，其中突出显示了有关通知的信息和数据通知 ID。](/tableau/current/zh-cn/online/zh-cn/Img/alert_failure.png)

失败通知通常由 Tableau Cloud 上的内容更改所导致。如果发生如下更改，请鼓励用户重新创建通知：

- 移除或重命名了工作簿、视图或数据字段。
- 工作簿中嵌入的数据库凭据过期。
- 数据驱动型通知需要实时连接的嵌入式凭据，通知当前不支持使用 OAuth。
- 数据源变得不可访问。