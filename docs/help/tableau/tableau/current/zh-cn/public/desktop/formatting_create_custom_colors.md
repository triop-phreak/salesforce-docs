---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0205a06c2381c815acd265a8bf1053d983704a437e597d8513468eea19468cc0
title: 创建自定义调色板
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abd0fde6fcbb32b94ff5933cec7ddb82279044950341ae6115881834f9c19575
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 创建自定义调色板

Tableau Desktop 安装了许多预先设计的调色板，这些调色板对于数据可视化非常有效。您还可以选择创建和使用自己的自定义调色板，这对于品牌推广目的很有用。

在 Tableau 版本 2025.3 或更高版本中，您可以直接在 Tableau Desktop 的工作流程中创建自定义调色板。在早期版本的 Tableau Desktop 中，您可以通过修改随您的 Tableau 版本一起安装的 preferences.tps 文件来创建自定义调色板。

在 Tableau 版本 2026.1 或更高版本中，启用 Tableau Agent 的站点上的用户可以使用自然语言描述生成自定义调色板。例如，您可以让 Tableau Agent 根据特定主题（例如“日出”）创建调色板。

Tableau 提供三种类型的调色板：

分类：对于没有固有顺序的离散字段（例如，产品名称和类别），为每个项目分配唯一颜色。

发散：对于连续字段，使用从中性中点辐射的两种对比色（例如，白色或浅灰色）来显示具有正负值或与基线偏差的定量数据。颜色强度表示量级。

连续：对于连续字段，使用浓度不同的单一颜色来表示一系列定量值，非常适合具有自然级数的数据（例如，从低到高、全为正数或全为负数）。

## 直接在 Tableau 工作簿中创建自定义调色板（Tableau 版本 2025.3 及更高版本）

在 Tableau Desktop 中，可以通过几种方式创建自定义调色板。最常用的方法是通过“标记”卡上的“颜色编码”框，或通过工具栏访问的“设置工作簿格式”菜单。

### 通过“标记”卡上的“颜色”访问自定义调色板

在 Tableau 工作表上，将字段拖放到“标记”卡的“颜色”上。

在“标记”卡上选择“颜色”。

选择“编辑颜色...”  
![“标记”卡中的“编辑颜色”选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_EditColors.png)  

在“编辑颜色”对话框中，展开调色板下拉列表，滚动到底部，并选择“创建自定义调色板”。

#### 使用 Tableau Agent（Tableau 版本 2026.1 及更高版本）生成自定义调色板

如果您的站点支持 Tableau Agent，您可以使用自然语言提示词生成自定义调色板。

