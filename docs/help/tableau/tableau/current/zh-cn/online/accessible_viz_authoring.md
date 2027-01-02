---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa513a16f00124fff3e08752f4a79982fef58982e305cb8dd3c948e2d0c6c51b
title: 使用辅助技术制作可视化项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/zh-cn/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a115b50c9bb22a665840fe377eb2f792956b7b0da9c44035cbf1250022ec694
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[跳转到主要内容](#main-content)

# 使用辅助技术制作可视化项

从 Tableau 2026.1 开始，您只需使用键盘即可在 Tableau Cloud 和 Tableau Public 上制作和编辑可视化项。这种仅使用键盘的功能允许用户在没有鼠标的情况下创建内容，从而为使用屏幕阅读器或喜欢键盘导航的用户提供一致的体验。Tableau 会在您导航时提供通知，确保您了解界面的哪个部分处于焦点位置。

## 使用键盘编辑视图

您可以使用标准键盘操作在“数据”窗格中导航、向可视化项中添加字段，以及重新排列功能区上的项目。

### 从“数据”窗格向工作表中添加字段

1. 使用 Tab 键将焦点移至“数据”窗格。
2. 使用向上和向下箭头键在字段列表中移动。
3. 若要选择或取消选择字段，请按空格键。若要选择字段并打开其上下文菜单，请按 Enter。

使用上下文菜单，您可以将字段准确地放在可视化项上想要的位置。

1. 从上下文菜单中，从菜单中选择“添加到”。
2. 使用箭头键选择要放置字段的位置。当您用箭头浏览各个位置时，目标区域（如“列”功能区或“页面”卡）上将出现一个橙色焦点指示器。
3. 按空格键将项目拖放到指定位置。Tableau 会将字段添加到视图并立即更新可视化项。

将字段拖放到指定位置时，焦点将返回到“数据”窗格。

如果要取消操作或关闭上下文菜单而不进行选择，请按 Esc。这会将焦点返回到“数据”窗格中的字段。

您也可以通过与“智能显示”面板交互，使用键盘构建可视化项。若要了解有关使用“智能显示”构建视图的详细信息，请参见[使用“智能显示”启动视图](https://help.tableau.com/current/pro/desktop/zh-cn/buildauto_showme.htm)。

### 配置“筛选器”和“标记”卡的选项

将字段拖到“筛选器”或“标记”卡上时，还需要完成一些步骤。

#### 对于筛选器：

1. 将字段放到“筛选器”卡上。此时会打开“筛选器配置”对话框。
2. 使用 Tab 键可在筛选对话框的各个部分（例如，“常规”或“条件”）之间移动。
3. 按 Enter 打开选项的一个部分或选项列表。
4. 使用箭头键浏览可用选项。
5. 再次按 Enter 选择要筛选的项目。
6. 配置筛选器后，按 Tab 直到到达所需的操作按钮（例如，“重置”、“应用”、“取消”或“确定”）。
7. 按 Enter 确认您的选择。筛选器将保存，对话框将自动关闭。

#### 对于“标记”卡：

1. 将所需字段放在“标记”卡上。
2. 使用箭头键选择用于编码的特定视觉属性（例如，颜色、大小、标签）。
3. 按空格键将字段放在该编码框上。

##### 若要为“标记”卡上的现有字段配置设置，请执行以下操作：

1. 确保相关卡或字段处于焦点位置，然后按 Enter 打开其上下文菜单以获取更多可视化选项。
2. 使用 Tab 键在菜单中的各种设置之间移动（例如，在“颜色”卡中，在“编辑颜色”、“不透明度”、“边框”和“光环”之间导航）。
3. 在设置处于焦点位置时，使用箭头键调整该值。例如，在“不透明度”处于焦点位置时，使用向左键或向下键减少不透明度，使用向右键或向上键增加不透明度。

### 使用键盘与可视化项上的字段进行交互

放在可视化项上的字段通常称为“胶囊”。您可以将它们移动到其他位置、将它们复制到其他位置，以及从可视化项中移除它们，但键盘操作方式略有不同。

1. 使用 Tab 键在工作表中移动，直到您想要与之交互的胶囊处于焦点位置。
2. 按 Enter 打开胶囊的上下文菜单。
3. 使用箭头键导航到下一个操作，例如“移动到”或“复制到”，然后再次按 Enter。
4. 如果要移动或复制胶囊，请使用箭头键选择要放置胶囊的位置。当您用箭头浏览各个位置时，目标区域上会出现一个橙色焦点指示器。
5. 按空格键将项目移动或复制到新位置。
6. 如果要从可视化项中移除胶囊，请使用箭头键导航到“移除”，然后按 Enter。

焦点仍然在原地。举例来说，如果已将胶囊复制到“行”功能区，则焦点将始终位于“行”功能区上。

## 用于制作的键盘控件

### 可视化项制作键击方式

使用这些键盘控件无需鼠标即可构建可视化项。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Action</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">键击方式</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">在可视化项元素间将焦点向前移动</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">在可视化项元素间将焦点向后移动</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>选择并打开上下文菜单</p><p>展开或折叠卡片</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">打开上下文菜单</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter</span> 或 <span class="uicontrol">Shift + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">选择或取消选择架构中的某项</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">空格键</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">将胶囊向左移动</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 向左键</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">将胶囊向右移动</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 向右键</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">取消操作并返回上一个位置</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### 拖放键击方式

使用这些键盘控件无需鼠标即可拖放项目。

| Action | 键击方式 |
| --- | --- |
| 进入拖放模式 | 通过上下文菜单在目标（例如，“列”）上按 Enter |
| 向前移动 | 向右键或向下键 |
| 向后移动 | 向左键或向上键 |
| 放下项目 | 空格键 |
| 取消 | Esc |

### 演练：分三个步骤使用键盘向工作表中添加字段

**第一步：**从“数据”窗格中，使用箭头键导航到一个字段，然后按 Enter 选择该字段并打开其上下文菜单。  
![Tableau 的“数据”窗格，其中选择了一个名为“Genre”（流派）的维度。](/tableau/current/zh-cn/online/zh-cn/Img/accessible_authoring_step1.png)  

**第二步：**使用箭头键导航各个选项，然后按 Enter。例如，将所选内容移至“添加到”，然后按 Enter。  
  
![已选择“Genre”（流派）的 Tableau 数据窗格。流派的上下文菜单处于打开状态，焦点位于“工作表（自动）”上。](/tableau/current/zh-cn/online/zh-cn/Img/accessible_authoring_step2.png)

**第三步**：使用箭头键导航到字段的所需位置，例如“工作表（自动）”，然后按 Enter。  
  
![Tableau 工作区，在执行创建可视化项的步骤后，现在可以在其中创建表。](/tableau/current/zh-cn/online/zh-cn/Img/accessible_authoring_step3.png)

Tableau 会自动创建包含字段的可视化项，并根据数据类型和当前视图放在最合乎逻辑的位置。

## 使用键盘构建仪表板

您可以在仪表板中添加和移除工作表、在仪表板中导航，以及访问仪表板上的上下文菜单。全部使用标准键盘操作。

### 键盘焦点在仪表板上的工作方式

按下 Tab 键和 Shift+Tab 键，可按阅读顺序在仪表板的主要区域之间切换焦点：

1. 工具栏
2. 左侧窗格（“数据”窗格、“分析”窗格或“仪表板”窗格）
3. 仪表板画布，或工作表上的功能区和“标记”卡
4. 工作表标签

每按一次 Tab 键，焦点都会停靠在每个主要区域。当焦点进入某个区域后，可使用箭头键在该区域内的各个选项（例如工具栏按钮）之间完成导航切换‌。按 Enter 键或空格键将激活或选择突出显示的选项，而按 Esc 键则可让您返回到上一个导航级别。

### 在仪表板上选择和浏览分区

仪表板中的每个项（例如工作表、筛选器、图例或容器）都是一个分区。分区控件仅在您选择分区后才会出现。

1. 按 Tab 键将焦点移至某个分区。按布局顺序访问分区，容器先于其中的项。
2. 按空格键选择分区。将出现分区菜单按钮和拖动控柄。
3. 按 Tab 键从分区移至其拖动控柄，然后移至其分区菜单按钮。使用箭头键在分区菜单按钮之间移动。
4. 按 Enter 键进入分区并使用其内容，例如筛选器控件。使用箭头键在其中移动。
5. 按 Esc 键退出分区内容。再按 Esc 键一次以取消选择该区域。
6. 若要从分区中打开分区的上下文菜单，请按 Ctrl+Enter。

### 向仪表板添加工作表或对象

1. 在左侧窗格中，使用箭头键导航到工作表或仪表板对象，然后按 Enter 键打开其菜单。
2. 使用向上和向下箭头键导航到并选择“添加到”，然后按 Enter 键。
3. 选择目标位置：
    
    仪表板（自动）使用 Tableau 的自动放置功能来放置项。
    
    仪表板平铺区域将工作表放置在您选择的特定目标位置。
4. 如果您选择了特定目标位置，请使用箭头键在有效放置位置之间移动。使用向左或向上箭头键向后移动，使用向右或向下箭头键向前移动。移动不会循环，Tableau 会在到达开始或结束位置时通知您。
5. 按空格键或 Enter 键放置，或按 Esc 键取消。

当您移动时，Tableau 会播报每个位置，例如：“B3 到 C5。垂直容器内部。销售额图表左侧。利润表上方。”该位置是仪表板上 26 × 26 网格中的一个单元格。放置后，Tableau 会播报其添加的任何相关图例或控件，例如“已为双轴添加装运模式筛选器控件”。

在您将其放到目标位置或取消后，焦点将返回到您从中拖动的项，或返回到您移动的项。

### 仪表板制作操作按键

| 操作 | 键击方式 |
| --- | --- |
| 在区域、分区、拖动控柄和分区菜单之间移动 | Tab 或 Shift+Tab |
| 选择或取消选择分区；激活获得焦点的按钮 | 空格键 |
| 进入分区内容；激活获得焦点的按钮 | Enter |
| 离开分区内容，然后取消选择该分区 | Esc |
| 在分区内容内或分区菜单按钮之间移动 | 箭头键 |
| 打开分区上下文菜单 | Ctrl+Enter |

### 演练：分三个步骤使用键盘向仪表板中添加工作表

**步骤一：**从“数据”窗格中，使用箭头键导航到一个工作表，然后按 Enter 键选择该工作表并打开其上下文菜单。  
  
![显示工作表上下文菜单的仪表板界面。](/tableau/current/zh-cn/online/zh-cn/Img/dashboard_auth_step1_489x314.png)

**步骤二**：使用箭头键导航到“添加到”，然后按 Enter 键。  
  
![显示展开的自动和平铺分区放置选项的仪表板界面。](/tableau/current/zh-cn/online/zh-cn/Img/dashboard_auth_step2_489x288.png)

**步骤三**：使用箭头键选择目标放置位置，例如“仪表板（自动）”，然后按 Enter 键。  
  
![仪表板上现已显示工作表。](/tableau/current/zh-cn/online/zh-cn/Img/dashboard_auth_step3_494x339.png)

Tableau 会自动将工作表添加到仪表板，并将其放到最合乎逻辑的位置。