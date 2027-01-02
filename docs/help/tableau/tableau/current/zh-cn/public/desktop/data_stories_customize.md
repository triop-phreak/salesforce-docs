---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: caf2b5c100f555600089d1f665cfd4cc2471a489e1d425c2ecc97f6613c6ee79
title: 自定义您的 Tableau 数据故事
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_customize.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30abbe87d02a2e106a69918725b3bce6b24368455ed4c44e45577357e30b7761
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 自定义您的 Tableau 数据故事

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

您可以使用针对您的受众群体量身定制的自定义语言，以针对您的业务的特定洞察来补充您的 Tableau 数据故事。从数据故事中确定对您的受众群体最重要的分析和数据，并使用您自己的语言创建最具影响力的故事。与整体 Tableau 数据故事一样，自定义内容中使用的数据和变量是动态的，会随着仪表板进行调整。  

## 添加您自己的洞察

1. 在您的数据故事中，单击“编辑”以打开“编辑”对话框。
2. 找到您要撰写的部分，然后单击“添加自定义项目”。  
      
    ![“编辑故事”对话框，允许用户选择哪些句子出现在故事中](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_add.png)
3. 在出现的字段中输入您的自定义文本。
4. 单击“保存”。

## 添加页眉和页脚

您可以在数据故事的顶部和底部插入自定义文本。通过页眉和页脚，您可以将自己的定性分析添加到故事中，包括对数据趋势的额外解释，或附加法律和隐私免责声明。  
  

1. 在您的数据故事中，单击“编辑”以打开“编辑”对话框。
2. 单击“显示注释”开关。
3. 输入您的自定义注释。  
      
    ![“编辑故事”对话框，“显示注释”开关处于“打开”位置。自定义注释显示“This is my custom note”（这是我的自定义注释）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_note.png)
4. 单击“保存”。

您的注释现在显示在数据故事的顶部或底部。  

## 添加函数

在数据故事中使用函数是自定义故事并找到对您和您的业务最重要的洞察的好方法。

举例来说，如果您想知道一段时间内旅游收入的平均总和，请选择 Average 作为您的函数，然后将度量指定为 SUM(Tourism Inbound)。这将返回入境旅游的平均总和。  
  

1. 在您的数据故事中，单击“编辑”以打开“编辑”对话框。
2. 单击对话框右侧的菜单，然后选择“添加函数”。  
      
    ![“编辑故事”对话框，其中一个故事句子被选中，因此菜单处于打开状态。“添加函数”选项突出显示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_add_function.png)
3. 选择一个数据故事函数并填写必填字段。  
      
    ![用于键入函数的打开字段，以及用于定义自定义函数、维度、度量和筛选器维度值的下拉菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_add_function_complete.png)
4. 单击“添加到版块”。
5. 单击“保存”。  
      
    ![页脚中有自定义注释的示例故事。自定义注释突出显示，故事的其余部分处于阴影中。注释显示“Average Sum per Year 434.09 billion”（每年平均总和为 4340.9 亿）。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_function_story.png)

自定义内容现在显示在您的数据故事中。  
  

## 添加条件

对于您编写的每个自定义句子，您可以添加一个条件来确定该句子是否在您的数据故事中呈现。如果满足条件，自定义句子将出现在您的故事中。如果不满足条件，则不会出现自定义句子。  

您可以对每个自定义句子应用多个条件，并且可以使用“添加条件”对话框中的“任意”或“全部”按钮合并这些条件。

条件语句最常用于数值比较，但该函数还支持使用等号 (=) 或不等号 (!=) 进行字符串匹配。  
  

1. 在您的数据故事中，单击“编辑”以打开“编辑”对话框。
2. 输入您的自定义句子。
3. 单击对话框右侧的菜单，然后选择“添加条件”。
4. 定义用于告知条件逻辑的自定义函数。在这个例子中，“We have met our quota”这句话表明入境旅游总和是否大于 5 万亿。  
    ![您可以在其中输入条件的文本字段。有一个“添加条件”按钮和两个公式字段来定义何时满足条件。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_add_condition.png)
5. 单击“添加到版块”。
6. 单击“保存”。

现在，仅当满足条件时，自定义句子才会出现在您的数据故事中。  

## 复制自定义内容

您可以轻松复制添加到数据故事中的自定义内容，从而更轻松地构建句子的不同变体。我们建议在应用阈值、构建语言变体和创建不同的逻辑变体时复制完全构建的自定义句子。  
  

1. 在您的数据故事中，单击“编辑”以打开“编辑”对话框。
2. 如果需要，创建一个自定义句子，包括函数和条件。
3. 在完成的句子框中，单击框右侧的菜单，然后选择“复制”。  
    ![“编辑故事”对话框，其中一个故事句子被选中，因此菜单处于打开状态。“复制”选项突出显示。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_duplicate.png)
4. 单击重复的句子，根据需要进行更新，然后单击“添加到版块”。
5. 单击“保存”。

当您复制一个句子时，所有的函数和条件语句也会复制过来。复制的项目符号直接出现在同一版块中原始项目符号的下方。

**注意**：复制的项目符号只能添加到原始项目符号所在的版块。  

## 在向下钻取版块中添加自定义内容

对于具有两个维度的故事，第一个版块之后的每个版块都称为向下钻取版块。向下钻取版块侧重于单个主要维度实体（即以下示例中的美洲）。  

因为向下钻取版块具有相同的内容结构，所以在第一个版块（即欧洲）中添加的自定义内容将应用于每个其他版块（即美洲）。您只能在第一个向下钻取版块中创建或编辑内容。  
  

1. 在您的数据故事中，单击“编辑”以打开“编辑”对话框。
2. 在第一个向下钻取版块中，单击“添加自定义项目”以添加到每个实体。
3. 输入您的自定义内容。
4. 单击“保存”。  
      
    ![“编辑故事”对话框，其中有一个按钮，显示“向每个实体添加自定义项目”](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_custom_drilldown_after.png)

向下钻取版块中的自定义内容已经有一个名为当前类别值（动态）的上下文变量。这将创建一个名为当前类别值（动态）的维度值选项，它始终表示向下钻取版块所涉及的版块。

> [!TIP]
> 
> **提示：**若要创建仅出现在单个特定向下钻取版块中的内容，您可以使用条件逻辑来确保它只在适当的地方写入。

## 此部分中的其他文章