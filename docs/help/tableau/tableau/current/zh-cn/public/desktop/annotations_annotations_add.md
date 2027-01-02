---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75c42ee0d061ad3443dd60275356754225317ee8e7b349fe7f42a8d4c8e72d0b
title: 添加注释
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fb5d9bbfac9ab655307c72826906a7c00e05ef976495e9ceb948306295df4cc
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 添加注释

您可以将注释添加到可视化项中，以对特定标记、特定点（如地图上的位置）或区域（如一组分散的标记）提供旁注。

**注意**：在 Web 制作过程中，您可以通过右键单击视图（在工作表或仪表板中），然后选择点或标记注释，从而创建和删除注释。再次右键单击注释可编辑或移除注释。当前不支持在 Web 上设置注释格式和移动注释。

若要在可视化项上添加其他文本元素并设置其格式，请参见[设置视图的各个部分的格式](https://help.tableau.com/current/public/desktop/zh-cn/formatting_specific_titlecaption.htm)。

## 添加注释

要将注释添加到可视化项中，请执行以下操作：

1. 在工作表中，右键单击（在 Mac 上按住 Control 单击）要添加注释的数据点或某个点，选择“注释”，然后选择要添加的注释类型。
    
    Tableau 中有三种注释类型：
    
    - 标记 － 选择此选项可添加与所选标记关联的注释。只有选择数据点（标记）后，此选项才可用。
    - 点 － 选择此选项可为视图中的特定点添加注释。
    - 区域 － 选择此选项可为可视化项中的区域（如一组离群点或目标区域）添加注释。
2. 在打开的“编辑注释”对话框中，键入要在注释中显示的文本。  
      
    使用“插入”菜单可在注释文本中插入动态变量。例如，注释中可显示随基础数据更改而更新的数据值。可用的动态变量取决于您是对标记、点还是区域添加注释。
3. 完成后，单击“确定”。
    
    可视化项会使用您的注释进行更新。
    
    ![注释标记的过程。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/annotate1.gif)

## 编辑注释

要编辑注释，请执行以下操作：

1. 在可视化项中右键单击（在 Mac 上按住 Control 单击）注释，并选择“编辑”。
2. 在打开的“编辑注释”对话框中，编辑注释文本，然后单击**“确定”**。
    
    ![编辑标记注释的过程。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/annotate2.gif)

## 重新排列注释

添加注释后，可对其进行移动、调整大小、调整线条和移动文本。每种注释都可按不同方式重新排列和修改。本节介绍如何对注释进行重新排列、调整大小和修改。

标记注释

如果选择标记注释，则会选择主体和指示线，并显示几个调整大小控柄。使用这些控柄可以调整主体和指示线的大小。

![调整选定框上的标记大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark1.png)

#### 调整主体位置

- 单击所选注释的主体，将其拖到新的位置。
    
    ![调整选定框上的标记大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark2.png)

#### 调整主体大小

- 单击并左右拖动主体大小调整手柄。文本和高度会自动调整以适应主体的宽度。
    
    ![选定框上的框调整大小手柄图标，可选择向左或向右调整框大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark4.png)

#### 调整指示线大小

- 单击并拖动指示线大小调整控柄 ![文本手柄图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark5.png)
    
    ![正在调整的选定框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark6.png)

点注释

点注释用来标记视图中的特定点，例如参考线或轴上的值。点注释以文本和一条线的形式显示。选择点注释后，会显示几个调整大小控柄。使用这些控柄可以调整主体和指示线的位置和大小。

![带有点注释框的可视化项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_point1.png)

#### 调整主体位置：

- 单击所选注释的主体，将其拖到新的位置。当移动主体时，指示线将自动调整大小，以便它继续指向选择的特定点。
    
    ![重新定位框体的图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_point2.png)

#### 调整主体大小：

- 单击并左右拖动两侧大小调整手柄 ![框调整大小手柄图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark3.png)。文本和高度会自动调整以适应主体的宽度。
    
    ![主体大小正在调整的文本框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_point3.png)

#### 移动指示线端点：

- 单击并拖动指示线的端点 ![框调整大小手柄图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark3.png) 以使其指向新位置。
    
    ![使用线端点调整大小的文本框。 ](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_point4.png)

区域注释

区域注释是一种对视图中的区域进行突出显示或添加旁注的方法。区域注释不与任何特定标记关联。事实上，这些注释通常用来为多个标记提供旁注。选择区域注释后，会显示几个调整大小控柄和两个文本控柄。使用这些控柄可以调整框和文本的位置和大小。

![带有红色框的散点图，突出显示了一组数据点。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_area1.png)

#### 调整框的位置

- 单击所选注释的框，将其拖到新的位置。

![突出显示一组数据点的区域注释图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_area2.png)

#### 调整框的大小

- 单击并拖动其中一个框大小调整控柄 ![框调整大小手柄图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark3.png)

![带有红色框的散点图，突出显示了一组数据点，框的右下角正在调整大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_area3.png)

#### 调整文本的位置

- 单击中心文本控柄 ![文本手柄图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark5.png) 并将它拖到新位置。

![带有红色框的散点图，突出显示了一组数据点，框上的点显示可以拖动以调整大小的位置。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_area4.png)

#### 调整文本宽度

- 单击并左右拖动右侧文本控柄 ![文本手柄图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_mark5.png)。文本高度会自动调整以适应宽度。

![带有红色框的散点图，突出显示了一组数据点，以及向右拖动以调整大小的标题框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/resize_area5.png)

## 设置注释格式

您可以修改注释的文本、正文和行。例如，您可以指定主体应当是框、单边还是根本不显示。另外，您还可以指定标记和点注释的指示线末端为箭头、点，或只是直线。

**设置注释格式：**

1. 选择一个或多个注释，右键单击（在 Mac 上按住 Control 单击）所选注释之一，然后选择“格式”。
    
    此时会在工作区左侧的**“数据”**窗格上打开“设置格式”窗格。
2. 在“格式”窗格中，使用下拉菜单指定字体属性、文本对齐方式、线条样式和阴影。
    
    ![编辑标记注释的过程。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/annotate3.gif)

## 移除注释

要从可视化项中移除注释，请执行以下操作：

1. 在可视化项中选择一个或多个注释。
2. 右键单击（在 Mac 上按住 Control 单击）所选注释之一，并选择“移除”。

## 另请参见

[显示、隐藏标记标签以及设置标记标签的格式](https://help.tableau.com/current/public/desktop/zh-cn/annotations_marklabels_showhideworksheet.htm)