若要了解有关将您的站点与 Tableau Agent 连接的详细信息，请参见[使用 Tableau Agent 构建视图和浏览数据](https://help.tableau.com/current/pro/desktop/zh-cn/desktop_einstein.htm#get-started-with-tableau-agent)。

1. 按照步骤进行操作，创建自定义调色板。

1. 在“创建自定义调色板”对话框中，选择“自动生成”。
2. 使用自然语言描述您要添加的调色板。例如，“山上的日出”。
3. 选择“生成调色板”。

Tableau 将根据调色板的描述自动生成色板。您可以通过拖放色板来对色板重新排序，也可以通过将鼠标悬停在色板上并单击出现的“X”图标来从调色板中移除色板。重复步骤 2 至步骤 4 中描述的过程，将新色板附加到现有集合。

1. 生成完色板后，选择“添加色板”。  
      
    ![“创建自定义调色板”工作流中的“自动生成色板”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_colorpalette_AI.png)
2. 为自定义调色板命名。
3. 按“保存”。

##### 使用 Tableau Agent 生成调色板的提示

为了在提示 Tableau Agent 选择自定义调色板时获得最佳效果，请遵循以下准则：

- **具体且具有描述性：**在提示词中使用详细的主题或配色方案，而不是单个单词，以便为代理提供更多上下文。
- **专注于视觉语言**：确保您的请求使用与颜色直接相关的语言，并避免模糊描述。
- **注意字符限制：**提示词限制为最多 1,024 个字符。
- **验证访问权限**：只有当您登录后，Tableau Agent 功能才在启用代理的站点上可用。如果遇到访问错误，请与管理员联系以确认该功能对于您的站点处于活动状态，并且您已正确登录。

**重要的审查说明：** 在添加 AI 生成的调色板之前，请始终对其进行审查。这些调色板可能不会自动遵守辅助功能标准、颜色对比度要求或特定的商标准则。确保色板满足您的品牌和可见性需求。

#### 创建分类自定义调色板

分类调色板提供多种不同颜色，可分配给离散维度。例如，将诸如“Region”（区域）之类的离散维度放在“颜色”卡上时，Tableau 将应用分类颜色图例。  
![分类调色板的“创建自定义调色板”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_CreateCategorical.png)  

1. 为自定义调色板命名。
2. 选择是要基于预加载的调色板创建调色板还是不创建。
3. 选择“粘贴色板”输入多个十六进制代码或 RGB 值，或选择“添加色板”单独添加颜色。

从“添加色板”对话框中，您可以：

- 从“深色”或“浅色”调色板中选择颜色
- 输入十六进制代码
- 从系统的颜色选择器中选择加号以添加颜色  
      
    ![“添加颜色”对话框，该对话框在选择“添加色板”时打开。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_AddColorSwatch.png)

从颜色选择器对话框中，您可以：

- 输入十六进制代码
- 输入红/绿/蓝 (RGB) 和色调/饱和度/值 (HSV) 值
- 从颜色选择器光谱中选择一种颜色  
    ![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_ColorPicker.png)

1. 选择“确定”。
2. 继续添加色板，直至构建了自定义调色板并保存工作。

导航到“标记”卡上的颜色编码框时，您可以将自定义调色板中的颜色分配给可视化项上的字段。

#### 创建连续自定义调色板

连续调色板显示浓度不同的单一颜色。您必须至少指定连续颜色范围中的两种结束颜色。Tableau 会推断其间的色调。  
  
![连续调色板的“创建自定义调色板”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_CreateSequential.png)

1. 为自定义调色板命名。
2. 选择是要基于预加载的调色板创建调色板还是不创建。
3. 在“十六进制代码”字段中输入十六进制代码（不带 # 符号），选择一个空色板以使用颜色选择器，或选择“粘贴色板”以输入多个十六进制代码或 RGB 值。

#### 创建发散自定义调色板

发散调色板结合了两个连续调色板，它们共享一个中心颜色，但在它们的极端位置有所不同。此调色板类型使用颜色强度（亮度或深色）来指示数值大小，而特定色调（例如橙色或蓝色）则表示值的范围。发散调色板常用于区分正值与负值。  
  
![发散调色板的“创建自定义调色板”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_CreateDiverging.png)

1. 为自定义调色板命名。
2. 选择是要基于预加载的调色板创建自定义调色板，还是不创建。
3. 在“十六进制代码”字段中输入十六进制代码（不带 # 符号），选择一个空色板以使用颜色选择器，或选择“粘贴色板”以输入多个十六进制代码或 RGB 值。

#### 粘贴色板

粘贴多个十六进制代码或 RGB 值（用逗号分隔），一次添加多个色板。  
  
![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_ImportSwatches.png)

### 通过“格式”菜单访问自定义调色板

1. 在“格式”菜单上，选择“工作簿”。
2. “设置工作簿格式”窗格替代了左侧的“数据”窗格，并提供了一系列下拉列表，您可以在其中更改工作簿中的字体、线条样式和调色板。
3. 滚动到“调色板”，然后展开要添加的调色板类型旁边的菜单：“分类”、“发散”或“连续”。  
      
    ![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_ColorPalettes.png)
4. 在所有可用调色板之间滚动到底部，并选择“创建自定义调色板”。

### 删除或修改自定义调色板

1. 在 Tableau 工作表上，在“标记”卡上选择“颜色”。
2. 选择“编辑颜色...”
3. 在“编辑颜色”对话框中，展开调色板下拉列表，然后选择要删除或修改的调色板。
4. 对于分类调色板，选择铅笔图标可修改调色板，或选择垃圾桶图标可删除调色板。  
    对于发散调色板或连续调色板，展开所选调色板右侧的菜单，然后选择“编辑自定义调色板”或“删除调色板”。  
      
    ![放大的“编辑颜色”对话框，以显示分类调色板的编辑和删除功能。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_Categorical.png)  
      
    ![定性调色板的“编辑颜色”对话框，其中包含用于修改或删除自定义调色板的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **警告**：您无法还原已删除的自定义调色板。它们存储在 Tableau 的首选项文件中。如果在 Tableau Desktop 中删除自定义调色板，则也会从首选项文件中删除该调色板。

1. 在“编辑自定义调色板”对话框中，您可以通过选择色板来更改颜色。若要从调色板中移除某种颜色，请选择将鼠标悬停在该颜色上时出现的 X。  
      
    ![能够从自定义调色板中删除色板。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/CustomColor_AddSwatch.png)

## 通过修改首选项文件创建自定义调色板（Tableau Desktop 2025.2 及更低版本）

在 Tableau Desktop 2025.2 及更低版本中，您可以通过修改 Tableau 随附的 Preferences.tps 文件来创建和使用自己的自定义调色板。

在修改 Preferences.tps 以添加颜色时，请为新颜色使用标准 HTML 格式（十六进制代码 #RRGGBB 或“红绿蓝”格式）。保存工作簿并重新启动 Tableau Desktop 时，您添加到 Preferences.tps 的调色板名称将出现在“选择调色板”下拉列表（“编辑颜色”对话框）中。可以像使用任何其他调色板一样使用自定义调色板。

### 关于首选项文件

您可以根据需要向 Preferences.tps 文件中添加任意多个自定义调色板，分别包含所需的多种颜色。尽管每个自定义调色板可以添加的颜色数量没有限制，但“编辑颜色”对话框仅显示 20 种颜色。如果您需要手动为数据项分配超过 20 种颜色，您可能需要创建多个自定义调色板，每个调色板中的颜色为 20 或更少。

在修改 Preferences.tps 以添加颜色时，请为新颜色使用标准 HTML 格式（十六进制代码 #RRGGBB 或“红绿蓝”格式）。保存工作簿并重新启动 Tableau Desktop 时，您添加到 Preferences.tps 的调色板名称将出现在“选择调色板”下拉列表（“编辑颜色”对话框）中。可以像使用任何其他调色板一样使用自定义调色板。

**注意**：编辑 Preferences.tps 文件时，请确保使用直引号（`' '` 或 `" "`）来分隔调色板名称和类型，而不是使用弯引号（“ ” 或 ‘ ’）。

### 编辑首选项文件

Preferences.tps 文件位于安装 Tableau Desktop 时创建的“我的 Tableau 存储库”文件夹中，可能位于“文档”中。该首选项文件是一个基本 XML 文件，可在文本编辑器打开进行修改。未编辑过的首选项文件如下所示：

![记事本中的“首选项”菜单，带有基本导航选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color4.png)

**编辑首选项文件：**

1. 转到“文档”目录中的 我的 Tableau 存储库 文件夹，并使用文本编辑器打开 **Preferences.tps** 文件。
2. 在开始和结束 `workbook` 标记之间，插入开始和结束 `preferences` 标记，使其如下所示：
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **注意**：如果您的 **Preferences.tps** 文件已经有首选项标签，则无需再次添加它们。

1. 按照以下程序之一创建自定义调色板，方法是在 `color-palette` 标签之间插入 `preferences` 标签。例如：
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    调色板可以是分类调色板 (`type="regular"`)、连续调色板 (`type="ordered-sequential"`) 或发散调色板 (`type="ordered-diverging"`)。
2. 若要添加更多调色板，请插入另一组 `color-palette`标签。
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. 您必须重新启动 Tableau Desktop 以查看新的调色板。

### 创建分类调色板

分类调色板包含多种不同颜色，可分配给离散维度成员。例如，在将诸如“Region”（区域）等离散维度放在“颜色”卡上时，将使用分类颜色图例。

![具有四种颜色编码区域的图例。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color12.png)

在首选项文件中，分类调色板是 `type="regular"`。

构建自定义分类调色板

下面是一个示例，演示了为添加分类调色板要在 `preferences` 标记之间添加的内容。请注意，`type` 属性指定为 regular，即将此调色板标识为分类调色板。

**创建自定义分类调色板：**

1. 在 **Preferences.tps** 文件的“preferences”标记之间，粘贴以下内容。请务必使用直引号，而不要使用大括号来分隔调色板的名称和类型。
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. 保存 **Preferences.tps** 文件，然后重新启动 Tableau Desktop。
3. 打开数据源，如 Superstore - Sample 数据源。
4. 从“数据”窗格中，将一个离散维度（例如**“Region”（区域）**）拖到**“颜色”**。
5. 单击颜色图例菜单箭头，并选择**“编辑颜色”**。
    
    ![上下文菜单包含编辑颜色、设置图例格式、显示和编辑标题、突出显示选定项、排序和隐藏卡的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color9.png)
6. 在“编辑颜色”对话框中，从调色板下拉列表中选择新的自定义调色板。
    
    ![“编辑颜色”对话框，其中包含选择数据项和分配调色板的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color13.png)
7. 单击**“分配调色板”**按钮，将自定义颜色分配给各个字段。
8. 单击**“确定”**。
    
    ![区域数据的“编辑颜色”对话框，其中包含用于分配和重置调色板的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color5.png)

### 创建连续调色板

另一种类型的调色板是连续调色板。这种类型的调色板用于连续字段，通常用于度量。通常，连续调色板显示浓度不同的单一颜色。

您必须至少指定连续颜色范围中的两种结束颜色。Tableau 将推断其间的色调。

![用于选择销售数据调色板的对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color2.png)

构建自定义连续调色板

下面是一个示例，演示了为添加连续调色板要在 `preferences` 标记之间添加的内容。请注意，`type` 属性指定为 `ordered-sequential`，即将此调色板标识为连续调色板。

**创建自定义连续调色板：**

1. 在 Preferences.tps 文件中的 `preferences` 标记之间，粘贴以下内容。请务必使用直引号，而不要使用大括号来分隔调色板的名称和类型。
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. 保存 Preferences.tps 文件，然后重新启动 Tableau Desktop。
3. 打开一个数据源，例如“Superstore- Sample”数据源。
4. 从“数据”窗格中，将一个度量（例如，**“Sales”（销售额）**）拖到**“颜色”**。
5. 单击颜色图例菜单箭头，并选择**“编辑颜色”**。
6. 在“编辑颜色”对话框中，从调色板下拉列表中选择自定义调色板。
7. 如果您想要在一个框内定义每种颜色渐变，请选中**“渐变颜色”**复选框，并在“阶”文本框中键入想要显示在条形中的色阶数。
8. 单击**“高级”**按钮。
9. 选中**“开始”**复选框，并在文本框中键入所需的连续统一体低端的数字。
10. 单击**“应用”**按钮以查看结果，并根据需要进行调整。颜色范围将按您在 Preferences.tps 文件中指定的顺序从高浓度到低浓度排列（或相反）。Tableau 中连续调色板的默认设置是使连续体的较高一端显示浓色，使较低一端显示淡色，通过选中“倒序”复选框可反向显示。
    
    ![颜色编辑对话框，配有调色板、滑块和范围控制设置以及带有自定义调色板设置的文本编辑器。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color6_0.png)

### 创建发散调色板

调色板的第三种类型是发散调色板。发散调色板不是从一个极端到另一个极端的渐变，而是像两个连续的调色板，它们中间共用一种颜色，但极端不同。这种类型的调色板显示两个范围的值，使用颜色强度（多暗或多亮）来显示数字的大小，使用实际颜色（橙色或蓝色）来显示数字所在范围。发散调色板最常用于区分正数与负数。

![颜色渐变刻度表示总利润为 523,589 美元](/tableau/current/zh-cn/public/desktop/zh-cn/Img/divergent_standard.png)

构建自定义发散调色板

下面是一个示例，演示了为添加发散调色板要在 `preferences` 标记之间添加的内容。请注意，`type` 属性指定为 ordered-diverging，即将此调色板标识为发散调色板。

**创建自定义发散调色板：**

1. 在 **Preferences.tps** 文件中的 `preferences` 标记之间，粘贴以下内容。请务必使用直引号，而不要使用大括号来分隔调色板的名称和类型。
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. 保存 **Preferences.tps** 文件，然后重新启动 Tableau Desktop。
3. 打开数据源，如 Superstore - Sample 数据源。
4. 单击**“分配调色板”**按钮。将按颜色出现在首选项文件中的顺序来使用该调色板中的颜色。

![编辑颜色对话框显示具有特定货币范围的不同调色板和具有自定义调色板设置的文本编辑器。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/custom_color7_0.png)

### 使用已停用的（经典）调色板  

在版本 10.0 中，Tableau 创建了两个新的调色板，更新了一些现有调色板（例如 Tableau 10 和 Tableau 20），并停用了其他一些调色板。如果要继续使用已停用的某个调色板，您可以编辑 Preferences.tps 文件，添加该调色板的十六进制值。可以根据需要添加任意多个颜色板。

已停用调色板的十六进制值

下表列出了已停用的调色板，以及您可在 Preferences.tps 文件中使用以便还原这些调色板的 XML 代码和十六进制值。如果按原样使用代码，调色板名称将以 Classic 开头，指明这些调色板是版本 10.0 之前的调色板。在许多情况下，已停用的调色板有更新版本。

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">版本 9.x 调色板名称</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">版本 9.x 十六进制值</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">现在称为 <b>Tableau Classic 10</b>。</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-10.png" alt="包含十种颜色的调色板。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Medium</p><p>现在称为 <b>Tableau Classic Medium</b>。</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-10-medium.png" alt="包含十种颜色的调色板。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 Light</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-10-light.png" alt="包含十种柔和色彩的调色板。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>现在称为 <b>Tableau Classic 20</b>。</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-20.png" alt="包含二十种颜色的调色板。"></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gray 5</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-gray5.png" alt="包含灰色调的调色板"></p><p>替换为<span class="uicontrol">“Seattle Grays”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Color Blind 10</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-color-blind.png" alt="色盲人士可访问的调色板"></p><p>更新为<span class="uicontrol">“Color Blind”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Traffic Light</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-traffic-light.png" alt="交通灯 Tableau 调色板。"></p><p>更新为<span class="uicontrol">“Traffic Light”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 6</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-purple_pink_gray_6.png" alt="包含 6 种紫色、粉色和灰色调的调色板"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Purple-Gray 12</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-purple_pink_gray_12.png" alt="包含 12 种紫色、粉色和灰色调的调色板"></p><p>更新为<span class="uicontrol">“Purple-Pink-Gray”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 6</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-green-orange-cyan-yellow-6.png" alt="包含 6 种绿色、橙色和黄色调的调色板"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Orange 12</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-green-orange-cyan-yellow-12.png" alt="包含 12 种绿色、橙色和黄色调的调色板"></p><p>更新为<span class="uicontrol">“Green-Orange-Teal”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 6</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-blue-red-brown-6.png" alt="包含 5 种蓝色、红色和棕色调的调色板"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue-Red 12</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-blue-red-brown-12.png" alt="包含 12 种红色、棕色和蓝色调的调色板。"></p><p>更新为<span class="uicontrol">“Blue-Red-Brown”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Cyclic</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-cyclic.png" alt="渐变调色板"></p><p>更新为<span class="uicontrol">“Hue Circle”</span>。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-green.png" alt="绿色渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Gray</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-gray.png" alt="灰色渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Blue</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-blue.png" alt="蓝色渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red.png" alt="红色渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-orange.png" alt="橙色渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Red</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-area-red.png" alt="红色渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Green</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-area-green.png" alt="绿色渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Brown</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-area-brown.png" alt="温暖的棕色渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-green.png" alt="从红色到绿色的渐变。"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-blue.png" alt="从红色到蓝色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-Black Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-black.png" alt="从红色到黑色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Area Red-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-area-red-green.png" alt="从红色到绿色的渐变。"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-orange-blue.png" alt="从橙色到蓝色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Green-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-green-blue.png" alt="从绿色到蓝色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Green Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-white-green.png" alt="从红色到白色再到绿色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Black Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-white-black.png" alt="从红色到白色再到黑色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-White-Blue Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-orange-white-blue.png" alt="从橙色到白色再到蓝色的渐变"></p><p>已更新。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Black Light</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-white-black-light.png" alt="从红色到白色再到黑色的淡淡渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Orange-White-Blue Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-orange-white-blue-light.png" alt="从橙色到白色再到蓝色的淡淡渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Red-White-Green Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-white-green-light.png" alt="从红色到白色再到绿色的淡淡渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Red-Green Light Diverging</p><p><img src="https://help.tableau.com/current/public/desktop/zh-cn/Img/tableau-red-green-light.png" alt="从红色到绿色的淡淡渐变"></p><p>已停用。</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>