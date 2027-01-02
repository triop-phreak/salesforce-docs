---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 068f40285f7b9e39fa7e4bd2084a8dfc5428a41d0dc12b6de2ba859ad69fae46
title: 查看积分消耗情况
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/zh-cn/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69a198984f6989247a352df4de9d79e3a3430c8ae60f2f6fe0a9bf14a925d735
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 查看积分消耗情况

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**注意**：从 2025 年 10 月开始，Tableau 中的 AI 不再消耗 Einstein Request 积分来使用 AI。其他服务（如 Data 360 服务）仍可能消耗其他类型的积分。有关详细信息，请参见 [Einstein Request & Flex Credit Rate Card Updates 常见问题解答](https://help.salesforce.com/s/articleView?id=005197697&type=1)。

如果您使用 Tableau 中的生成式 AI 功能，如果您使用 Einstein 数据收集和存储（也称为审计跟踪）功能，它可能会消耗 Data 360 积分。有关此功能的详细信息，请参见 Salesforce 帮助中的[生成式 AI 审计和反馈数据](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5)。

为了帮助您跟踪使用情况，您可以使用以下选项：

**在 Salesforce Data 360 中**：

- 使用数字钱包查看已消耗的 Data 360 积分总数以及剩余的请求数。
    
    **注意**：您可能会在数字钱包中看到 Einstein 请求的余额。但是，自 2025 年 10 月 6 日起，Tableau 中的 AI 功能将不再消耗 Einstein 请求。
- 查看预先构建的仪表板，了解按功能区域划分的用户数量、请求数量、每周令牌使用情况和用户反馈。

**在 Tableau 中**：

- 连接到 Data 360 并使用数字钱包表中的数据构建可视化项。有关如何在 Tableau 中连接到数字钱包数据表的详细信息，请参见 Salesforce 帮助中的[在 Tableau 中查询数字钱包数据](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5)。

## 使用数字钱包查看积分消耗情况

数字钱包是 Data 360 中为您的 Salesforce 组织提供的免费帐户管理工具。它提供近乎实时的数据和工具来帮助您管理消耗的使用情况。在数字钱包主页中，您可以看到已消耗的积分数量以及剩余数量的摘要。您还可以深入了解详细信息，查看按类型、日期和时间划分的使用情况明细。有关数字钱包的详细信息，请参见 Salesforce 帮助中的[关于数字钱包](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5)。

![Salesforce Data Cloud 中的数字钱包摘要页面。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_digital_wallet_summary.png)

### 权限

若要访问 Salesforce 组织中的数字钱包，您必须分配有“查看消耗情况”权限。如果您的用户个人资料是系统管理员，此权限默认启用，您可以访问数字钱包消耗情况卡来查看您的积分消耗使用情况。

作为系统管理员，您可以向自定义权限集中添加“查看消耗情况”权限。然后，该权限集可以应用于各种配置文件和个人用户。有关自定义权限的详细信息，请参见 Salesforce 帮助中[自定义权限](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5)。

您还可以向“用户个人资料”中添加 “查看消耗情况”权限，向具有该个人资料类型的所有用户授予访问权限。有关数字钱包权限的详细信息，请参见 Salesforce 帮助中的[数字钱包权限](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5)。

若要为用户个人资料启用此权限，请执行以下操作：

1. 在 Salesforce 组织中，选择右上角的“Setup”（设置）![Salesforce 设置齿轮图标](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_setup_icon_19x20.png) 图标。
2. 从下拉菜单中选择“Setup”（设置）。
    
    ![Salesforce 设置菜单选项。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_data_cloud_setup3.png)
3. 在“Quick Find”（快速查找）框中，输入用户，然后从结果中选择**“Profiles”（个人资料）**。
    
    ![显示“Profiles”（个人资料）选项的 Salesforce“Setup Users”（设置用户）菜单。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_setup_user_profile_menu.png)
4. 在“Profiles”（个人资料）页面上，选择应该拥有“查看消耗情况”权限的用户类型的“Profile Name”（个人资料名称）。单击“Profile Name”（个人资料名称）打开并编辑具有该个人资料的所有用户的权限。
    
    ![Salesforce 用户个人资料页面。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_setup_profiles.png)
5. 在用户的“Profile”（个人资料） 页面，向下滚动到“System”（系统）部分，然后选择“System Permissions”（系统权限）。
    
    ![Salesforce 用户个人资料设置页面。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_setup_sys_permissions.png)
6. 在“System Permissions”（系统权限）页面中，单击“Edit”（编辑）。
    
    ![Salesforce 系统权限编辑选项。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. 向下滚动到权限“查看消耗情况”，并选中“Enabled”（已启用）复选框。然后单击“Save”（保存）。
    
    ![显示已启用系统权限“查看消耗情况”的 Salesforce 用户个人资料页面。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_set_user_permission_dw.png)

### 查看数字钱包

您可以通过 App Launcher 中的消耗情况卡 导航到 Salesforce 组织中的数字钱包。有关访问数字钱包的详细信息，请参见 Salesforce 帮助中的[访问数字钱包](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5)。

1. 在您的 Salesforce 组织中，单击右上角的 App Launcher。
2. 在搜索框中输入 Consumption Cards（消耗情况卡），然后从结果中选择它。
    
    ![Salesforce App Launcher 在搜索框中显示消耗情况卡。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_view_dw.png)

## 使用预先构建的仪表板监控消耗使用情况

使用“Einstein 生成式 AI 审计与反馈”仪表板来监控 Tableau 生成式 AI 功能的使用情况。您可以查看和分析每周的请求数和用户参与度、用户反馈和令牌消耗量。

若要访问和使用此仪表板，您必须先在您的 Salesforce 组织中启用“Einstein generative AI data collection and storage”（Einstein 生成式 AI 数据收集和存储）。有关如何在 Salesforce 组织中启用 Einstein 生成式 AI 数据收集和存储的详细信息，请参见 Salesforce 帮助中的[配置您的 Salesforce 组织](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#configure-your-salesforce-org)和[启用 Einstein 生成式 AI 数据收集和存储](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5)。

**注意**：如果您在仪表板中没有看到任何结果，请检查“Tableau 中的 AI”站点设置，并确保您已登录到 Salesforce 组织并在 Tableau 中为 Tableau Cloud Web 制作、Tableau Prep 或 Tableau Catalog 启用了 AI。请参见[配置 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#configure-tableau-ai)。结果应在 24 小时内出现。

![Einstein 生成式 AI 审计和反馈仪表板。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

若要查看 Data 360 中的审计和反馈仪表板，请执行以下操作：

1. 在您的 Salesforce 组织中，单击“App Launcher”，然后在搜索字段中输入 Data Cloud。
    
    ![显示应用程序列表的 Salesforce 中的 App Launcher 菜单。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_data_cloud.png)
2. 在 Data 360 的右上角，选择下拉菜单并从列表中选择“Dashboards”（仪表板）。
    
    ![Salesforce Data Cloud的“More”（更多）菜单。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_data_cloud_more_menu.png)
3. 在仪表板左侧窗格中的“FOLDERS”（文件夹）下，单击“All Folders”（所有文件夹）。
    
    - 在搜索框中键入 Einstein。
    - 单击“Einstein Generative AI Audit & Feedback”（Einstein 生成式 AI 审计与反馈）
        
        ![显示 Einstein 生成的 AI 仪表板文件夹的 Salesforce 组织所有仪表板文件夹。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_dashboards_all_folders.png)
4. 在 “Einstein Generative AI Audit & Feedback”（Einstein 生成式 AI 审计与反馈）文件夹中，单击“Einstein Generative AI Audit & Feedback Data”（Einstein 生成式 AI 审计和反馈数据）
    
    ![Einstein 生成式 AI 审计与反馈仪表板链接。](/tableau/current/zh-cn/tableau/zh-cn/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

仪表板将打开，并将添加到您的“最近的”列表。