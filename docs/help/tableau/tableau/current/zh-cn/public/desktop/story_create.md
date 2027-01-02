---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75dd5e3999ee1c1702d8ec5bcdc3d436b23bd27e7d4220b4bb4b798f382ea4bd
title: 创建故事
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/story_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/story_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9933ef0de27e2fd8ac85c4cd3695ec055f4f4cc01f49495b267dee149b855c2
description: Create a story and add story points in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 创建故事

使用故事可揭示各种事实之间的关系以及演示决策与结果的关系，从而使您的案例更具吸引力。您可以随后将故事发布到 Web, 或将其呈现给受众群体。

每个故事点可基于其他视图或仪表板，或者整个故事可基于在不同阶段显示、具有不同筛选器和注释的同一可视化项。

## 创建故事点

1. 单击“新建故事”选项卡。
    
    ![“新建故事”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_new_story.png)
    
    Tableau 将打开一个新故事作为切入点：
    
    ![“新建故事”屏幕。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_new_screen.png)
2. 在屏幕的左上角，选择故事的大小。从预定义的大小中选择一个，或以像素为单位设置自定义大小：
    
    ![设置固定的故事大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_size.png)
    
    **注意：** 选择故事在查看时的大小，而不是在制作时的大小。
3. 默认情况下，故事将从其工作表名称中获取其标题。若要编辑它，请右键单击工作表标签，然后选择“重命名工作表”。
    
    如果您正在使用 Tableau Desktop，则还可以通过双击标题来重命名故事。
4. 若要开始构建您的故事，请双击左侧的工作表将其添加到您的故事点。
    
    在 Tableau Desktop 中，您也可以将工作表拖到故事点中。
    
    ![正在将区域时间线拖动到文章画布上。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_first_point.png)
    
    当您将工作表添加到故事点时，该工作表仍然保持与原始工作表连接。如果您修改原来的工作表，您所做的更改将会自动反映在使用此工作表的故事点上。
    
    如果您要使用 Tableau Cloud 在 Web 上进行制作，并且为原始工作表启用了“暂停自动更新”，则故事工作表将变为空白，直至恢复自动更新为止。
5. 单击“添加标题”以概述故事点。
    
    在 Tableau Desktop 中，可以将文本对象拖到故事工作表并键入注释，从而突出显示 Viewer（查看者）的关键收获。
6. 若要进一步强调此故事点的主要理念，您可以更改筛选器或对视图中的字段进行排序。然后，通过在导航框上方的故事工具栏上单击“更新”来保存所做的更改。
    
    ![“更新故事”图标](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_update_or_revert.png)
7. 通过执行以下操作之一添加另一个故事点：
    - 单击“空白”，为下一个故事点使用新工作表。
        
        ![创建新故事点的过程。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_new_blank_point.png)
    - 开始自定义故事点，然后在导航器框上方的工具栏上单击**“另存为新的”**。
        
        ![“另存为新故事”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_update_saveasnew.png)
    - 单击“复制”以使用当前故事点作为新故事点的基础。

## 浏览布局选项

可使用“布局”选项卡上的选项细化故事的外观。

1. 单击“布局”选项卡。
2. 选择最适合于您的故事的导航器样式，并显示或隐藏上一个和下一个箭头。
    
    ![Tableau 故事布局选项卡。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_layout_navigation.png)

## 设置故事的格式

### 调整说明大小（仅限 Tableau Desktop）

有时一个或多个选项中的文本太长，无法放在导航器的高度范围内。在这种情况下，您可以纵向和横向调整说明大小。

1. 在导航器中，选择一个说明。
2. 拖动左边框或右边框以横向调整说明大小，拖动下边框以纵向调整大小，或者选择一个角并沿对角线方向拖动以同时调整说明的横向和纵向大小。
    
    导航器中的所有说明将更新为新大小。

![调整故事点标题的大小。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_format4.png)

在调整说明大小时，您只能选择说明的左边框、右边框或下边框。

### 使仪表板适合于故事

您可以使仪表板恰好适合于故事的大小。例如，如果故事恰好为 800 x 600 像素，则您可以缩小或扩大仪表板以适合放在该空间内。

单击**“大小”**下拉菜单，并选择想要使仪表板适合于放在其中的故事。

![使仪表板适合于故事。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_format9.png)

### 设置故事的阴影、标题和文本对象的格式（仅限 Tableau Desktop）

要打开**“设置故事格式”**窗格，请选择“格式”\>“故事”。

![“设置故事格式”窗格。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_quick5.png)

### 清除所有格式（仅限 Tableau Desktop）

- 若要将故事重置为其默认格式设置，请单击**“设置故事格式”**窗格底部的“清除”按钮。
- 若要清除单一格式设置，请在“**设置故事格式**”窗格中右键单击 (Windows) 或按住 Control 单击 (macOS) 要撤消的格式设置。然后选择“清除”。
    
    举例来说，如果要清除故事标题的对齐，请在**“标题”**部分右键单击（在 Mac 上按住 control 单击）**“对齐”**，然后选择“清除”。
    
    ![清除故事的所有格式。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_format5.png)

## 删除故事点

在故事点说明上方的工具栏中单击“X”：

![删除故事点的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_delete_storypoint.png)

## 呈现您的故事

1. 在 Tableau Desktop 中，单击工具栏上的“演示模式”按钮 ![“呈现”图标。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/story_present_icon.png)。或者，[将故事发布](https://help.tableau.com/current/pro/desktop/zh-cn/publish_workbooks_share.htm)到 Tableau Cloud 或 Tableau Server，并单击浏览器右上角的“全屏”按钮。
2. 若要逐步浏览您的故事，请单击故事点右侧的箭头。或者，在 Tableau Desktop 中，使用键盘上的箭头键。
3. 若要退出演示或全屏模式，请按 **Esc**。