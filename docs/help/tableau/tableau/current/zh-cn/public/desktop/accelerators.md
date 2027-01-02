---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f475228a3f1c67de1b1eb850f2251bfe1efa786f2d44c52b5146cde1153c4ac
title: 使用加速器快速可视化数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aff9380a41460b0b197f3c0fc4adda8999235309fe0527198dfddaaa98f03225
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 使用加速器快速可视化数据

Tableau 加速器是预先构建的仪表板，旨在帮助您快速启动数据分析。加速器专为特定行业和企业应用量身定制，由样本数据构建而成，您可以用样本数据替换自己的数据，从而以最少的设置发现洞察。

![加速器示例](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_example.png)

Salesforce Sales Cloud Pipeline 加速器

## 在哪里可以找到加速器

您可以在 [Tableau Exchange](https://exchange.tableau.com) 和 Tableau Desktop 中访问整套加速器。此外，当您在 Tableau Cloud 中创建工作簿时，可以使用所选加速器。

### 在 Tableau Exchange 网站上

1. 请访问 Tableau Exchange 网站上的[“加速器”页面](https://exchange.tableau.com/accelerators)。您可以根据加速器适用的行业和它们所连接的数据类型进行筛选以查找加速器。
2. 登录到 Tableau Exchange 网站。如果没有帐户，请创建一个。
3. 当您找到想要使用的加速器时，选择“下载”以获取 TWBX 文件。
    
    由于加速器只是打包的工作簿，因此您可以在 Tableau Desktop 中打开下载的文件，或者将其上传到您在 Tableau Cloud 或 Tableau Server 上的站点。有关上载工作簿的信息，请参见[将工作簿上载到 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/upload.htm)。

### 在 Tableau Desktop 中

1. 在 Tableau Desktop 的开始页面上，选择“更多加速器”。
    
    ![开始页面上的加速器](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_desktop_more.png)
2. 此列表中的加速器与 Tableau Exchange 网站上显示的加速器相同，更方便的是，您可以在不离开 Tableau Desktop 的情况下打开加速器。
3. 当您找到想要使用的加速器时，选择“打开”以开始使用该加速器。

### 在 Tableau Cloud 中

当您在 Tableau Cloud 中创建工作簿时，可用的加速器数量有限。这些加速器连接到基于云的数据，比如 Salesforce、ServiceNow ITSM、LinkedIn Sales Navigator、Marketo 和 Oracle Eloqua。

1. 如果您是 Tableau Cloud 中的 Creator，请转到主页或“浏览”页面，然后选择“新建”按钮并选择“工作簿”。
    
    ![创建按钮选项](/tableau/current/zh-cn/public/desktop/zh-cn/Img/jumpstarts_new_workbook.png)
    
    **注意**：站点管理员还可以从主页中名为“加速器”的部分下访问加速器。
2. 在“连接到数据”窗口的顶部，选择“加速器”浏览 Tableau Cloud 上可连接到的加速器。

您还可以将其他加速器从 Tableau Exchange 上载到 Tableau Cloud，并像在 Tableau Desktop 中一样使用它们。但是，您将需要按照 Tableau Desktop 说明将数据放入加速器，而不是按照 Tableau Cloud 说明操作。

## 使用 Tableau Exchange 中的加速器

按照此部分中的说明使用从 Tableau Exchange 网站下载或从 Tableau Desktop 中打开的加速器。有关在 Tableau Cloud 中创建工作簿时使用加速器的说明，请参见[在 Tableau Cloud 中直接使用加速器](#Create)。

### 在 Tableau Desktop 中将您的数据添加到加速器

#### 使用数据映射器

Tableau Desktop 在 2023.1 中为有限数量的加速器引入了数据映射。

从 2023.2 开始，数据映射器现在：

- 如果您关闭它，则保存您的选择，以便您可以从上次中断的地方继续
- 允许您在不同的已连接数据源之间切换
- 支持更多加速器

数据映射器可帮助您连接到数据并将数据中的字段映射到加速器所需的字段。如果您下载的加速器支持数据映射器，则会出现提示以帮助您开始使用。若要查找支持数据映射器的加速器，请在 [Tableau Exchange 网站](https://exchange.tableau.com/accelerators)上选择“启用数据映射”筛选器。

对于不支持数据映射器的加速器，请按照下一节中的说明[手动添加您的数据](#manual)。

当您打开支持它的加速器时，数据映射器将会打开。

1. 选择“开始”。
    
    如果关闭数据映射器，您可以随时通过从“数据”菜单中选择“打开数据映射器”来重新打开它。
2. 如果您已经连接到数据，请选择要用于映射的数据源。否则，选择“连接到数据”，然后选择要用于加速器的文件或基于云的数据。
3. 对于具有多个表的未发布数据源，您必须将数据添加到画布，以便 Tableau 可以访问字段。如果您看到设置数据的提示，请将一个或多个表或工作表拖到数据源画布上。您添加的数据将可映射到加速器。
    
    ![数据源画布](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_data_source.gif)
    
    有关构建数据源的详细信息，请参见[使用关系进行多表数据分析](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_multitable_normalized.htm)。
4. 添加数据后，您的字段将显示在数据映射器的“至”列中。对于每个加速器字段（“自”），请选择一个与您的数据（“至”）具有相同数据类型的字段。将鼠标悬停字段上以查看有关它们的详细信息。
    
    - 如果您注意到数据中的某个字段被标记为错误类型，请更改[数据类型](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_typesandroles_datatypes.htm)以便可以对其进行映射。
    
    - 如果要切换放入加速器的数据源，请在“至”之后选择数据源名称，然后选择已连接的不同数据源，或选择“新数据源”。切换数据源会清除您对单独字段所做的所有选择。
    
    ![数据映射器选择屏幕](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_mapper.png)
5. 数据映射器左下方的指示器显示您已经分配的字段数。完成分配后，选择“替换数据”。
    
    您未映射的任何字段都会导致使用这些字段的仪表板中断。这是因为当您替换数据时，所有示例数据都将从加速器中移除。
6. 您的数据将替换加速器中的示例数据。在关闭数据映射器之前，检查仪表板以确保数据已按预期映射。如果您发现数据有问题，请选择“进行更改”返回分配页面。进行调整，然后再次替换数据。

从 Tableau Desktop 2023.2 开始，如果您想在关闭数据映射器后进行调整，请选择“数据”\>“打开数据映射器”以优化您的选择。在 Tableau Desktop 2023.1 中，您所做的选择不会持续存在，并且，如果您重新打开数据映射器，您将需要重复添加数据源和为每个字段进行分配的过程。

#### 手动添加您的数据

有两种方法可将数据添加到加速器中：用新数据源替换数据源（方法 1）或添加与现有数据源的新连接（方法 2）。

| 方法 1：替换数据源 | 方法 2：添加新连接 |
| --- | --- |
| 使用具有多个表的数据源。 | 数据源必须只有一个物理表。 |
| 允许您更改字段名以匹配加速器。 | 数据源中的字段名必须与加速器中的字段相匹配。 |
| 不保留加速器中的文件夹结构。 | 保留文件夹结构，这使加速器使用的字段保持有序。 |

#### 方法 1：替换数据源

如果要添加具有多个表的数据源，请使用此方法。

1. 在 Tableau Desktop 中打开加速器后，选择“数据”\>“新建数据源”。
    
    ![“数据”菜单](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_new_datasource.png)
2. 连接到要使用的数据。有关详细信息，请参见[连接到数据](https://help.tableau.com/current/pro/desktop/zh-cn/basicconnectoverview.htm)。如果您使用 Salesforce 加速器，请确保您的帐户具有对 Salesforce 实例的 API 访问权限。
3. 在“数据源”选项卡上，将表拖到画布上以构建新的数据源。有关详细信息，请参见[使用关系进行多表数据分析](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_multitable_normalized.htm)。
4. 打开仪表板，然后选择列出的任何工作表的“转到工作表”图标。
    
    ![“转到工作表”按钮](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_go_to_sheet.png)
    
    此步骤是必需的，因为您只能替换工作表中的数据，而不能替换仪表板或故事选项卡中的数据。有关工作簿中工作表类型的详细信息，请参见 [工作簿和工作表](https://help.tableau.com/current/pro/desktop/zh-cn/environ_workbooksandsheets.htm)。
5. 选择“数据”\>“替换数据源”。有关详细信息，请参见[替换数据源](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_replace.htm)。
    
    ![“数据”菜单](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_replace_datasource.png)
6. 在“替换”下，选择您添加的数据源，然后选择“确定”。
7. 在“数据”窗格中，右键单击原始数据源，然后选择“关闭”。有关详细信息，请参见[关闭数据源](https://help.tableau.com/current/pro/desktop/zh-cn/close_connection.htm)。
    
    ![“数据源”菜单](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_datasource_close.png)

#### 修复损坏的引用

如果新数据源与原始数据源的字段名不同，加速器的某些部分将为空白。替换损坏的引用，以便它们使用新数据源中的正确字段。

1. 打开仪表板，然后选择列出的其中一个工作表的“转到工作表”图标。
    
    ![“转到工作表”按钮](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_go_to_sheet.png)
2. 在“数据”窗格中，确定加速器的必填字段。[Tableau Exchange](https://exchange.tableau.com) 上的加速器页面应会在描述部分列出这些字段。
3. 替换任何标有红色感叹号的字段的字段引用。
    - 为此，请右键单击字段名称，并选择“替换引用...”。然后从列表中选择正确的字段名称。
    - 有关详细信息，请参见[替换字段引用](https://help.tableau.com/current/pro/desktop/zh-cn/howto_connect.htm#replace-field-references)。
    
    ![损坏的引用指示符](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_broken_references.png)

#### 方法 2：编辑数据源

如果您的数据源只有一个物理表，可以直接替换加速器中的物理表，请使用此方法。

1. 在 Tableau Desktop 中打开加速器后，选择“数据源”选项卡。
    
    ![“数据源”选项卡](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_datasource_tab.png)
2. 在“连接”旁边，选择“添加”。连接到要使用的数据。有关详细信息，请参见[连接到数据](https://help.tableau.com/current/pro/desktop/zh-cn/basicconnectoverview.htm)。
    
    ![添加连接](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_add_datasource.png)
3. 在数据源画布上，双击逻辑表打开物理表。有关逻辑表和物理表的信息，请参见[数据模型的层](https://help.tableau.com/current/online/zh-cn/datasource_datamodel.htm#layers-of-the-data-model)。
    
    ![数据源逻辑表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_table.png)
4. 将表从您添加的数据源中拖放到现有的物理表上，以替换示例数据。数据源必须只有一个物理表。
    
    ![拖动新表以替换物理表](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_table_replace.png)
5. 在“连接”下，右键单击示例数据的连接，然后选择“移除”。
    
    ![移除连接](/tableau/current/zh-cn/public/desktop/zh-cn/Img/accelerator_connection_remove.png)

## 在 Tableau Cloud 中直接使用加速器

当您在 Tableau Cloud 中创建工作簿时，可以使用的加速器数量有限。这些加速器会提示您直接连接到基于云的数据源，而不是要求您手动添加数据。

1. 在 Tableau Cloud 上，创建一个新工作簿。
2. 在“连接到数据”窗口的顶部，选择“加速器”。
3. 从预先构建的设计的列表中，查找与您需要的数据源和业务指标相符的选项，并选择“使用仪表板”。
4. 若要使用示例数据快速查看工作簿的效果，请选择“继续而不登录”。或者选择“继续”用您的数据创建工作簿。
5. 为工作簿指定名称和包含项目。
6. 如果选择用您的数据创建工作簿，请连接到您的数据源。在 Tableau 为您的数据准备数据提取时，会显示示例数据，以便您能够探索布局。

**注意：**如果您从 Tableau Exchange 下载加速器并打算将其上载到 Tableau Cloud，您将需要按照[使用 Tableau Exchange 中的加速器](#exchange)下的说明替换数据。

## 更改权限以与同事共享加速器

为了避免暴露机密数据，默认情况下只有作者和管理员才能看到加速器的工作簿。为了与同事共享加速器，请执行以下步骤：

1. 在 Tableau Cloud 中，[导航到加速器的工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)。
2. 在工作簿上，选择“操作”\>“权限”。
3. 为希望其查看仪表板的任何用户或组授予“查看”权限。有关详细信息，请参见 Tableau Cloud 帮助中的[编辑权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

## 将示例数据替换为您的数据

如果选择在仪表板中使用示例数据，您可以随时将其替换为自己的数据。

1. 在 Tableau Cloud 中，[导航到加速器的工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)。
2. 在“数据源”选项卡上，选择数据源。从“操作”菜单中，选择“编辑连接”。
3. 为身份验证选择“连接中的嵌入式凭据”，并选择现有用户帐户或添加新帐户。然后选择“保存”。
4. 在“刷新计划”选项卡上，选择计划。从“操作”菜单中，选择“立即运行”。

## 通过替换字段名称修复显示为灰色的视图

如果组织为基于云的系统自定义了数据结构，当您的数据在加速器中加载之后，您可能需要在其中匹配这些更改。举例来说，如果组织已将 Salesforce 的“Account”字段重命名为“Customer”，您将需要在加速器中进行对应的更改，以避免出现像下面这样显示为灰色的视图：

![灰色的销售绩效仪表板。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/jumpstarts_grayed_out.png)

替换字段引用以修复损坏的字段。

1. 在仪表板上，选择“编辑”。
2. [直接导航到显示为灰色的工作表](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar)。
3. 在左侧的“数据”窗格中，查找字段名称旁边的红色感叹号 (!)，其指明组织使用不同的名称。
4. 右键单击其中的每个字段，并选择“替换引用...”。然后从列表中选择正确的字段名称。
    
    ![从度量中展开的上下文菜单，其中突出显示了替换参照的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/jumpstarts_replace_references.png)

## 通过更改默认日期范围修复空仪表板

如果仪表板看起来完全为空，可能的原因是默认日期范围与源数据中的日期不对应。

1. [下载工作簿](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#export.htm)，然后在 Tableau Desktop 中打开。
2. 选择“数据源”选项卡。
3. 在左上角选择数据源名称旁边的箭头，并选择“编辑连接”。然后登录。
    
    ![连接的上下文菜单，其中包含编辑所选连接的选项。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/jumpstarts_empty_connection.png)
4. 指定与数据中的日期对应的日期范围，然后选择“连接”。
5. 选择“服务器”\>“发布数据源”，在 Tableau Cloud 上更新数据的数据提取。