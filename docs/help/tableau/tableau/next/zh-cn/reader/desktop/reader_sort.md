---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e9bb4ad3386e3cf53583b89417d51296e3383d8ef339aa95acc6af3c39f0573
title: 对数据进行排序
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/reader/desktop/reader_sort.md
canonical_url: https://help.tableau.com/v0.0/reader/desktop/zh-cn/reader_sort.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50ed9eb62b3f82cd55339be344f9e709dc671299536922fcfaee86c70c210ed1
description: 在 Reader 中，可以根据视图中所用的度量对表中的项进行排序。通过排序可以控制表中所列维度成员的顺序，并且通常可以显示字段之间的关系。
---
[跳转到主要内容](#main-content)

# 对数据进行排序

在 Reader 中，可以根据视图中所用的度量对表中的项进行排序。通过排序可以控制表中所列维度成员的顺序，并且通常可以显示字段之间的关系。

#### 对表中的项进行排序：

1. 选择要排序的项。
2. 单击工具栏上的某个排序按钮 ![](/tableau/next/zh-cn/reader/desktop/zh-cn/Img/quick_sort1_59x27.png)。

**注意：**排序按钮的工具提示显示将对表进行排序的方式。

例如，单击“升序排序”按钮在图表中按最低销售额到最高销售额的顺序对条重新排序，如下所示。

![](/tableau/next/zh-cn/reader/desktop/zh-cn/Img/rsort2_684x465.png)

还可以通过拖动列中的字段标签来对各项进行排序。在下面的示例中，拖动“Regular Espresso”以将其移到“Mint”下面。黑线指示了新位置。

![已排序的列。](/tableau/next/zh-cn/reader/desktop/zh-cn/Img/sortcolumn.png)

您也可以使用“图例”对视图中的项进行手动排序。若要对项进行手动排序，请执行以下步骤：

1. 在“图例”，右键单击空白中的任意位置，并从上下文菜单中选择“排序”。
2. 在“排序”对话框内的“手动”部分中，选择想要重新排序的项，然后使用“向上”和“向下”按钮在列表中移动项。
    
    ![选择了“手动排序”选项的“排序”对话框。](/tableau/next/zh-cn/reader/desktop/zh-cn/Img/ManualSort.png)

## 重置排序顺序

可通过单击“撤消”按钮或将工作簿恢复为其已保存状态来重置表的排序方式。有关如何恢复工作簿的详细信息，请参见[恢复工作簿](https://help.tableau.com/v0.0/reader/desktop/zh-cn/revert.htm)。