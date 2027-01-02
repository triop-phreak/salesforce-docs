---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d80862eb64dcfd29f8cf12e2f80f651cfd01026d7f1bae5cf97b751b94ca7d15
title: 将 Tableau Prep 连接到数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/prep/prep_startflow.md
canonical_url: https://help.tableau.com/current/prep/zh-cn/prep_startflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5021dad471fd4a9f7c6fe75388b52d914c44d052738662a3bb3cd9b37cd7860f
description: Start a new flow or open an existing flow in Tableau Prep.
---
[跳转到主要内容](#main-content)

# 启动或打开数据流程

若要使用 Tableau Prep Builder 开始准备您的数据，您可以：

- [启动新流程](#NewFlow)
- [打开现有流程](#Open)

**注意**：从版本 2020.4.1 开始，您还可以在 Tableau Server 和 Tableau Cloud 中创建和编辑流程。除非特别指出，本主题中的信息适用于所有平台。有关在 Web 上制作流程的详细信息，请参见 [Tableau Server](https://help.tableau.com/current/server/zh-cn/prep_web_auth.htm) 和 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/prep_web_auth.htm) 帮助中的 **Web 上的 Tableau Prep**。

您可以打开多个 Tableau Prep Builder 工作区以同时处理多个流程。在 Tableau Prep Builder 版本 2019.3.1 及更低版本中，如果选择“文件”\>“打开”，Tableau Prep Builder 会将当前打开的流程替换为您选择的新流程。

## 启动新流程

通过连接到数据启动新流程，就像在 Tableau Desktop 中一样。

**注意**：如果在连接器不受支持的版本中打开流程，流程可能会打开，但是，除非移除了数据连接，否则流程可能会出现错误或无法运行。  
某些连接器可能会要求您下载并安装驱动程序，然后才能连接到数据。请参见 Tableau 网站上的[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面获取驱动程序下载链接以及安装说明。

1. 打开 Tableau Prep Builder 并单击“添加连接”![用于添加数据连接的按钮。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_addconnection.png) 按钮。
    
    在 Web 制作中，从“主页”中单击“创建”\>“流程”，或从“浏览”页面中单击“新建”\>“流程”。然后单击“连接到数据”。
    
    从版本 2021.4 开始，如果您有启用了 Catalog 的 Data Management，则还可以从 Web 上的“外部资产”页面单击“新建”\>“流程”，以创建具有支持 Catalog 的连接的流程。有关详细信息，请参见 [Tableau Server](https://help.tableau.com/current/server/zh-cn/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm) 帮助中的**“Tableau Catalog”**。
2. 从连接器列表中，选择文件类型或托管您的数据的服务器。如果出现提示，请输入所需的信息以登录并访问数据。
    
    **注意**：在 Web 制作中，文件连接器列表可能不同。
    
    ![Tableau Prep Connect 窗格，显示了从文件到服务器的可用数据源列表。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_connect_2020.2.2.png)
3. 从“连接”窗格中，执行以下操作之一：
    
    - 如果连接到文件，请双击表或将表拖到“流程”窗格以开始流程。对于单个表，Tableau Prep 会在您将数据添加到流程时自动为您在“流程”窗格中创建输入步骤。
        
        **注意：**在 Web 制作中，对于文件连接，您一次只能下载一个文件。当前不支持直接到文件网络共享。
    - 如果连接到数据库，请选择数据库或架构，然后双击表或将表拖到“流程”窗格以开始流程。
        
        ![流程中的“数据库”下拉列表，显示要选择的数据库列表。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_connect3.png)
        
        **注意**：在 Tableau Prep Builder 中，可以使用通配符搜索将输入步骤中的单个数据源中的多个文件或数据库表合并。在 Web 制作中，您无法创建或编辑输入并集，但在从 Tableau Prep Builder 发布的流程中则支持它们。有关详细信息，请参见[在输入步骤中合并文件和数据库表](https://help.tableau.com/current/prep/zh-cn/prep_add_input_data.htm#Union)。

## 打开现有流程

在 Tableau Prep Builder 中，您可以直接在开始页面上查看和访问最近的流程，因此可以轻松地找到正在进行的工作。在 Web 上处理流程时，所有流程都方便地列在“浏览”页面的“所有流程”菜单下。打开一个流程

### 在 Tableau Prep Builder 中打开流程

在“开始”页面中执行以下操作之一：

- 在“最近的流程”下，选择一个流程。
- 单击“打开流程”，导航到流程文件并将其打开。

连接到数据之后，在输入步骤中使用不同的选项来确定要在流程中处理的数据。然后您可以添加清理步骤或其他步骤类型来检查、清理和调整数据。

当您的流程包含多个数据源连接器时，Tableau Prep 可帮助您轻松查看哪些连接器和表与输入步骤关联。单击“输入”步骤时，关联的连接器和数据表会在“连接”窗格中突出显示。此选项是 Tableau Prep Builder 版本 2020.1.1 中新增的，在 Web 上编辑流程时也受支持。

![Tableau Prep 流程，左侧是数据库连接，右侧是数据转换步骤。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_highlight_connection.png)

### 在 Web 版 Tableau Prep 中打开流程

1. 若要打开和编辑现有流程，请在“浏览”页面上从顶部下拉菜单中选择“所有流程”，然后从列表中选择流程。
    
    ![带有查看所有流程选项的下拉菜单。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_pwa_open_flow.png)
2. 在“流程概述”页面上，单击“编辑”以编辑流程。
    
    ![Web 上的流程“概览”页面，显示“编辑流程”按钮。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_pwa_edit_flow.png)

您的流程将在新选项卡中打开。一旦您开始进行更改，Tableau 就会每隔几秒钟自动保存一次更改，并将修改后的流程保存为草稿。草稿仅对您和管理员可见。

完成后，可以关闭流程并稍后继续进行更改，或者发布流程以应用更改，从而创建流程的新版本。

与其他工具一样，流程发布使用先入方法。如果其他用户在您之前修改并重新发布流程，则首先提交其更改。但是，您可以使用“修订历史记录”页面跟踪并还原到以前的版本。有关详细信息，请参见 Tableau Desktop 帮助中的[处理内容修订](https://help.tableau.com/current/pro/desktop/zh-cn/qs_revision_history.htm)。