---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffe81832b439fa7df0d53ea5da08eaf64a251286103cc21b659df287720e674b
title: 获取有关工作簿中的字段和工作表的详细信息
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16f98eeeec4c5df547783a867f7ea7c4bb70548d72a54a38982400e255c671ee
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 获取有关工作簿中的字段和工作表的详细信息

当您要查看有关在可视化项中使用的元素的详细信息时，请选择“**工作表**”菜单，然后单击“**描述工作表**”。

若要获取有关字段的详细信息（例如数据角色、数据类型、域、聚合、计算公式），请在“**数据**”窗格中某个字段的上下文菜单中单击“**描述**”。然后，您可以通过复制该摘要文本来与其他人共享这些详细信息。

**注意**：若要了解相关信息，请参见 Tableau 传道大使 Ryan Sleeper (PlayfairData) 和 Bridget Cogley (TableauFit) 的这些博客文章：[3 Ways the Describe Feature Can Help You Use Tableau（“描述”功能可以帮助您的 3 种方式）](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/)，以及[10 Intro Tips to Tableau When You’re Handed Someone Else’s Workbooks（拿到其他人的工作簿时的 10 个入门技巧）](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/)。

## 显示工作表详细信息

编辑可视化项以查看对工作簿、数据源、字段和当前工作表布局的描述时，单击“工作表”\>“描述工作表”。此摘要的第一行包含标题，并提供其他重要摘要信息。然后，您可以将此信息复制并粘贴到其他应用程序中。

![通过工作表标签描述工作表。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/describesheet.gif)

**注意：** 如果启用了“趋势线”，则“描述工作表”对话框包含有关趋势线模型的信息。有关详细信息，请参见[评估趋势线显著性](https://help.tableau.com/current/public/desktop/zh-cn/trendlines_add.htm#significance)。如果启用了“预测”，则“描述工作表”对话框包含有关估计数据的信息。有关详细信息，请参见[预测描述](https://help.tableau.com/current/public/desktop/zh-cn/forecast_describe.htm)。

## 显示字段详细信息

在“数据”窗格内某个字段的上下文菜单中单击“描述”时，可以查看工作簿、数据源、字段和当前工作表的布局的描述。此摘要的第一行包含标题，并提供其他重要摘要信息。然后，您可以将此信息复制并粘贴到其他应用程序中。

![描述“数据”窗格上的一个字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/describefield.gif)

## 查找“数据”窗格中的字段

从视图中的字段中，您可以轻松地在“数据”窗格中找到该字段。当您需要处理一长串字段中的特定字段或字段具有相似名称时，这可能非常有用。

若要查找“数据”窗格中的字段，请执行以下操作：

1. 右键单击视图中的胶囊打开下拉菜单
2. 选择**“在数据窗格中查找”**

“数据”窗格中的字段会突出显示，就像您单击该字段时一样。

![字段“Genre”（流派）的下拉菜单和“数据”窗格中突出显示的相同字段](/tableau/current/zh-cn/public/desktop/zh-cn/Img/inspectdata_find-in-data-pane.png)