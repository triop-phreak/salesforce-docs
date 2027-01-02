---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3157ca59ca1b993f7b2569fd144fe4965dc7e2b620953eefb1c068ff876f9e84
title: 示例 - 一个调查趋势的故事
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/story_example.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/story_example.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cf6c9ffee50ed22c0f1829cfd196253096d5ca1cd39ad0cdfe3eb585699b94a
description: Walk through building a story that examines an earthquake trend.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 示例 - 一个调查趋势的故事

本文中的示例将引导您逐步构建关于随时间变化的地震趋势的故事。

Tableau 中的故事功能是展示此类型分析的绝佳方式，因为它具有逐步格式，可使您能够花点时间来说服受众。

此示例并不显示如何从头开始创建所有视图和仪表板，而是从现有工作簿开始创建。您将执行的操作是将故事拼凑在一起。若要继续操作并访问预构建的视图和仪表板，请从 Tableau Public 中下载以下工作簿：[地震趋势故事](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/EarthquakeTrendStory2/Finished-Earthquakestory)。

## 讲述故事

一个成功的故事须精心设计，这意味着它的目的很明确。在此示例中，故事的目的是回答以下问题：大地震是否更加普遍？

可以考虑多种方法 - 有关列表，请参见[讲述精彩故事的最佳实践](https://help.tableau.com/current/public/desktop/zh-cn/story_best_practices.htm)\- 但本文使用的一个总体方法是“随时间而改变”，因为它特别适合回答关于趋势的问题。在构建故事时，您会注意到其他数据故事类型（例如下钻查询和离群值）已混合在一起以支持总体方法。

## 构建故事

### 创建一个故事工作表

1. 使用 Tableau Desktop 打开您下载的“地震趋势故事”工作簿。
    
    如果您也有 Tableau Server 或 Tableau Cloud，并且想要在 Web 上而不是 Tableau Desktop 中进行制作，请将工作簿发布到 Tableau Server，单击“工作簿”，选择该工作簿，然后在“动作”下面选择“编辑工作簿”。
    
    打开工作簿后，您会看到它有三个仪表板。您将使用这些仪表板来构建您的故事。该工作簿还有一个完整版本的故事。
    
    **提示**：若要查看仪表板中的各个视图，请右键单击仪表板的选项卡，然后选择“取消隐藏所有工作表”。
2. 单击“新建故事”选项卡。
    
    ![“新建故事”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_new_story.png)
    
    Tableau 将打开一个新工作表作为切入点。
    
    ![Tableau 中故事点的空白画布。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_new_sheet.png)
3. 右键单击“故事 2”选项卡，选择“重命名工作表”，然后键入“地震故事”作为工作表名称。

### 说明问题

故事标题在任何时候都可见，它们是将故事目的摆在首要位置的一种方便的方式。默认情况下，Tableau 使用工作表名称作为故事标题。在 Tableau Desktop 中，你可以通过执行以下操作来覆盖该项：

1. 双击标题。
2. 在“编辑标题”对话框中，将 <工作表名称> 替换为以下内容：
    
    **大地震是否呈上升趋势？**
3. 单击“确定”。
    
    如果您正在 Tableau Server 或 Tableau Cloud 中制作，则故事标签是唯一可以更改标题的地方。

### 从大的开始

为了帮助定位您的受众，您创建的第一个故事点将显示可能最广泛的观点 - 整个行星的所有地震。

1. 在“故事”窗格中，双击“地图”仪表板以将其放在故事工作表上。如果您正在使用 Tableau Desktop，则还可以使用拖放功能将视图和仪表板添加到故事工作表中。
    
    ![一张带有筛选器的地图，显示了 1981 年 11 月 27 日发生的 4.000 级地震。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_point1.png)
    
    请注意有一个水平滚动条并且图例未完全显示。
    
    ![图例未完全显示的水平滚动条。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_not_fitting.png)
    
    您可以在仪表板上使用特殊设置，以防止发生这种情况。
2. 选择“地图仪表板”，在“仪表板”窗格上的“大小”下面，选择“适合地震故事”。此设置旨在针对故事将仪表板设置为理想大小。
    
    ![提供预设和自定义大小选项的下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_fittostory.png)
    
    再次查看地震故事。您会看到已经调整了它的大小，并且滚动条消失了。
3. 如果使用的是 Tableau Desktop，则添加此故事点的描述，例如_自 1973 年以来已经确切记录了 131,834 次震级为 4.0 或更大的地震_。
4. 通过单击显示为“在此编写故事点描述文本”的区域来添加说明文本。
5. 单击说明上的“更新”可保存您对故事点所做的更改。
    
    ![一张精确标明 4.0 级或更高级别地震发生地点的全球地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_story_update.png)

### 下钻查询

就像一部好小说的情节需要向前发展一样，数据故事也是一样。从您的下一个故事点开始，您将使用下钻查询技术来缩小故事的范围并继续向前叙述。

1. 若要将第一个故事点用作下一个故事点的基准，请单击左侧“新建故事点”下面的“复制”。
    
    ![通过“故事”菜单，您可以制作新的故事点或从现有仪表板中进行选择。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_duplicate.png)
2. 将“震级”筛选器更改为“7.000 - 9.100”，以便地图筛选掉较小的地震。地图会平移以显示太平洋“[火圈](https://earthquake.usgs.gov/learn/gloss)”，大多数大地震都发生在这一地带。
3. 添加说明，例如_每年大约两次地震适合评为“大地震”_
4. 如果使用的是 Tableau Desktop，则编辑说明以描述您在此故事点中进行的操作。例如：_自 2004 年以来，130,000 多次地震中，只有 174 次是 7.0 级或更大的地震 - 大约每年两次大地震。但很多人想知道，“地震是否发生得更频繁？”_
5. 单击故事工具栏中说明上方的“更新”可保存您所做的更改。
    
    ![将故事点添加到故事工作表的过程。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake2.png)

在下一个故事点中，您将进一步下钻查询并缩小故事的焦点，以便具体类型的地震“超级地震”能够进入视野内。

1. 单击第二个故事点中的“复制”，以将其用作第三个故事点的基准。
2. 将“震级”筛选器更改为“8.000 - 9.100”，以便地图筛选掉除超级地震之外的所有地震。
3. 添加说明和描述文本。
    
    - 说明：_这些超级地震已经引起了很多关注_
    - 描述（仅限 Tableau Desktop）：_最近的 8.0 级及以上的超级地震往往造成了重大损坏和生命损失。__在印度尼西亚和日本附近的海底超级地震还引起了海啸，造成数千人死亡。_
4. 单击“更新”保存所做的更改。
    
    ![显示十六次 8.0 级或以上地震的世界地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake3.png)

### 突出显示离群值

在接下来的两个故事点中，您将检查范围尽头的数据点（最近历史上最致命的两次地震），从而进一步与您的受众进行交互。

1. 像以前一样，使用“复制”创建一个新的故事点作为起点。
2. 将“震级”调整为“9.000-9.100”，您将只看到两个数据点。
3. 选择其中一个标记，例如 2004 年的印度洋地震和海啸，其震级为 9.1。
4. 使用地图菜单上的平移工具将其置于您的故事点中心。
    
    ![突出显示了平移功能的世界地图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake4.png)
5. 添加说明和描述文本。例如：
    
    - 说明：_2004 年的印度洋地震和海啸_
    - 描述（仅限 Tableau Desktop）：_2004 年印度洋地震是 2004 年 12 月 26 日发生的海底超级大地震。__它是有史以来记录的第三大地震，观察到的断层活动持续时间为 8.3 至 10 分钟，是有史以来的最长时间。_
6. 单击“更新”保存所做的更改。
7. 对 2011 年的日本地震和海啸重复上述步骤，并使用以下内容作为说明和描述文本。
    
    - 说明：_2011 年的日本地震和海啸_
    - 描述（仅限 Tableau Desktop）：_2011 年日本东北地区海岸地震是一次 9.0 级的海底大地震。__这是迄今为止袭击日本的最强大的地震，也是有历以来记录的第五最强的大地震。_
    
    请注意，您已经只用一个仪表板创建了引人注目的视觉故事 - 所有这一切都是通过筛选数据以及缩放和平移地图完成的。
    
    ![2011 年东北地震的视觉呈现，此次地震袭击了日本本州岛的东海岸，震级为 9.0 级。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake5.png)
    
    然而，我们仍然没有回答关键问题：大地震是否呈上升趋势？接下来的故事点将钻研这个问题。

### 显示趋势

在下一个故事点，您将切换到折线图（“时间表”仪表板），向您的受众显示您最初创建视图和仪表板时发现的趋势。

1. 从您正在构建的故事切换到“时间表”仪表板。
    
    ![“时间表”仪表板突出显示的故事。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_example_switch.png)
2. 在时间表仪表板上，将大小设置为“适合地震故事”。
3. 返回到您的故事，单击“空白”以创建一个新的故事点。
4. 双击“时间表”仪表板以将其添加到您的故事工作表中。
    
    自 1973 年以来，随着时时间的推移，越来越多的地震被报道。事实上，地震次数有了显著增加！
5. 添加说明，例如：_越来越多的地震被发现_
6. 使用“拖动以添加文本”以添加趋势描述（仅限 Tableau Desktop）：_自 1973 年以来，记录的地震数量稳步增加。__自 2003 年以来，这一趋势有所加快。_
    
    ![一个折线图，显示了自 1973 年以来记录的地震次数的持续上升。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake6.png)

### 提供您的分析

从您在这个故事中使用**“地图”仪表板**从事的早期工作中来看，您知道地震频率有区域差异。在下一个故事点中，您将拉入“区域时间表”仪表板，该仪表板按区域划分地震并添加趋势线，以帮助减小数据易变性。

1. 单击“空白”以创建新的故事工作表。
2. 双击“区域时间表”仪表板以添加到您的故事工作表中。亚太地区显然格外引人注目。
3. 添加说明，然后使用“拖动以添加文本”以添加注释，从而指出亚太地区的大量地震。
    
    - 说明：_特别是在太平洋沿岸的东边_
    - 描述（仅限 Tableau Desktop）：_按地理地区（按经度）对地震进行的粗略分类表明太平洋沿岸附近发生的有记录地震增加最显著。_
    
    ![描述 1974 年至 2012 年全球各地区地震频率的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake7.png)

### 回答问题

到目前为止，您的数据故事已经得出结论，自 1973 年以来，太平洋沿岸的地震频率有所增加，但原来的问题是大地震是否变得越来越频繁。

为了回答这个问题，在您的最后一个故事点中，你将筛选出较弱的地震，看看所产生的趋势线是什么。

1. 单击“复制”以创建新的故事工作表。
2. 将“震级”筛选器设置为“5.000-9.100”。请注意趋势线是如何变平的，但仍有轻微的增长。
3. 添加说明，然后使用“拖动以添加文本”以将您的答案添加到故事点。
    
    说明：_但大地震的趋势并不那么清楚_
    
    描述（仅限 Tableau Desktop）：_大地震似乎正在略微增加。__然而，应该进行更多的调查，以了解这种趋势是真实的还是最近少数特别强烈的地震所造成的。_
    
    ![1974 年至 2012 年地震发生情况的折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_earthquake8.png)
    
    数据故事通常就是这样，故事结束时还会有其他问题。
    
    是的，存在一种趋势，但它比较轻微。近年来报导的大地震（震级介于 5.000 - 9.100）数量有所增加，特别是在亚太区域，但那会不会只是一种自然变化呢？这可能是另一个故事的好主题。