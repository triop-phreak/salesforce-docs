---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8b78ca3c5b97cd442474cba8477810f55c7653aa034a97a07a84af670f1b977
title: 创建分层结构
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 244da0828f74228e2626c4f7427e7495f4e8235ee45ecd5c162b72c81f394e34
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 创建分层结构

当您连接到数据源时，Tableau 会自动将数据字段分隔为分层结构，以便您能够轻松地细分可视化项。您也可以创建自己的自定义分层结构。例如，如果您有一组名为“Region”、“State”和“County”的字段，则可以依据这些字段创建一个分层结构，以便能够快速在可视化项内各层之间向下钻取。

## 创建分层结构

要创建分层结构，请执行以下操作：

1. 在**“数据”**窗格中，直接将字段拖放到另一个字段的顶部。  
    
    **注意：** 当您需要依据文件夹内的字段创建分层结构时，请右键单击（在 Mac 上按住 Control 单击）该字段，然后选择**“创建分层结构”**。
2. 出现提示时，请为该分层结构输入名称，并单击“确定”。
3. 根据需要将其他字段拖到该分层结构中。还可以在分层结构中对字段重新排序，方法是将它们拖到新位置。
    
    ![在数据窗格中创建分层结构。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/hierarchies1.gif)
    
    ## 在分层结构中上钻或下钻
    
    将分层结构中的字段添加至可视化项时，可以在分层结构中快速上钻或下钻以添加或减少更多详细级别。
    
    要在 Tableau Desktop 或 Web 制作的分层结构中上钻或下钻，请执行以下操作：
    
    - 在可视化项中，单击分层结构字段上的 **+** 或 **\-** 图标。
        
        ![在列功能区中创建分层结构。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/hierarchy1.gif)
        
        在 Web 上编辑或查看可视化项时，你可以选择单击字段标签旁边的 **+** 或 **\-** 图标。
        
        ![在可视化项中创建分层结构。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/hierarchy2.gif)
    
    ## 移除分层结构
    
    要移除分层结构，请执行以下操作：
    
    - 在**“数据”**窗格中，右键单击（在 Mac 上按住 Control 键单击）分层结构，并选择“移除分层结构”。
        
        分层结构中的字段将从分层结构中删除，分层结构将从“数据”窗格中消失。