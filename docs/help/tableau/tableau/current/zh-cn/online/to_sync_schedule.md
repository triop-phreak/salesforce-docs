---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62225bcde3fdb161f816b79542a1b5c88ceeece2456d987bf61f3e6e4e76c6b4
title: 设置私有网络刷新计划
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b41d1ef90b99def7edc20927cd15c6d231493890279ce95c2b574dc47bea0427
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 设置私有网络刷新计划

本主题介绍 Tableau 数据源所有者如何为连接到私有网络数据的数据源设置和更新刷新计划。连接到私有网络数据的数据源的刷新计划依赖于 Tableau Bridge。本主题中描述的任务假定 Bridge 已设置，并且由站点管理员维护。会记录异常。

本主题不包括为虚拟连接设置刷新计划。有关虚拟连接的详细信息，请参见[为虚拟连接计划数据提取刷新](https://help.tableau.com/current/online/zh-cn/dm_vconn_extract.htm)。

**注意：**

- Bridge 支持使工作簿中嵌入的数据源的数据保持最新。请参见[使用嵌入式数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_eds.htm)。
- 若要为基于私有云的数据源设置和配置刷新计划，请参见[连接到私有云数据](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm)。

## Bridge 刷新计划与 Bridge 旧版计划

对于设置为使用数据提取连接的数据源，Bridge 使用刷新计划来使数据保持最新。

您可以配置两种类型的刷新计划以供 Bridge 使用： 

- Bridge 刷新计划
- Bridge 旧版计划：为了让客户有更多时间从旧版计划迁移，Bridge 旧版计划的弃用已推迟到 2025.2 版本。在此之前，Tableau 将继续支持旧版计划。有关如何迁移到 Bridge 刷新计划的详细信息，请参见下面的[从 Bridge 旧版计划迁移到 Bridge 刷新计划](#migrate)部分。  
    **注意：**Bridge 旧版计划不支持虚拟连接的刷新。

您使用的计划取决于许多因素，其中包括创建原始计划的版本以及数据源连接到的基础数据类型。总之，Bridge 刷新计划设计为将客户端管理任务留给站点管理员，并使您能够直接在 Tableau Cloud 上执行所有数据源管理任务。

#### 版本

从 Bridge 2021.4.3 开始，基于文件的已发布数据源的数据提取刷新可以使用 Bridge 刷新计划。基于文件的数据源的 Bridge 刷新计划要求站点管理员至少设置一个 Bridge 2021.4.3（或更高版本）客户端并将其添加到客户端池。

从 Bridge 2024.2.1 开始，基于文件的嵌入式数据源的数据提取刷新可以使用 Bridge 刷新计划。基于文件的嵌入式数据源的 Bridge 刷新计划要求站点管理员至少设置一个 Bridge 2024.2.1（或更高版本）客户端并将其添加到指定池。

默认情况下，为在 Bridge 2021.4.3 之前创建的基于文件的数据源创建的计划使用 Bridge 旧版计划。Bridge 旧版计划可以转换为 Bridge 刷新计划。

### 比较计划

下表描述了 Bridge 刷新计划和 Bridge 旧版计划之间的差异。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Bridge 刷新计划</th><th style="font-weight: bold;">Bridge 旧版计划</th></tr><tr><td><strong>支持的数据类型</strong></td><td><p>关系数据</p><p>文件数据</p><p>本地数据</p><p>私有云数据</p></td><td><p>关系数据</p><p>文件数据</p><p>本地数据</p></td></tr><tr><td><strong>支持的查询类型</strong></td><td><p>已发布数据源</p><p>实时和数据提取</p><p>嵌入式数据源</p><p>虚拟连接</p><p>增量刷新</p></td><td><p>已发布数据源</p><p>实时和数据提取</p></td></tr><tr><td><strong>计划管理</strong></td><td><p>“数据源”页面</p><p>工作簿（仅限实时连接）</p><p>分布式计划管理</p><p>与 Tableau Cloud 计划集成，实现更多控制和共享可见性</p></td><td><p>“数据源”页面</p><p>仅登录 Bridge 客户端的用户可访问</p></td></tr><tr><td><strong>附加功能支持</strong></td><td><p>支持池化负载平衡工作负载</p><p>可用的监控：<a href="https://help.tableau.com/current/online/zh-cn/server_backgrounder_job_management.htm" target="_blank">作业</a>、<a href="https://help.tableau.com/current/online/zh-cn/adminview_insights.htm" target="_blank">在线管理见解</a>和<a href="https://help.tableau.com/current/online/zh-cn/adminview_backgrnd.htm">管理视图</a>。</p><p>REST API：<a href="https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">立即运行数据提取刷新</a></p><p>REST API：<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now" target="_blank">立即更新数据源</a></p></td><td>不支持</td></tr></tbody></table>

## 管理计划

尽管计划任务完全相同，但有两个主要入口点用于为连接到私有网络数据的数据源设置 Bridge 刷新计划。第一个入口点是数据源发布过程中（通过 Tableau Desktop）。第二个入口点是数据源发布过程之后的任何时间。

### 设置计划

大多数情况下，您将在从 Tableau Desktop 中发布数据源时设置一个计划。

**注意**：已发布数据源的计划数据提取不支持多个池。当单个数据源连接到位于两个或多个网络位置的数据源时，可能需要多个池。

1. 在 Tableau Desktop 中，创建数据源。
2. 选择“服务器”\>“发布数据源”以开始发布过程。如果您尚未登录到 Tableau Cloud，系统将提示您登录。
3. 在“将数据源发布到 Tableau Cloud”对话框中，配置各种数据源选项，然后单击“发布”按钮。这将打开一个浏览器窗口，并显示 Tableau Cloud。
    
    **注意**：根据数据源连接到的数据或者您配置数据源的配置方式，该对话框可以默认发布数据提取，或为您提供发布数据提取的选项。如果提供了选项，请选择发布数据提取的选项。
4. 在“发布完成”对话框中，单击“计划数据提取刷新”按钮。
    
    ![对话框确认数据发布成功并提示您计划数据提取刷新。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_online_publish_done_schedule.png)
5. 在“创建数据提取刷新”对话框中，为刷新配置一个计划。有关如何配置计划的详细信息，请参见[在 Tableau Cloud 上计划刷新](https://help.tableau.com/current/online/zh-cn/schedule_add.htm)
    
    ![创建数据提取对话框，其中包含选择刷新类型、频率和时区的选项。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_schedule_integ.png)
6. 单击“创建”按钮。

### 添加或更新现有计划

无论出于何种原因，您都无法在数据源发布过程中计划刷新，您可以在之后随时添加新计划或更新计划。

1. 登录到 Tableau Cloud，并导航到数据源。
2. 从数据源页面中，单击“数据提取刷新”选项卡。
3. 执行以下操作之一：
    
    1. 若要设置新的计划，请单击“新建数据提取刷新”按钮，然后为您的刷新配置一个计划。
    2. 若要更新现有计划，请选中计划旁边的复选框，单击“操作”菜单，然后选择“更改频率”为刷新重新配置计划。
4. 单击“创建”按钮。

### 更改刷新连接类型

默认情况下，当已发布数据源至少具有一个公共云和一个本地连接时，Tableau Cloud 使用 Bridge。

有关如何编辑连接类型的详细信息，请参见[更改刷新的连接类型以使用 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/to_sync_signout_unlink.htm#use_cloud)。

## 替代方法：管理 Bridge 旧版计划

（可选）您可以使用 Bridge 旧版计划来使数据保持最新。

**注意：**

- **重要信息：**版本 2025.2 中将移除对 Bridge 旧版计划的支持。为确保顺利过渡，我们建议您使用 Bridge 刷新计划。有关详细信息，请参见[从 Bridge 旧版计划迁移到 Bridge 刷新计划](#migrate)。
- Bridge 刷新计划具有更大的灵活性，支持更多的数据源类型，并提供更简单的 Tableau Bridge 管理。
- 只有当您通过 Bridge 客户端在连接中嵌入数据库凭据时，Bridge 旧版计划才能成功完成。有关详细信息，请参见[嵌入或更新数据库凭据](https://help.tableau.com/current/online/zh-cn/to_sync_client_settings.htm#embed-credentials)。
- 使用 Bridge 旧版计划时，客户端上显示的时间和 Tableau Cloud 上显示的时间对应于运行客户端的计算机的时区。

### 从 Bridge 旧版计划迁移到 Bridge 刷新计划

在 Bridge 2021.4.3 之前创建的基于文件的数据源的刷新计划默认使用 Bridge 旧版计划。您可以迁移 Bridge 旧版计划以使用 Bridge 刷新计划来使数据保持最新。Bridge 刷新计划在站点管理员管理的 Bridge 客户端上运行，并利用可用 Bridge 客户端池来执行刷新。

1. 确保您的命名池至少分配有一个客户端。池用于在可用客户端之间分摊（或平衡）数据新鲜度任务的负载。池还使您能够让客户端专门保持特定数据的最新状态并集中维护安全性。
2. 在该池中，提供您想要代表 Tableau Cloud 让 Bridge 访问的私有网络位置的域。有关详细信息，请参见[配置池化](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm#configure-pooling)。
3. 验证客户端是否配置为在服务模式（而不是应用程序模式）下运行。（更多信息： [Linux](https://help.tableau.com/current/online/zh-cn/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/zh-cn/to_bridge_client.htm#application--versus-service-mode) ）。
4. 在旧版计划中，转到已发布的数据源并单击“数据提取刷新”选项卡以显示“Bridge（旧版）计划”。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/bridge_legacy_convert.png)
5. 使用操作菜单删除所有旧版计划。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/bridge_extract_legacy.png)
6. 在“连接”选项卡上，单击“编辑连接” ，然后输入该连接的用户名和密码。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/bridge_edit_conn_legacy.png)
7. 对于所有已发布数据源，必须选择“连接中的嵌入式密码”和“私有网络”。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/bridge_embed_legacy.png)
8. 在“数据提取刷新”选项卡上，单击“新建数据提取刷新”以计划命名池的刷新。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/bridge_new_legacy.png)
9. 单击“创建”以添加替换计划刷新。新计划列为“计划”而不是“Bridge 旧版计划”。
10. 对您站点上运行的任何 Bridge 旧版计划继续此过程。您可以通过登录客户端计算机上的 Bridge 客户端来查找所有当前 Bridge 旧版计划的列表。所有活动的 Bridge 旧版计划都将显示在客户端上。

### 设置 Bridge 旧版计划

**重要信息：**版本 2025.2 中将移除对 Bridge 旧版计划的支持。为确保顺利过渡，我们建议您使用 Bridge 刷新计划。有关详细信息，请参见[从 Bridge 旧版计划迁移到 Bridge 刷新计划](#migrate)。

就像 Bridge 刷新计划工作流一样，在大多数情况下，您将在从 Tableau Desktop 发布数据源时设置 Bridge 旧版计划。

1. 在 Tableau Desktop 中，创建数据源。
2. 选择“服务器”\>“发布数据源”以开始发布过程。如果您尚未登录到 Tableau Cloud，系统将提示您登录。
3. 在“将数据源发布到 Tableau Cloud”对话框中，配置各种数据源选项，然后单击“发布”按钮。这将打开一个浏览器窗口，并显示 Tableau Cloud。
4. 在“发布完成”对话框中，单击“计划数据提取刷新”按钮。将显示“创建数据提取刷新”对话框，您将在对话框中配置 Bridge 旧版计划。
5. 在“创建数据提取刷新”对话框中，按照每个步骤配置计划。
    
    ![Tableau Bridge 下拉菜单，其中包含使用 Bridge 进行计划的选项。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_schedule_leg_moved.png)
    
    **注意：** 
    
    - **若要在选定日期的特定时间段内刷新：**选择“每小时”，使用“从”和“到”下拉列表指定一天中的时间范围，然后选择一周中的天数。
        
        若要在服务器上优化性能，请刷新分布在所指定一天中的时间中一系列最多五分钟时间段内的任务。举例来说，如果设置小时计划，则设置为在 1:00 AM 运行的事件可能在 1:00 和 1:05 AM 之间的任何时间运行。
    - **完全刷新或增量刷新：**如果可用，请指定需要完全刷新还是增量刷新。默认情况下，Tableau Cloud 运行完全刷新。仅当在发布之前在 Tableau Desktop 中为增量刷新配置了数据源时，增量刷新才可用。有关信息，请参见 Tableau 帮助中的[刷新数据提取](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_refresh.htm)。
6. 单击“创建”按钮。

### 添加新的或更新现有 Bridge 旧版计划

**重要信息：**版本 2025.2 中将移除对 Bridge 旧版计划的支持。为确保顺利过渡，我们建议您使用 Bridge 刷新计划。有关详细信息，请参见[从 Bridge 旧版计划迁移到 Bridge 刷新计划](#migrate)。

如果在数据源发布过程中无法计划刷新，则可以在之后随时添加新的或更新 Bridge 旧版计划。新建（对于已迁移的站点）

1. 登录到 Tableau Cloud，并导航到数据源。
2. 从数据源页面中，单击“数据提取刷新”选项卡。
3. 执行以下操作之一：
    
    1. 若要设置新的 Bridge 旧版计划，请在数据源的操作菜单中选择“使用 Bridge 旧版进行计划”，配置计划，然后单击“计划刷新”按钮。
        
        ![下拉菜单列出了 Neil 拥有的产品的选项。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_schedule_leg_menu.png)
    2. 若要更新现有 Bridge 旧版计划，请选中计划旁边的复选框，单击数据源操作菜单，然后选择“更改计划”。在此工作簿中，无法更改执行刷新的客户端。如果需要更改执行刷新的客户端，请参见[更改执行 Bridge 旧版计划的客户端](#change-computer)。完成后，单击“更改计划”按钮。

### 其他 Bridge 旧版计划管理任务

#### 通过客户端添加新的或更新现有计划

如果您（不是站点管理员）要管理“指定”客户端，则可以直接通过 Bridge 客户端添加新的或更新现有 Bridge 旧版计划。

1. 打开 Windows 系统托盘，然后单击 Tableau Bridge 图标以打开客户端。
2. 将光标悬停在数据源上，并单击“计划”图标。这将打开一个浏览器窗口，并显示 Tableau Cloud 中的数据源页面。
3. 重复上面的[添加新的或更新现有 Bridge 旧版计划](#Add)部分的步骤 2-3 以设置计划。

#### 添加新计算机（客户端）来执行计划的刷新

在计划过程中，您必须在计划对话框中指定计算机。您指定的计算机是执行刷新的 Bridge 客户端。

Bridge 旧版计划显示您登录到的客户端。

![Tableau Bridge 使用下拉菜单刷新数据源，以选择网络上安装了 Bridge 客户端的计算机。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_schedule_leg_client.png)

如果要选择的客户端在下拉列表中不可用，可能是以下几个原因之一造成的： 

- 您尚未登录到客户端。
- 客户端未正确注册或连接到站点。转到并打开客户端，并确保其状态为绿色或“已连接”。
- 您的站点管理员管理组织中的所有客户端。使用 Bridge 旧版计划时，数据源所有者和登录到客户端的用户必须相同。如果您的站点管理员已登录到客户端，则其必须将数据源的所有权重新分配给自己才能计划刷新。

#### 取消正在进行的刷新

在某些情况下，您可能需要取消正在进行的刷新。您可以取消仅使用 Bridge 旧版计划的数据源的刷新。

1. 打开 Windows 系统托盘，然后单击 Tableau Bridge 图标以打开客户端。
2. 单击“取消刷新”按钮。此操作将取消正在进行的刷新。
    
    ![包含站点、订单和模式选项的 Tableau Bridge 窗口。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_cancelrefresh.png)

**注意：**客户端一次可执行一个 Bridge 旧版刷新。如果需要同时刷新多个 Bridge 旧版刷新，请与站点管理员讨论有关在不同计算机上设置其他客户端来执行数据提取刷新的事宜。

#### 更改执行 Bridge 旧版计划的客户端

如果您正在使用 Bridge 旧版计划，并且想要更改位置或执行刷新的计算机，则必须设置新的刷新计划。只能使用您登录到的客户端来计划刷新。

若要设置新的 Bridge 旧版计划，请参见[设置 Bridge 旧版计划](#Set)。设置完新的刷新计划后，请确保删除与新计划相同的上一个计划。

**重要信息：**如果数据源需要数据库凭据来访问基础数据，您还必须返回到客户端，并编辑连接信息以重新嵌入数据库凭据。您可以使用客户端中的“测试连接”选项来检查数据源是否能访问基础数据。

#### 从站点中移除客户端

更改执行 Bridge 旧版计划的客户端后，请考虑从站点中永久移除客户端（如果该客户端不再用于任何其他数据新鲜度任务）。

1. 登录到 Tableau Cloud。
2. 在浏览器的右上角，单击个人资料图像或姓名首字母缩写，并选择“我的帐户设置”。
3. 在“连接的客户端”下，单击要从站点中移除的客户端旁边的“删除”。

## 验证上一次或即将进行的刷新

您可以检查上次刷新发生的时间，也可以了解下一次刷新将何时进行。

1. 登录到 Tableau Cloud，并导航到数据源。
2. 从数据源页面中，单击“数据提取刷新”选项卡。
3. 在计划旁边，查看“上次更新”和“下次更新”列。

## 删除刷新计划

1. 登录到 Tableau Cloud 并导航到要删除其刷新计划的数据源。
2. 在数据源页面上，单击“数据提取刷新”选项卡。
3. 选中要删除的计划旁边的复选框，并选择“操作”\>“删除”。