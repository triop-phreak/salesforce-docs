---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ba0397403054be35c2a4ebb886757272fe1a4d17439d88023f6b0e34bf76347
title: 在“输入”步骤中添加更多数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/zh-cn/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03565df2f2337b216eec8a4e2501f6629144a54b12aa44b3c9087d8ae8ad6366
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[跳转到主要内容](#main-content)

# 在“输入”步骤中添加更多数据

**注意**：从版本 2020.4.1 开始，您现在可以在 Tableau Server 和 Tableau Cloud 中创建和编辑流程。除非特别指出，本主题中的内容适用于所有平台。有关在 Web 上制作流程的详细信息，请参见 [Tableau Server](https://help.tableau.com/current/server/zh-cn/prep_web_auth.htm) 和 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/prep_web_auth.htm) 帮助中的 **Web 上的 Tableau Prep**。

连接到数据源并开始构建流程后，您可能需要在新数据进入时刷新数据连接。您还可以在输入步骤中联接或合并数据集，以便更有效地处理更大的数据源。

## 刷新输入步骤数据或更改您的连接

如果开始处理流程后输入文件或表中的数据发生变化，您可以刷新“输入”步骤为引入新数据。您还可以在不中断流程的情况下轻松更改和更新单个输入步骤连接。

### 刷新数据源

在 Tableau Prep 会话中，您可以通过多个选项来刷新流程中的数据。虽然可以使用本节中描述的选项刷新大多数数据类型，但也有一些限制。

- **文件输入**：您可以在 Tableau Prep Builder 和 Tableau Server 中刷新这些数据类型。您无法在 Tableau Cloud 中刷新此数据类型。您可以改为在 Tableau Prep Builder 中刷新文件数据，然后将流程重新发布到 Tableau Cloud。
- **Google Drive、One Drive、Dropbox、Box 输入**：若要刷新这些数据源类型，请编辑并替换连接。

#### 在流程窗格中刷新数据源

在流程窗格中，右键单击要刷新的“输入”步骤，并从菜单中选择“刷新”。

![选择了刷新选项的下拉菜单。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_refresh_data.png)

#### 通过顶部菜单刷新数据源

从版本 2026.1 开始，您现在可以看到上次在流程会话中刷新数据源的时间。如果未在流程会话中刷新数据源，则刷新的状态显示为“从不”。首次打开流程时，列表中的所有数据源都将显示“从不”状态。按计划运行流程也不会更新此状态。

![在 Tableau Prep 中，流程中的数据源列表以及上次刷新它们的时间。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_refresh_data_list.png)

在列表中选择单个数据源以对其进行刷新，或者通过单击刷新按钮刷新流程中的所有数据源。将列出无法使用此方法刷新的数据源，但显示为灰色。

若要通过“刷新”菜单刷新数据源，请执行以下操作之一：

- 在流程窗格中的顶部菜单上，单击“刷新”按钮以刷新所有“输入”步骤的数据。只会刷新可以使用此方法刷新的数据源。
    
    ![刷新图标。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_refresh_top_menu.png)
- 若要刷新单个“输入”步骤的数据源，请单击刷新按钮旁边的下拉箭头，并从列表中选择数据源。

### 替换您的数据源

_适用于 Tableau Prep Builder 和 Web 上的文件类型、数据源和数据提取。_

通过编辑单个输入连接或用不同的数据源替换单个流程数据源来刷新您的数据源。

#### 编辑连接

使用此选项刷新您的凭据或将数据源替换为相同的数据源类型。

**注意：**为了保持性能，Tableau Prep 会对大型数据集取样。如果数据已取样，则在配置窗格中，您可能会看到也可能不会看到新数据。您可以在“输入”步骤中的“数据样本”选项卡中更改数据的取样方式，但可能会影响性能。有关设置数据样本大小的详细信息，请参见[选择数据样本大小](https://help.tableau.com/current/prep/zh-cn/prep_configure_dastaset.htm#sample)。

1. 在“连接”窗格中，右键单击或按住 Ctrl 单击 (MacOS) 数据源，并选择“编辑”。
    
    ![数据窗格中连接的右键菜单，其中突出显示了“编辑”选项。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_edit_connection.png)
2. 通过登录数据库或者重新选择文件或 Tableau 数据提取来重建连接。

#### 替换输入连接

在不中断流程连接的情况下，使用任何新数据源轻松替换流程中的现有数据源。根据您的 Tableau Prep 版本，您可以将新数据源拖放到旧数据源上，或者手动断开并重新连接数据源。

**拖放以替换输入连接**（版本 20224. 及更高版本）

1. 从“连接”窗格中，将新表拖到要替换的输入步骤顶部的流程窗格中，然后将其放在“替换”选项上。
    
    ![在 Tableau Prep 中替换字段。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_input_replace.png)
2. 根据需要重新配置任何设置并修复任何错误。
    
    ![将新表拖放到流程窗格以替换输入连接。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_replace_input_settings.png)

手动断开并重新连接输入数据源（版本 2022.3 及更早版本）

1. 在流程窗格中，右键单击要刷新的“输入”步骤，并从菜单中选择“移除”。
    
    ![Tableau Prep 流程输入步骤上的右键菜单，其中突出显示了“移除”选项。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_refresh1.png)
    
    这会使您的流程暂时处于错误状态。
    
    ![没有输入步骤的流程，显示错误状态。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_refresh2.png)
2. 连接到新数据源或更新的数据源。
3. 将表拖到流程窗格中要向其中添加“输入”步骤的流程中的第二个步骤上。将其放在“添加”选项上，以将其重新连接到流程。
    
    ![将连接拖到 Tableau Prep 画布上并将其放置以手动向流程添加输入步骤。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_refresh_remove.png)

## 在输入步骤中合并文件和数据库表

_输入并集只能在 Tableau Prep Builder 中编辑和创建，但可以计划为在 Web 上运行。_

使用来自单一数据源的多个文件或数据库表时，您可以应用筛选器以搜索文件或使用通配符搜索来查找表，然后合并数据以将所有文件或表数据包括在“输入”步骤中。若要合并文件，文件必须位于同一目录或子目录中。

**注意**：此选项不可用于 Tableau 数据提取。

在下次您打开流程或通过命令行运行流程时，添加到同一文件夹中、与筛选条件匹配的新文件会自动包括在并集中。

打包流程文件 (.tflx) 不会自动获取新文件，因为文件已与流程打包在一起。若要为打包流程包括新文件，请在 Tableau Prep Builder 中打开流程文件 (.tfl) 以获取新文件，然后重新打包流程以包括新文件数据。

若要合并数据库表，表必须位于同一数据库中，并且数据库连接必须支持通配符搜索。以下数据库支持这种类型的并集：

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

如果在创建并集之后添加或移除文件或表，您可以刷新输入步骤，用新数据或更改的数据来更新流程。

如果需要合并来自不同数据源的数据，您可以使用合并步骤执行该操作。有关创建合并步骤的详细信息，请参见[合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm#Union)。

### 合并文件

默认情况下，Tableau Prep Builder 会合并您连接到的 .csv 文件所在同一目录中的所有 .csv 文件，或者合并您连接到的 Excel 文件中的所有工作表。

如果要更改默认并集，您可以指定额外的筛选条件以查找要包括在并集中的文件或工作表。

#### 核心筛选条件

在 Tableau Prep Builder 版本 2022.1.1 及更低版本中，您可以从以下条件中进行选择：

- 搜索范围：选择要用于搜索文件的目录。选中“包括子文件夹”复选框以包括父文件夹的子目录中的文件。
- 文件：选择是否包括或排除与通配符搜索条件匹配的文件。
- 匹配模式(xxx\*)：输入通配符搜索模式以查找文件名中包含这些字符的文件。举例来说，如果输入 order\*，则会返回文件名中包含“order”的所有文件。将此字段留空以包括指定目录中的所有文件。

#### 额外的筛选器

_在 Tableau Prep Builder 版本 2022.2.1 及更高版本中受支持，并且适用于发布到 Tableau Cloud 的流程。_

**注意**：如果您在流程中使用额外的筛选器，流程计划当前只能使用 Tableau Cloud 进行。您可以在 Tableau Prep Builder 中或通过命令行界面手动运行流程。此功能与 Tableau Server 版本 2022.1 及更低版本不兼容。

从 Tableau Prep Builder 版本 2022.2.1 及更高版本开始，搜索要合并的文件时的筛选选项已更改。虽然您仍然指定要搜索的目录和子目录，但您现在可以设置多个筛选器来执行更精细的搜索。

这些筛选选项适用于文本、Microsoft Excel 和统计文件类型。您可以选择多个筛选器。每个筛选器都是按照您选择它们的顺序从上到下单独应用的。筛选器在添加后目前无法移动，但您可以根据需要删除和添加筛选器。

![Tableau Prep 中的其他筛选器。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_wildcard_union_filters.png)

从以下筛选器中进行选择：

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>筛选器</th><th>描述</th></tr><tr><td>文件名</td><td>为文件名模式选择<span class="uicontrol">“匹配”</span>或<span class="uicontrol">“不匹配”</span>。例如“orders*”。</td></tr><tr><td>文件大小</td><td><p>通过选择<span class="uicontrol">“大小范围”</span>或<span class="uicontrol">“按大小排名”</span>来筛选文件。</p><p><span class="uicontrol">大小范围</span>：可从以下选项中选择：</p><ul><li>指定值范围。</li><li>选择<span class="uicontrol">“小于”</span>、<span class="uicontrol">“小于或等于”</span>、<span class="uicontrol">“大于或等于”</span>或<span class="uicontrol">“大于”</span>运算符并将其应用于单个值。</li></ul><p><span class="uicontrol">按大小排名</span>：包括或排除 N 个最大或最小的文件。</p></td></tr><tr><td>创建日期</td><td><p>通过选择<span class="uicontrol">“日期范围”</span>、<span class="uicontrol">“相对日期”</span>或<span class="uicontrol">“按日期排名”</span>来筛选文件。</p><p><span class="uicontrol">日期范围</span>：可从以下选项中选择：</p><ul><li>指定日期和时间范围。</li><li>选择<span class="uicontrol">“早于”</span>、<span class="uicontrol">“早于或等于”</span>、<span class="uicontrol">“迟于或等于”</span>或<span class="uicontrol">“迟于”</span>运算符并将其应用于单个值。</li></ul><p><span class="uicontrol">相对日期</span>：包括或排除精确的年、季度、月、周或日范围。您也可以配置相对于特定日期的锚点。</p><p class="note"><b>注意</b>：“前”日期时间段包括完整的当前时间单位，即使某些日期尚未发生。举例来说，如果选择前一个月，且当前日期为 1 月 7 日，则 Tableau 将显示 1 月 1 日至 1 月 31 日的日期。</p><p><span class="uicontrol">按日期排名</span>：包括或排除 N 个最新或最旧的文件。</p></td></tr><tr><td>修改日期</td><td><p>通过选择<span class="uicontrol">“日期范围”</span>、<span class="uicontrol">“相对日期”</span>或<span class="uicontrol">“按日期排名”</span>来筛选文件。</p><p><span class="uicontrol">日期范围</span>：可从以下选项中选择：</p><ul><li>指定日期和时间范围。</li><li>选择<span class="uicontrol">“早于”</span>、<span class="uicontrol">“早于或等于”</span>、<span class="uicontrol">“迟于或等于”</span>或<span class="uicontrol">“迟于”</span>运算符并将其应用于单个值。</li></ul><p><span class="uicontrol">相对日期</span>：包括或排除精确的年、季度、月、周或日范围。您也可以配置相对于特定日期的锚点。</p><p class="note"><b>注意</b>：“前”日期时间段包括完整的当前时间单位，即使某些日期尚未发生。举例来说，如果选择前一个月，且当前日期为 1 月 7 日，则 Tableau 将显示 1 月 1 日至 1 月 31 日的日期。</p><p><span class="uicontrol">按日期排名</span>：包括或排除 N 个最新或最旧的文件。</p></td></tr></tbody></table>

**注意**：以下说明因您的 Tableau Prep Builder 版本而异。

#### 创建输入并集

_适用于 Tableau Prep Builder 版本 2022.2.1 及更高版本_

1. 单击“添加连接”![用于添加数据连接的按钮。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_addconnection.png) 按钮，并在“连接”下单击“文本文件”（适用于 .csv 文件）、“Microsoft Excel”（适用于 Excel 文件）或“统计文件”（适用于统计文件，然后选择要打开的文件。
2. 在“输入”窗格中，选择“表”选项卡，然后选择“合并多个表”。
    
    ![合并多个表时间选择了来源的输入表。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_inputunion1.png)
3. 选择要搜索的文件夹。您还可以包括给定目录下列出的所有子文件夹以扩展搜索。
4. 单击“添加文件筛选器”并从以下选项中进行选择：
    
    - 文件名：输入要搜索的名称模式。
    - 文件大小：按大小范围或按大小排名搜索。
    - 创建日期：按日期范围、相对日期或按日期排名搜索。
    - 修改日期：按日期范围、相对日期或按日期排名搜索。
5. 再次单击“添加文件筛选器”以添加更多筛选器。
    
    筛选结果显示在“包含的表”部分。
    
    ![包含两个表的输入表。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_inputunion2.png)
6. 单击“应用”以合并文件。

向流程中添加新步骤时，您可以在“配置”窗格的“文件路径”字段中看到添加到数据集的所有文件。此字段是自动添加的。

![向流程中添加新步骤时，您可以在“配置”窗格的“文件路径”字段中看到添加到数据集的所有文件。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_inputunion3.png)

创建输入并集（版本 2022.1.1 及更低版本）

1. 单击“添加连接”![用于添加数据连接的按钮。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_addconnection.png) 按钮，并在“连接”下单击“文本文件”（适用于 .csv 文件）或“Microsoft Excel”（适用于 Excel 文件），然后选择要打开的文件。
2. 在“输入”窗格中，选择“多个文件”选项卡，然后选择“通配符并集”。
    
    ![使用匹配模式的输入并集。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_wildcard.png)
    
    下面的示例显示一个使用匹配模式的输入并集。“流程”窗格中“Orders\_Central”输入步骤上文件图标上的加号表明该步骤包括一个输入并集。并集中的文件列在“已包括文件”下。
    
    ![使用匹配模式的输入并集。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_wildcard_apply.png)
3. 使用搜索、文件和匹配模式选项来查找要合并的文件。
4. 单击“应用”以合并文件。

向流程中添加新步骤时，您可以在“配置”窗格的“文件路径”字段中看到添加到数据集的所有文件。此字段是自动添加的。

![添加到“配置”窗格的“文件路径”字段中的数据集的所有文件。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_wildcard2.png)

### 并集数据库表

_在 Tableau Prep Builder 版本 2018.3.1 及更高版本中受支持_

**注意**：数据库表的输入并集接口已在 Tableau Prep Builder 版本 2022.2.1 中更新。根据您的版本，您的选项可能看起来不同。

1. 单击“添加连接”![用于添加数据连接的按钮。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_addconnection.png) 按钮，并在“连接”下连接到支持输入并集的数据库。
2. 将表拖到流程窗格。
3. 在“输入”窗格中，选择“表”选项卡，然后选择“合并多个表”。
    
    _在以前的版本中，选择“多个表”选项卡，然后选择“通配符并集”。_
    
    ![Tableau Prep 流程中输入窗格中的“表”选项卡。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_databaseunion_2022.2.png)
4. 在“表”字段中，从下拉选项中选择“包括”或“排除”，然后输入匹配模式以查找要合并的表。
    
    _在以前的版本中，使用搜索、“表”和“匹配模式”选项。_
    
    只有显示在“连接”窗格的“表”部分中的表才能包括在并集中。输入并集搜索不会跨架构或跨数据库连接进行搜索来查找表。
5. 单击“应用”以合并表数据。
    
    向流程中添加新步骤时，您可以在“配置”窗格的“表名称”字段中看到添加到数据集的所有表。此字段是自动添加的。
    
    ![Tableau Prep 流程，显示在输入步骤中合并多个表后添加的“表名称”字段。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_database_tables_2022.2.png)

### 在并集之后合并字段

在输入步骤中创建并集后，您可能需要合并字段。您可以在除“输入”或“输出”步骤之外的任何后续步骤中执行此操作。有关详细信息，请参见[其他合并字段选项](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm#merge_fields)。

## 在“输入”步骤中联接数据

在 Tableau Prep Builder（版本 2019.3.1 及更高版本）中和 Web 上，当连接到的数据库包含具有关系数据的表时，Tableau Prep 可以检测和显示表中的哪些字段被标识为唯一标识符，那些字段被标识为相关字段，并为这些字段显示相关的表名称。

一个名为“链接键”的新列将显示在“输入”窗格中，并显示以下关系（如果存在）：

- ![一个房门钥匙形状的图标。 ](/tableau/current/zh-cn/prep/zh-cn/Img/prep_pirmary_key_icon.png) 唯一标识符。此字段唯一标识表中的每一行。表中可以有多个唯一标识符。字段中的值必须唯一，不能为空白或 null。
- ![相关的键图标。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_related_key_icon.png) 相关字段。此字段将表与数据库中的另一个表关联。表中可以有多个相关字段。
- ![带有两个键和一个链接的图标，表示表中的唯一标识符，还将该表与数据库中的另一个表相关联。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_combo_key_icon.png) 唯一标识符和相关字段。字段是此表中的唯一标识符，并将表与数据库中的另一个表关联。

![示例表中的链接键描述。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_linked_keys1.png)

您可以利用这些关系快速查找并向流程中添加相关表，或者通过“输入”步骤创建联接。此功能可用于定义了表关系的任何受支持的数据库连接器。

1. 连接到包含字段关系数据（例如唯一标识符或相关字段）的数据库（例如 Microsoft SQL Server）。
2. 在“输入”窗格中，单击标记为 ![相关的键图标。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_related_key_icon.png) 相关字段或 ![带有两个键和一个链接的图标，表示表中的唯一标识符，还将该表与数据库中的另一个表相关联。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_combo_key_icon.png) 同时标记为唯一标识符和相关字段的字段。
    
    此时将打开一个对话框，其中显示相关表的列表。
3. 将鼠标指针悬停在要添加或联接的表上，然后单击加号按钮将该表添加到流程中，或者单击联接按钮创建与所选表的联接。
    
    ![显示“相关表”的菜单项。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_linked_keys2.png)
    
    如果创建联接，Tableau Prep 使用定义的字段关系来联接表，并显示将用于创建联接的联接子句的预览
    
    ![两个表中的链接键的示例。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_linked_keys3.png)
4. 或者，您可以通过“流程”窗格的菜单来联接相关表。单击加号 ![带有加号的按钮。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_addicon.png) 图标，然后选择“添加联接”查看相关表的列表。Tableau Prep 基于组成两个表之间的关系的字段创建联接。
    
    **注意**：如果表没有定义表关系，则此选项不可用。
    
    ![显示如何使用示例表添加联接的菜单项。](/tableau/current/zh-cn/prep/zh-cn/Img/prep_linked_keys4.png)

有关使用联接的详细信息，请参见[联接数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm#Join)。