---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fc368da7247afb8de3ca700e331c0872683f69c72094a7a33124dc13563d11f
title: 设置仪表板对象的格式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41afba801603c63f89b3f9e6110c2f42df6887ccef9c8b64489880396a966c0a
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 设置仪表板对象的格式

您可以设置仪表板对象的格式，为仪表板创建现代、优美的外观。使用填充在仪表板对象内部和周围添加空白。使用边框和背景阴影来帮助区分和分组相关项目，使仪表板更易于导航。从 Tableau 2026.1 开始，您可以使用圆角半径设置将圆角应用于工作表、文本框和图像等单个项目。

![应用了圆角的仪表板对象。A：左上角和右上角半径设置为 12，左下角和右下角半径设置为 0。B：所有角相等并设置为 12。C：所有角都相等并设置为 300。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_roundedcorners.png)  
应用了圆角的仪表板对象。  
**A**：左上角和右上角半径设置为 12，左下角和右下角半径设置为 0。**B**：所有角相等并设置为 12。**C**：所有角相等并设置为 300。

![仪表板容器周围的边距、边框和背景颜色。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dashboard_spacing_concepts.png)  
带有边框和边距样式的仪表板对象。  
**A**：外边距、**B**：蓝色边框，以及 **C**：应用了浅蓝色背景（阴影）的内边距  

## 将仪表板项的边角设为圆角

1. 在 Tableau 中打开一个仪表板。如果使用 Tableau Desktop，请确保您使用的是 Tableau 版本 2026.1 或更高版本。
2. 选择要设置格式的仪表板对象。
3. 在“布局”窗格中，找到“角半径”设置。

展开下拉菜单并输入角半径的值，或使用箭头增大或减小值。

- 若要使所有角都具有相同的圆角，请选择“所有角相等”。
- 若要为每个角指定不同的值，请取消选中“所有角相等”，并为左上角、右上角、左下角和右下角输入单独的值。  
      
    ![“角半径”下拉菜单，其中包含编辑左上角、右上角、左下角、右下角或保持所有角相等的值的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_cornerradiusmenu.png)
    
    Tableau 会裁剪对象的内容，使其保持在圆角内，从而确保外观整洁。

### 圆角的设计技巧

- **保持简单：**对于大多数仪表板，所有对象采用一致的中等圆角半径效果最佳。
- **检查容器：**垂直或水平容器内的项目不会被容器的圆角裁剪。将圆角直接应用于容器内的各个项。
- **为裁剪的内容添加内边距：**如果圆角导致过多内容被裁剪，您可以添加内边距以恢复一些空间。
- **确定仪表板级别样式的优先级：**使用“仪表板格式设置”菜单，而不是对象级别样式。这可确保整个布局具有更整洁、更统一的外观。
- **验证导出：**将仪表板导出为 PDF 或图像时，请检查以确保圆角与您在浏览器中或桌面上看到的一致。

## 向仪表板项添加边距

“外边距”可在仪表板对象之间创建空间，以帮助直观地分隔可视化项并减少仪表板混乱。

“内边距”在容器的边框和可视化项之间创建空间。这有助于确保标记不会被边框切断或遮挡。

1. 在 Tableau 中打开一个仪表板。
2. 选择要修改的仪表板对象。
3. 在“布局”窗格中，找到“外边距”和“内边距”设置。
4. 输入边距值或使用箭头增大或减小值。

- 若要为所有边指定相同的边距，请展开下拉菜单并选择“所有边相等”。
- 若要为每边指定不同的值，请取消选中“所有边相等”，并为上、下、左、右边输入单独的值。  
    ![带有“所有边都相等”复选框的“外边距”菜单以及用于上、下、左、右边距的数字输入字段。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_paddingsettings.png)

### 有关分隔仪表板项目的设计技巧

- **自定义侧边距以提高精度：**取消选择“所有边都相等”以调整单条边的边距，从而允许您以像素级的精确度对齐对象。
- **消除间隙以实现无缝设计**：将相邻项目的外边距设置为零，以便在布局元素之间形成统一连贯的视觉效果。

![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_innerpadding0.png)  
内边距设置为 0。  

![内边距设置为 50 的仪表板对象。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_innerpadding20_299x390.png)  
内边距设置为 50。

![仪表板对象并排放置，外边距均设置为 0。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_outerpadding0.png)  
两个仪表板对象的所有边的外边距都设置为 0。

![两个仪表板对象的所有边的外边距都设置为 20。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_outerpadding20_-_Copy.png)  
两个仪表板对象的所有边的外边距都设置为 20。

## 向仪表板项目添加边框和背景阴影

边距有助于精确地在仪表板分隔项目，而边框和背景色可帮助直观地突出显示项目。

**注意**：如果无法更改特定仪表板项目的边框和背景色，请在[工作表级别](https://help.tableau.com/v0.0/pro/desktop/zh-cn/formatting_worksheet.htm)更改其格式设置。

1. 在 Tableau 中打开一个仪表板。
2. 选择要修改的仪表板对象。
3. 在“布局”窗格中，找到“边框”和“背景”设置。
    
    - 选择所需的边框样式、粗细和颜色。
    - 选择所需的背景颜色和不透明度。
    
    ![边框和背景的仪表板布局格式设置选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_dashboard_border_background.png)
    
    若要了解有关调整仪表板对象大小以及创建精美的专业仪表板的详细信息，请参见[调整仪表板大小并设置其布局](https://help.tableau.com/v0.0/pro/desktop/zh-cn/dashboards_organize_floatingandtiled.htm)。