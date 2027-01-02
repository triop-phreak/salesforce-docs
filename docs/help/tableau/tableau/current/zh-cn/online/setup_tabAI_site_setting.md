---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45e72c09bc02ae141988b7e63f7be2f22a18ab6aa209ba3b2ba92f6ccfb62775
title: 为您的站点启用 Tableau 中的 AI
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8631bcec2a096873993450b394bc1317abe1675f9e5cfdb2242db023de85ec1
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 在您的 Tableau Cloud 站点中启用 AI

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

Tableau 中的 AI 将值得信赖的生成式 AI 引入整个 Tableau 平台。Tableau 中的 AI 可以通过以下方式增强您的数据分析：建议步骤以帮助您清理 Tableau Prep 流程中的数据，为 Tableau Prep 流程或在构建可视化项时创建计算，推荐富有见解的问题以探索您的数据，总结关键指标，直接依据您的数据集创建引人注目的可视化项，以及帮助您在仪表板中探索并获取见解。

Tableau 中的 AI 由生成式 AI 提供支持，并继承了 [Einstein 信任层](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust_layer.htm)和安全控制措施。若要详细了解 Tableau 中的 AI，请参见 [Tableau 中的 AI](https://help.tableau.com/current/tableau/zh-cn/about_tableau_gai.htm)。有关 Einstein 生成式 AI 的一般信息，请参见 Salesforce 帮助中的[关于 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5)。

本主题包括四种不同场景的步骤，并引导您完成在每种场景中配置 AI 以在 Tableau Cloud 中使用所需的步骤。您遵循的步骤取决于您要执行的操作：

- **免费试用 AI**：如果您是现有 Tableau Cloud 客户，但没有 Tableau+，您可以开始对部分 Tableau Agent 功能进行 60 天试用。有关详细信息，请参见[在现有站点上试用 Tableau Agent](#Try-AI-Discover)。
- **试用客户：**如果您正在通过试用版试用 Tableau 中的 AI，请转到本主题后面的说明： [使用 Tableau Cloud 新站点试用版启用 Tableau 中的 AI](#GenAI_trial)。
- **Tableau Pulse 客户：**Tableau Cloud 管理员可以在 Tableau Pulse 中为 Ask Q&A 启用见解摘要和更好的语义匹配。有关详细信息，请参见[适用于 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai-in-tableau-pulse)。
- **Tableau Cloud+ 和 Tableau+ 客户：**Tableau Cloud+ 和 Tableau+ 客户可以配置 Pulse 中的 Tableau Agent，以及其他生成式 AI 和 Tableau Agent 功能。这些功能需要在 Salesforce 中进行额外的配置步骤，详情请参见[为 AI 配置 Tableau Cloud 站点](#GenAI_config_SF_Tab)。

**在其他应用程序中访问 Tableau Agent**

- **Tableau Desktop**（版本 2025.1 及更高版本）：使用启用了 AI 的 Tableau Cloud+ 或 Tableau+ 登录 Tableau Cloud 站点的用户将能够访问 Tableau Agent 并配置仪表板中的 Tableau Agent （版本 2026.2.4 及更高版本）的设置。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[使用 Tableau Agent 构建视图并探索数据](https://help.tableau.com/current/pro/desktop/zh-cn/desktop_einstein.htm)。
- **Tableau Prep**（版本 2025.2 及更高版本）：使用启用了 AI 的 Tableau Cloud+ 或 Tableau+ 登录 Tableau Cloud 站点的用户将能够在 Tableau Prep Builder 和 Tableau Cloud 中访问 Tableau Agent 进行 Tableau Prep Web 制作，以帮助清理和转换数据。有关此功能的更多详细信息，请参见 Tableau Prep 帮助中的[使用 Tableau Agent 构建 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm)。
- **Tableau Server** （版本 2025.3 及更高版本）：当您连接到启用了 AI 的 Tableau Server 时，使用 Tableau Agent。有关将 Tableau Agent 与 Tableau Server 结合使用的详细信息，请参见[在您的 Tableau Server 站点中启用 AI](https://help.tableau.com/current/server/zh-cn/sites_gai_server.htm)。

## 在 Tableau Cloud 中启用 AI 的先决条件

**注意**：Tableau 中的 AI 不适用于 Government Cloud 用户。

Tableau Cloud 客户有几种在其站点中配置生成式 AI 的选项。必要的步骤取决于您可以访问和想要使用的功能。

- Tableau Pulse 的功能（例如见解摘要和针对 Ask Q&A 的更好的语义匹配）需要在 Tableau Cloud 站点设置中启用，但不需要您登录 Salesforce 组织。
- 必须在 Tableau Cloud 站点设置中打开 Pulse 中的 Tableau Agent，并且还需要连接到 Salesforce 组织。有关详细信息，请参见[为 AI 配置 Tableau Cloud 站点](#GenAI_config_SF_Tab)和[适用于 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai)。
- 若要将生成式 AI 与 Tableau Cloud Web 制作、Tableau Prep 和 Tableau Catalog 等其他功能一起使用，您必须拥有 Tableau Cloud+ 或 Tableau+，并且需要在 Tableau 和 Salesforce 中都进行配置。有关说明，请参见[为 AI 配置 Tableau Cloud 站点](#GenAI_config_SF_Tab)。若要为这些功能启用 Tableau 中的 AI，您需要满足以下条件：
    
    - 一个带有 Tableau Cloud+ 或 Tableau+ 的 Tableau Cloud 站点。有关详细信息，请参见 [关于 Tableau Cloud+ 版本](https://help.tableau.com/current/online/zh-cn/to_tab_cloud_plus_features.htm)或[关于 Tableau+](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm)
    - 一个设置了 Einstein 生成式 AI 的 Salesforce 组织。当您购买 Tableau Cloud+ 或 Tableau+ 时，系统会为您预置一个 Salesforce 组织（如果还没有该组织），但您需要针对 Einstein 生成式 AI 对其进行配置。以下说明将引导您完成此操作。
    - Data Cloud 实例。当您购买 Tableau Cloud+ 或 Tableau+ 时，如果您还没有 Data Cloud 实例，我们会为您提供一个。
    - Tableau 和 Salesforce 的适当权限和凭据。下面将对此进行解释。
    
    如需完整说明，请转到下面的[为 AI 配置 Tableau Cloud 站点](#GenAI_config_SF_Tab)。

### 连接 Tableau 和 Salesforce 的权限和凭据

若要将 Salesforce Org 连接到您的 Tableau 站点，您需要具有以下角色和权限的用户凭据：

- **Tableau**：_Tableau Cloud 站点管理员（Explorer 或 Creator）_角色s。有关设置此站点角色及其权限的详细信息，请参见[设置用户的站点角色](https://help.tableau.com/current/online/zh-cn/users_site_roles.htm)。
- **Salesforce**：_自定义应用程序配置文件_权限。有关此权限的详细信息，请参见 Salesforce 帮助中的[具有“自定义应用程序”配置文件权限的用户能力](https://help.salesforce.com/s/articleView?id=000386451&type=1)。
    
    如果在尝试连接到 Salesforce 组织时收到错误“API\_CURRENTLY\_DISABLED: API is disabled for this User”（API\_CURRENTLY\_DISABLED：API 已为此用户禁用），请在“系统”\>“系统权限”下检查用户配置文件，并确保选中“API Enabled”（已启用 API）复选框。

**注意**：为 Tableau Cloud+ 或 Tableau+ 客户预置 Salesforce 组织时，创建的管理员用户应该已经分配有“自定义应用程序”权限。有关此权限的详细信息，请参见 Salesforce 帮助中的[自定义权限](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5)和[授予自定义设置的权限](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5)。

## 为 AI 配置 Tableau Cloud 站点

为了充分利用 Tableau 中的生成式 AI，您必须在 Salesforce 和 Tableau Cloud 站点中都进行配置更改。这是一个多步骤的过程，以下步骤描述了如何执行此操作。Tableau+ 客户可以使用这些选项。

简而言之，配置包括两个主要部分，在 Salesforce 中设置 Einstein 生成 AI，然后在您的 Tableau Cloud 站点中进行设置。

**注意**：如果您已有带有 Tableau+ 的 Salesforce 现有实例，则需要与您的 Salesforce 管理员合作，以确保正确配置 Salesforce 组织。在 Salesforce 管理员完成 Salesforce 组织的配置后，他们可以为具有 Tableau 管理员所需权限的 Salesforce 用户提供一组凭据。然后，Tableau 管理员可以使用这些凭据为 Tableau 中的 AI 和该 Salesforce 组织启用连接。

以下是这些步骤的概述，后面是详细说明：

- 在 Salesforce 中设置 Einstein 生成式 AI
    
    [步骤 1：激活您的 Salesforce 组织](#GenAI_activate_SForg)。
    
    [步骤 2：设置 Data Cloud 架构师用户](#setup_dc_permissions)。
    
    [步骤 3：启用 Data Cloud](#GenAI_enable_DC)。
    
    [步骤 4：配置您的 Salesforce 组织](#configure_SF_org)。

- [配置 Tableau 中的 AI](#GenAI_config_Tab)

### 在 Salesforce 中设置 Einstein 生成式 AI

若要为您的 Salesforce 组织设置 Einstein 生成式 AI，请完成以下步骤。

#### 步骤 1：激活您的 Salesforce 组织

购买完成后，Salesforce 将通过电子邮件发送邀请，以激活您的新 Salesforce 组织（如果还没有该组织）。您的激活将预置您的 Salesforce 组织并完成您的 Salesforce 组织用户的创建。

**注意**：如果您提供了现有的 Salesforce 组织，请与您的 Salesforce 管理员合作启用 Data Cloud 和 Einstein 生成式 AI。如果您的组织被配置为 Data Cloud One Companion，则需要在其连接到的主组织中执行“设置生成式 AI”步骤。有关详细信息，请参见 Salesforce 帮助中的 [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) 内容。

#### 步骤 2：设置 Data Cloud 架构师用户

若要启用 Data Cloud，您需要拥有“Data Cloud 架构师”权限集。如果您在设置菜单中未看到“Data Cloud 设置”，请完成此部分中的步骤。否则，请继续下一部分以启用 Data Cloud。

有关 Data Cloud 权限集的详细信息，请参见 Salesforce 帮助中的 [Data 360 标准权限集](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)。

![Salesforce 设置菜单。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_data_cloud_setup2.png)

##### 为用户添加“Data Cloud 架构师”权限集

1. 选择右上角的“Setup”（设置）![Salesforce 设置齿轮图标](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_icon_19x20.png) 图标。
2. 从下拉菜单中选择“Setup”（设置）。
    
    ![Salesforce 设置菜单选项。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_data_cloud_setup3.png)
3. 在“Quick Find”（快速查找）框中，输入用户，然后从结果中选择**“Users”（用户）**。
    
    ![用户设置菜单](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_users.png)
4. 在“Users”（用户）页面上，选择应具有 Data Cloud 权限的用户。单击“User name”（用户名）、“Alias”（别名）或“Username”（用户名）打开并编辑用户个人资料。
    
    ![Salesforce 中的管理员用户列表页面。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_user_list.png)
5. 若要查看分配给用户的权限集，请在“User profile”（用户个人资料）页面上，将鼠标悬停在“Permission Set assignments”（权限集分配）上，然后选择“Edit Assignments”（编辑分配）。如果已为用户分配“Data Cloud 架构师”或“Data Cloud 营销管理员”权限集，则会显示在前 5 个权限集中。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_user_permissions.png)
6. 在 “Permission Sets”（权限集）页面上的“Available Permission Sets”（可用权限集）中选择“Data Cloud 架构师”权限，然后选择 “Add”（添加）箭头将其添加到 “Enabled Permissions Sets”（已启用权限集）。然后选择“Save”（保存）。
    
    ![Salesforce 中的权限集页面。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_add_permissions.png)

您现在应该会在“Setup”（设置）菜单中看到“Data Cloud Setup”（Data Cloud 设置）。

![Salesforce 设置菜单，其中突出显示了“Data Cloud Setup”（Data Cloud 设置）菜单选项](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_data_cloud_setup.png)

#### 步骤 3：启用 Data Cloud

在您预置的 Salesforce 组织中启用 Data Cloud。用户必须具有分配的“Data Cloud 架构师”权限集才能启用 Data Cloud。有关在 Salesforce 中设置 Data Cloud 的详细信息，请参见 Salesforce 帮助中的[设置和启用 Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)。

1. 在 Salesforce 中登录您的 Salesforce 组织。
2. 选择右上角的“Setup”（设置）![Salesforce 设置齿轮图标](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_icon.png) 图标。
3. 从下拉菜单中选择“Data Cloud Setup”（Data Cloud 设置）。如果您没有看到此选项，则您的用户可能没有设置 Data Cloud 权限。如果是这种情况，请按照[步骤 2：设置 Data Cloud 架构师用户](#setup_dc_permissions)中的步骤进行操作。
    
    ![Salesforce 设置菜单，其中突出显示了“Data Cloud Setup”（Data Cloud 设置）菜单选项](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_data_cloud_setup.png)
4. 在“Data Cloud Setup”（Data Cloud 设置）页面的右下角，选择“Get Started”（开始）以开始预置您组织的 Data Cloud。这可能需要几分钟。
    
    ![Salesforce 组织中的 Data Cloud 设置页面。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_datacloud.png)

该过程自动运行。一旦完成，您的页面将类似于下面的页面。

![初始设置完成后，将显示“Welcome to Data Cloud”（欢迎使用 Data Cloud）屏幕。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_datacloud2.png)

#### 步骤 4：配置您的 Salesforce 组织

设置您的 Salesforce 组织以启用 Einstein 生成式 AI。必须先完成 Data Cloud 设置，然后才能启用 Einstein 信任层、设置数据屏蔽并启用 Einstein 生成式 AI 数据收集和存储。

您需要执行以下操作：

- 打开 Einstein 生成式 AI 以同步 Einstein 和 Data Cloud，并使用生成式 AI 功能。
- 设置 Einstein 信任并设置个人身份信息 (PII) 的数据屏蔽。
- （可选）启用 Einstein 数据收集和存储，将您的 Einstein 生成式 AI 审计和反馈数据存储在 Data Cloud 中。

有关详细信息，请参见 Salesforce 帮助中的[设置 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)。

##### 启用 Einstein

1. 在您的 Salesforce 组织中，如果您尚未进行“Setup”（设置）页面，选择页面右上角的“Setup”（设置）![Salesforce 设置齿轮图标](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_icon.png)图标。然后从下拉菜单中选择“Setup”（设置）。
2. 在“Setup Quick Find”（设置快速查找）框中，输入 Einstein 设置，然后从结果中选择“Einstein Setup”（Einstein 设置）。
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_einstein.png)
3. 启用“Turn on Einstein”（启用 Einstein）。

![Einstein 设置对话框，其中包含用于启用 Einstein 生成式 AI、信任和审计的选项](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_einstein_setup.png)

##### 设置 Einstein 信任层

Einstein 信任层在将提示中的敏感信息发送到大型语言模型 (LLM) 之前对其进行识别和屏蔽。Einstein 信任层使用数据屏蔽来保护敏感数据（例如个人身份信息 (PII) ）不暴露给外部 LLM。完成此步骤以建立对生成式 AI 的信任，并个性化集成到最终用户体验中的数据隐私控制。

**注意**：必须先完成 Data Cloud 设置，然后才能启用 Einstein 信任层并配置数据屏蔽。

1. 在“Einstein Setup”（Einstein 设置）页面的“Configure Einstein Trust Layer Settings”（配置 Einstein 信任层设置）部分，选择“Go to Einstein Trust Layer”（转到 Einstein 信任层）。
2. 在“Einstein Trust Layer”（Einstein 信任层）页面，启用“Large Language Model Data Masking”（大型语言模型数据屏蔽）并为您的组织设置屏蔽选项。
    
    ![Einstin 信任层和 PII 屏蔽设置页面。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_trust_pii_2.png "Einstein 信任层 PII 屏蔽设置。")

##### 启用 Einstein 生成式 AI 数据收集和存储

跟踪 Salesforce 组织中生成式 AI 的使用情况，并确保 AI 的使用符合您的安全、隐私、监管和 AI 治理政策。此功能可能会消耗 Data Cloud 积分。有关详细信息，请参见 [Tableau 中的 AI 应用](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_usage.htm)。

**注意**：必须先完成 Data Cloud 设置，然后才能启用 Einstein 生成式 AI 数据收集和存储。

1. 在“Setup Quick Find”（设置快速查找）框中，键入 Einstein 审计，然后从结果中选择“Einstein Audit, Analytics, and Monitoring Setup”（Einstein 审计、分析和监控设置）。
    
    ![搜索 Einstein 反馈页面的 Salesforce Org 设置快速查找框。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_feedback.png)
2. 在“Einstein Audit， Analytics， and Monitoring Setup”（Einstein 审计、分析和监控设置）页面中，启用“Audit and Feedback”（审计和反馈）。Einstein 生成式 AI 审计数据可能需要几个小时才能在 Data Cloud 中可用。
    
    ![Salesforce 组织中的 Einstein 反馈页面。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_sf_setup_feedback2.png)

### 配置 Tableau 中的 AI

按照以下步骤为 Tableau Cloud 中的特定功能启用生成式 AI 功能。对于某些功能，您可以选择为单个用户组或站点上的所有用户启用它。有关详细信息，请参见[为组中的用户启用 Tableau 中的 AI](#AI_user_groups)。

**注意：** 此功能使用生成式 AI，建立在 Einstein 信任层之上。您的数据通过无缝集成到用户体验中的数据和隐私控制保持安全。有关详细信息，请参见 [Einstein 信任层](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust_layer.htm)。

1. 以站点管理员身份登录到 Tableau Cloud。
2. 在要启用生成式 AI 功能的站点上，选择“设置”。
3. （可选）在“按功能划分的 AI 设置”部分，选择“操作”![“操作”菜单。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_actions_menu_24x13.png)菜单，然后选择“Tableau Pulse：总结关键指标见解”和“Tableau Pulse：使用任何语言提问时都能获得更好的语义匹配”旁边的“打开”。这些功能不需要 Salesforce 组织。
4. 登录您的 Salesforce 组织。
    
    - 选择“连接到 Salesforce”。
    - 在 “登录|Salesforce”页面上，输入 Salesforce 组织的 Salesforce 用户凭据。
        
        - 必须为 Salesforce 用户 ID 分配“自定义应用程序配置文件”权限。有关详细信息，请参见 Salesforce 帮助中[具有“自定义应用程序”配置文件权限的用户能力](https://help.salesforce.com/s/articleView?id=000386451&type=1)。
        - 您的 Salesforce 组织必须启用 Einstein 生成式 AI。
        
        ![Salesforce 登录页面，其中包含用户名和密码字段以及蓝色的登录按钮。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_login_sf.png)
    - 在“Allow Access”（允许访问）页面上，选择“Allow”（允许）。
    - 成功连接到您的 Salesforce 组织后，您还可以根据需要编辑、测试或删除您的连接。
        
        ![Tableau 中的 AI 站点设置，显示“连接”部分。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. 对于要启用的每个 Tableau 中的 AI 功能，选择“操作”![“操作”菜单](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_actions_menu.png) 菜单，然后选择“启用”。从以下功能中选择：
    
    - Pulse 中的 Tableau Agent：通过对话式分析发现更深入的见解：使用户能够使用 Pulse 中的 Tableau Agent 探索指标组。Pulse 中的 Tableau Agent 使用统计算法来检查分组指标并显示相关、有趣且值得研究的见解。有关此功能的详细信息，请参见[启用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)。
        
        **注意：**增强型问答 (Discover) 已重命名为 Pulse 中的 Tableau Agent。功能保持不变。只是名称发生了变化。
    - 制作中的 Tableau Agent：使用对话式用户界面为您构建可视化项或完成任务：使用户能够在 Tableau Cloud Web 制作和 Tableau Desktop（版本 2025.1 及更高版本）中的 Tableau Agent 的帮助下创建可视化项以及创建和理解计算。有关 Tableau Agent 的详细信息，请参见[使用 Tableau Agent 探索您的数据](https://help.tableau.com/current/online/zh-cn/web_author_einstein.htm)。
    - 仪表板中的 Tableau Agent：提供仪表板摘要和见解，并允许用户使用自然语言提出有关其数据的问题：使仪表板使用者能够快速获得有关其仪表板的概述或见解，以及查询基础数据源以提出有关其数据的问题。仪表板作者可以控制对这些功能的访问，并配置要包括哪些工作表和见解。有关详细信息，请参见[仪表板中的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_narratives_overview.htm)。
        
        **注意**：仪表板中的 Tableau Agent 要求用户对他们想要使用 Tableau Agent 的所有工作簿具有“AI 访问”和“完整数据查询”权限能力。“完整数据查询”权限可确保智能体能够访问运行所需的基础数据。作为管理员，您还可以配置一个选项，让用户直接在 Tableau Agent 中请求访问权限。有关详细信息，请参见[允许用户请求访问仪表板中的 Tableau Agent 的权限](#request_permissions)和[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm#DashboardAgent)。
    - Tableau Prep 中的 Tableau Agent：建议清理和转换数据的步骤：使用户能够在 Tableau Agent 的帮助下清理数据、创建计算字段和构建流程。Tableau Cloud 的 Tableau Prep Web 制作和 Tableau Prep Builder（版本 2025.2 及更高版本）中提供了此功能。有关 Tableau Prep 中的 Tableau Agent 的详细信息，请参见[使用 Tableau Agent 构建 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm)。
    - Tableau Catalog 中的 Tableau Agent：草拟资产描述：使用户能够自动生成数据源、工作簿和表的描述。有关 Tableau Catalog 中的生成式 AI 的详细信息，请参见[管理 Web 内容](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm)。
    - Tableau Knowledge：管理和优化业务知识以提高 AI 智能体准确性：使用 Tableau Knowledge 创建相互关联的知识图谱，将可信 Tableau Cloud 内容（工作簿、数据源、工作表）与组织上下文和业务首选项结合起来。有关详细信息，请参见“关于 Tableau Knowledge”。
        
        ![“Tableau 中的 AI 站点设置”部分，显示可用 AI 功能的列表。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_agent_264.1.png)

#### 为组中的用户启用 Tableau 中的 AI

您可以为单个用户组或站点上的所有用户启用 Tableau 中的 AI 功能。目前，此选项可用于 Pulse 中的 Tableau Agent（选定功能）、制作中的 Tableau Agent 以及 Tableau Prep 中的 Tableau Agent 功能。若要了解如何 这些 Tableau 中的 AI 功能创建用户组，请参见[创建组并向其中添加用户](https://help.tableau.com/current/online/zh-cn/to_add_users_groups.htm)。

1. 在“Tableau 中的 Ai”下，选择要设置组访问权限的功能的“操作”![“操作”菜单。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_actions_menu_24x13.png) 菜单。
2. 如果该功能未开启，请选择“启用”。
3. 再次选择“操作”![“操作”菜单。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_actions_menu_24x13.png) 菜单，然后选择“选择用户组”。
    
    ![选择“用户组操作”菜单。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_actions_group_menu.png)
4. 在“选择用户组”对话框中，选择单个用户组，然后单击“应用”。只有此用户组中的用户才能访问所选功能区域的 Tableau Agent。所有其他用户也许可以单击 Tableau Agent 图标，但会收到权限错误。
    
    ![“选择用户组”对话框。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_select_user_groups.png)
5. 单击页面顶部的“保存”以保存您的站点设置。

#### 允许用户请求访问仪表板中的 Tableau Agent 的权限

若要使用仪表板中的 Tableau Agent，必须在工作簿上为用户授予“AI 访问”和“完整数据查询”权限。您可以允许在没有这些权限的情况下打开 Tableau Agent 的用户直接从仪表板视图请求这些权限。启用后，用户在仪表板中打开 Tableau Agent 时，将看到“请求访问权限”选项。访问请求电子邮件将发送给内容所有者或项目所有者，所有者随后可为其授予必要的权限。

1. 以站点管理员身份登录到您的 Tableau Cloud 站点。
2. 在导航窗格中，单击“设置”。
3. 在 “常规”选项卡上，滚动到“请求访问 AI 功能”部分。
4. 选中“允许用户请求 AI 访问和完整数据查询权限”复选框。
    
    ![用于启用“请求访问 AI 功能”选项的“站点设置”对话框。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_dashboard_site_settings_request_access.png)
5. 在“设置”页面顶部或底部，单击“保存”。

## 使用 Tableau Cloud 新站点试用版启用 Tableau 中的 AI

您可以通过注册 Tableau Cloud 的免费试用版，在新的 Tableau 站点上测试 Tableau 中的 AI。若要开始试用，请[填写注册表单](https://www.tableau.com/zh-cn/products/trial)，或联系您的客户经理。注册后，您将获得新 Tableau Cloud 站点的访问权限。

作为试用用户，系统会为您完成大部分配置。虽然试用期间请求是免费的，但每小时可发出的请求数量可能会受到限制。

Tableau Cloud 新站点试用版包括以下 Tableau 中的 AI 功能。

- Pulse 中的 Tableau Agent。提问时，Tableau Pulse 见解摘要和 Tableau Pulse 语义匹配不需要 Tableau+，因此您不需要试用站点即可启用这些功能。
- Web 制作、Tableau Desktop（版本 2025.1 及更高版本）和 Tableau Prep Builder（版本 2025.2 及更高版本）中的 Tableau Agent 功能
- 仪表板中的 Tableau Agent。

使用试用体验时，以下功能和选项不可用：

- Tableau Catalog 中的 Tableau Agent
- Tableau Knowledge
- 自定义数据屏蔽
- Data Cloud 中的审计跟踪

> [!TIP]
> 
> **提示：**您无法将所有 Tableau 中的 AI 功能的试用版添加到现有 Tableau 站点。但是，您可以在现有站点上试用 Pulse 中的 Tableau Agent。有关详细信息，请参见[在现有站点上试用 Tableau Agent](#Try-AI-Discover)。

若要开始使用 Tableau 中的 AI，请完成以下步骤：

1. 以站点管理员身份登录到试用 Tableau Cloud 站点。
2. 选择“设置”。
3. 在“Tableau 中的 AI”部分的“按功能划分的 AI 设置”中，选择“操作”![“操作”菜单](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_actions_menu.png) 菜单，然后选择“启用”。
    
    **注意**：对于某些功能，您可以选择为单个用户组或站点上的所有用户启用它。有关详细信息，请参见[为组中的用户启用 Tableau 中的 AI](#AI_user_groups)。
    
    ![Tableau 中的 AI 站点设置页面，您可以在其中为您的试用站点启用 AI 功能。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_admin_trials_264.1.png)
4. 从以下功能中选择：
    
    - Tableau Pulse 见解摘要：总结用户关注指标的关键见解：使您的用户能够查看他们的个性化见解摘要，并快速了解其指标重要变化的概述。有关 Tableau Prep 中的生成式 AI 的详细信息，请参见[适用于 Tableau Prep 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai-in-tableau-pulse)。
    - Tableau Pulse 语义匹配：在 Ask Q&A 中使用任何语言都能获得更好的见解匹配：使用户能够在使用 Ask Q&A 以任何语言探索单个指标时获得最佳语义结果。有关此功能的详细信息，请参见[在 Tableau 中为 Ask Q&A 启用更好的语义匹配](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau)。
    - Pulse 中的 Tableau Agent：通过对话式分析发现更深入的见解：使用户能够使用 Pulse 中的 Tableau Agent 探索指标组并发现相关、有趣且值得研究的见解。有关此功能的详细信息，请参见[启用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau)。
    - 制作中的 Tableau Agent：使用对话式用户界面为您构建可视化项或完成任务：使用户能够在 Tableau Agent 的帮助下创建可视化项以及创建和理解计算。有关 Tableau Cloud Web 制作中 Tableau Agent 的详细信息，请参见[使用 Tableau Agent 探索您的数据](https://help.tableau.com/current/online/zh-cn/web_author_einstein.htm)。
    - 仪表板中的 Tableau Agent：提供仪表板摘要和见解，并允许用户使用自然语言提出有关其数据的问题：使仪表板使用者能够快速获得有关其仪表板的概述或见解，以及查询基础数据源以提出有关其数据的问题。仪表板作者可以控制对这些功能的访问，并配置要包括哪些工作表和见解。有关详细信息，请参见[仪表板中的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_narratives_overview.htm)。您必须首先选择加入才能启用此功能。
        
        **注意**：仪表板中的 Tableau Agent 要求用户对他们想要使用 Tableau Agent 的所有工作簿具有“AI 访问”和“完整数据查询”权限能力。“完整数据查询”权限可确保智能体能够访问运行所需的基础数据。有关详细信息，请参见[“权限”](https://help.tableau.com/current/online/zh-cn/permissions.htm#DashboardAgent)。
    - Tableau Prep 中的 Tableau Agent：建议清理和转换数据的步骤：使用户能够使用 Tableau Agent 帮助他们清理数据、创建计算字段和构建流程。Tableau Cloud 的 Tableau Prep Web 制作和 Tableau Prep Builder（版本 2025.2 及更高版本）中提供了此功能。有关 Tableau Prep 中的 Tableau Agent 的详细信息，请参见[使用 Tableau Agent 构建 Tableau Prep 流程](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm)。
5. 导航到 Tableau 工作簿、仪表板或 Tableau Prep 流程并选择 Tableau Agent ![Tableau Agent 图标。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_desktop_agent_icon.png) 图标，打开 Tableau Agent 窗格并键入请求。在 Tableau Prep Builder 中，用户必须登录到启用了 Tableau 中的 AI 的 Cloud 站点才能看到该图标。

**重要信息**：若要在试用期结束后在生产站点中使用 Tableau 中的 AI，您需要购买 Tableau Cloud+ 或 Tableau+，连接到已设置 Einstein 生成式 AI 的 Salesforce 组织，并完成本主题上文描述的配置步骤。

## 在现有站点上试用 Tableau Agent

您可以使用 Try AI 站点设置在现有 Tableau 站点上试用 Pulse 中的 Tableau Agent。此免费试用期为 60 天，仅限于 Pulse 中的 Tableau Agent。若要详细了解，请参见[试用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/tableau_gai_trial.htm)。Pulse 中的 Tableau Agent 以前称为增强型问答 (Discover)。

> [!TIP]
> 
> **提示：**针对现有 Tableau 站点的 Try AI 不提供对用于 Web 制作的 Tableau Agent 或仪表板的访问权限。若要试用其他 Tableau 中的 AI 功能，您必须注册 Tableau Cloud 新站点试用版。有关详细信息，请参见[使用 Tableau Cloud 新站点试用版启用 Tableau 中的 AI](#GenAI_trial)。

如果您没有 Tableau+，但拥有现有 Tableau Cloud 站点，您可以使用“Try AI”站点设置试用 Tableau Agent。

您可以尝试以下 Tableau 中的 AI 功能：

- Pulse 中的 Tableau Agent
- Tableau Prep 中的 Tableau Agent（版本 2026.3.1 及更高版本）

此免费试用期为 60 天，仅限于这些 Tableau Agent 功能。Pulse 中的 Tableau Agent 以前称为增强型问答 (Discover)。若要详细了解，请参见[试用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/tableau_gai_trial.htm)。有关 Tableau Prep 中的 Tableau Agent 的详细信息，请参见[免费试用 Prep 中的 Tableau Agent](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm#try-tableau-agent-in-prep-for-free)。

### 开始试用

**注意**：在开始试用 Tableau Pulse 之前，请确保您的站点上已设置该功能。若要了解如何启用 Tableau Pulse，请参见[“为 Tableau Pulse 设置站点”](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm)。

试用开始后无法暂停。开始试用会自动为您的站点启用 Pulse 中的 Tableau Agent 和 Tableau Prep 中的 Tableau Agent。开始试用后，您可以关闭个别功能。但试用期仍将持续完整的 60 天。

1. 在 Tableau Cloud 导航窗格上，选择“设置”。
2. 在“Tableau 中的 AI”\>“Try AI”下，选择“开始免费试用”。
3. 在设置页面的顶部，选择“保存”。
    
    ![用于免费试用 AI 的 Tableau 中的 AI 站点设置。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

试用版不需要进一步的配置。Tableau 中的 AI 由 Salesforce 中的 Einstein 生成式 AI 提供支持，但您无需在试用期间将 Tableau 站点连接到 Salesforce。试用版会自动连接到共享的 Salesforce 组织。

### 将试用限制为特定用户

默认情况下，Tableau Pulse 和 Tableau Prep 中的 Tableau Agent 可供您站点上的所有用户使用。如果您只希望一部分用户能够测试 Tableau Prep 中的 Tableau Agent，您可以将访问权限限制在特定用户组。

1. 在 Tableau Cloud 导航窗格上，选择“设置”。
2. 在“Tableau 中的 AI”\>“按功能划分的 AI 设置”下，针对您的功能选择“操作”(...) 菜单。
3. 选择“用户访问权限”。
4. 选择要仅允许其访问的用户组，然后选择“应用”。
    
    ![“选择用户组”对话框。](/tableau/current/zh-cn/online/zh-cn/Img/tab_gai_site_setting_select_user_groups.png)
5. 在设置页面的顶部，选择**“保存”**。