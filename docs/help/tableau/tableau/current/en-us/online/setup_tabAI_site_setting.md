---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6132ae54aeb79d846715f95f9ccbf593dc604e59d01e3982118bec3ae9f59990
title: Turn on AI in Tableau for your Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3030152e2176c3949594ce755c983c300f0b0e2870780a41452ebbfadbc8455
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Turn On AI in Your Tableau Cloud Site

AI in Tableau brings trusted generative AI capabilities to the entire Tableau platform. AI in Tableau can enhance your data analysis by suggesting steps to help you clean your data in Tableau Prep flows, creating calculations for Tableau Prep flows or when building a viz, recommending insightful questions to explore your data, summarizing key metrics, creating compelling visualizations directly from your data sets, and helping you explore and gather insights in dashboards. With Tableau Studio, you can also use Tableau Agent in a chat-first authoring experience in Tableau Desktop.

AI in Tableau is powered by generative AI and inherits the [Einstein Trust Layer](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm) and security controls. To learn more about AI in Tableau, see [AI in Tableau](https://help.tableau.com/current/tableau/en-us/about_tableau_gai.htm). For general information about Einstein Generative AI, see [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) in the Salesforce help.

This topic includes procedures for four different scenarios and walks you through the steps necessary to configure AI for use in Tableau Cloud in each of those scenarios. The steps you follow depend on what you are trying to do:

- **Try AI for free**: If you are an existing Tableau Cloud customer, but don’t have Tableau+, you can start a 60-day trial of select Tableau Agent features. For more information, see [Try Tableau Agent on an existing site](#Try-AI-Discover).
- **Trial customers:** If you are trying AI in Tableau with a trial, go to the instruction later in this topic: [Turn on AI in Tableau with a Tableau Cloud new site trial](#GenAI_trial).
- **Tableau Pulse customers:** Tableau Cloud administrators can turn on insight summaries and better semantic matching for Ask Q&A in Tableau Pulse. For details, see [AI in Tableau for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Tableau Cloud+ and Tableau+ customers:** Tableau Cloud+ and Tableau+ customers can configure Tableau Agent in Pulse, as well as other generative AI and Tableau Agent features. These features require additional configuration steps in Salesforce and are described in [Configure Tableau Cloud sites for AI](#GenAI_config_SF_Tab).

**Accessing Tableau Agent in other applications**

- **Tableau Desktop** (version 2025.1 and later): Users who are signed into a Tableau Cloud site with Tableau Cloud+ or Tableau+ with AI enabled will be able to access Tableau Agent and configure settings for Tableau Agent in Dashboards (version 2026.2.4 and later). For more details, see [Build Views and Explore Data with Tableau Agent](https://help.tableau.com/current/pro/desktop/en-us/desktop_einstein.htm) in the Tableau Desktop and Web Authoring Help.
- **Tableau Studio** (Tableau Agent in Authoring for Tableau Desktop version 2026.3.1 and later): Users with Creator or higher site permissions who are signed into a Tableau Cloud site with Tableau Cloud+, Tableau+, or a Tableau Cloud new site trial can use Tableau Agent in Tableau Studio. Describe what you want in natural language, and Tableau Agent builds and refines visualizations and calculations, and uses Skills for specialized tasks such as reviewing workbooks. For more details, see [Use Tableau Agent for Tableau Studio.](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm)
- **Tableau Prep** (version 2025.2 and later): Users who are signed into a Tableau Cloud site with Tableau Cloud+ or Tableau+ with AI enabled will be able to access Tableau Agent in Tableau Prep Builder and in Tableau Cloud for Tableau Prep web authoring to help clean and transform your data. For more details about this feature, see [Build Tableau Prep flows with Tableau Agent](https://help.tableau.com/current/prep/en-us/prep_einstein.htm) in the Tableau Prep help.
- **Tableau Server** (version 2025.3 and later): Use Tableau Agent when you connect to Tableau Server with AI enabled. For more information about using Tableau Agent with Tableau Server, see [Turn on AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

## Prerequisites for Enabling AI in Tableau Cloud

**Note**: AI in Tableau is not available for Government Cloud users.

Tableau Cloud customers have a few options for configuring generative AI in their sites. The necessary steps depend on what features you have access to and want to use.

- Tableau Pulse features such as insight summaries and better semantic matching for Ask Q&A, need to be turned on in Tableau Cloud site settings, but don't require you to log into a Salesforce org.
- Tableau Agent in Pulse must be turned on in Tableau Cloud site settings, and also requires a connection to a Salesforce org. For more information, see [Configure Tableau Cloud sites for AI](#GenAI_config_SF_Tab) and [AI in Tableau for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#tableau-ai).
- To use Tableau Agent in Tableau Studio, you must have Tableau Cloud+, Tableau+, or a Tableau Cloud new site trial, and Creator or higher site permissions. Turn on Tableau Agent in Tableau Cloud site settings. If you don’t connect a custom Salesforce org, Tableau Agent connects to a shared, secure Salesforce org that has the Einstein Trust Layer and generative AI already enabled, so you don’t need to configure your own Salesforce org or Data Cloud instance. If you connect a configured Salesforce org, follow the instructions in Configure Tableau Cloud sites for AI. For more information, see [Use Tableau Agent for Tableau Studio.](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm)
- To use generative AI with other features such as Tableau Cloud web authoring, Tableau Prep, and Tableau Catalog you must have Tableau Cloud+ or Tableau+, and configuration is required in both Tableau and in Salesforce. For instructions, see [Configure Tableau Cloud sites for AI](#GenAI_config_SF_Tab). To turn on AI in Tableau for these features, you'll need the following:
    
    - A Tableau Cloud site with Tableau Cloud+ or Tableau+. For more information, see [About Tableau Cloud+ Edition](https://help.tableau.com/current/online/en-us/to_tab_cloud_plus_features.htm) or [About Tableau+](https://help.tableau.com/current/online/en-us/to_tab_plus_features.htm)
    - A Salesforce org that has Einstein generative AI set up. When you purchase Tableau Cloud+ or Tableau+ a Salesforce org is provisioned for you if you don't already have one, but you'll need to configure it for Einstein generative AI. The instructions below walk you through this.
    - A Data Cloud instance. When you purchase Tableau Cloud+ Tableau+ a Data Cloud instance is provided if you do not already have one.
    - The proper permissions and credentials for Tableau and Salesforce. These are explained below.
    
    For complete instructions go to [Configure Tableau Cloud sites for AI](#GenAI_config_SF_Tab) below.

### Permissions and credentials to connect Tableau and Salesforce

To connect your Salesforce Org to your Tableau Site, you'll need user credentials with the following roles and permissions:

- **Tableau**: _Tableau Cloud Site Administrator (Explorer or Creator)_ role. For more information about setting this site role and its permissions, see [Set Users' Site Roles](https://help.tableau.com/current/online/en-us/users_site_roles.htm).
- **Salesforce**: _Customize Application Profile_ permission. For more information about this permission, see [User capabilities with 'Customize Application' Profile permission](https://help.salesforce.com/s/articleView?id=000386451&type=1) in the Salesforce help.
    
    If you get an error "API\_CURRENTLY\_DISABLED: API is disabled for this User" when trying to connect to your Salesforce org, check the user profile under System > System Permissions and make sure that the API Enabled check box is selected.

**Note**: When the Salesforce Org is provisioned for Tableau Cloud+ or Tableau+ customers, the admin user that is created should already have the Customize Application permission assigned. For more information about this permission, see [Custom Permissions](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5), and [Grant Permissions on Custom Settings](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) in the Salesforce help.

To take full advantage of generative AI in Tableau, you must make configuration changes in both Salesforce and your Tableau Cloud site. This is a multi-step process and the following procedures describe how to do this. These options are available to Tableau+ customers.

Briefly, the configuration includes two main parts, setting up Einstein generative AI in Salesforce, and then setting it up in your Tableau Cloud site.

**Note**: If you have an existing instance of Salesforce with Tableau+, you'll need to work with your Salesforce Admin to ensure proper configuration of the Salesforce org. After the Salesforce admin has completed configuration of the Salesforce org, they can provide a set of credentials for a Salesforce user with the required permissions to the Tableau admin. The Tableau admin can then use those credentials to enable the connection for AI in Tableau and that Salesforce org.

Here is an outline of these steps, followed by detailed instructions:

- Set up Einstein generative AI in Salesforce:
    
    [Step 1: Activate your Salesforce Org](#GenAI_activate_SForg).
    
    [Step 2: Set up a Data Cloud Architect User](#setup_dc_permissions).
    
    [Step 3: Turn on Data Cloud](#GenAI_enable_DC).
    
    [Step 4: Configure your Salesforce org](#configure_SF_org).

- [Configure AI in Tableau](#GenAI_config_Tab)

### Set up Einstein generative AI in Salesforce

To set up Einstein generative AI for your Salesforce org, complete the following steps.

#### Step 1: Activate your Salesforce Org

After your purchase is completed, Salesforce will email an invitation to activate your new Salesforce Org if you do not already have one. Your activation will provision your Salesforce Org and finalize the creation of your Salesforce Org User.

**Note**: If you provided an existing Salesforce Org, work with your Salesforce Admin to turn on Data Cloud and Einstein generative AI. If your org is configured as a Data Cloud One Companion, you'll need to perform the Setup Generative AI steps in the home org it is connected to. For more information, see the [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) content in the Salesforce help.

#### Step 2: Set up a Data Cloud Architect User

To turn on Data Cloud, you need to have the Data Cloud Architect permission set. If you don't see Data Cloud Setup in your setup menu, complete the steps in this section. Otherwise, proceed to the next section to turn on Data Cloud.

For more information about Data Cloud permission sets, see [Data 360 Standard Permissions Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) in the Salesforce help.

![The Salesforce setup menu.](/tableau/current/en-us/online/en-us/Img/tab_gai_data_cloud_setup2.png)

##### Add the Data Cloud Architect permission set to a user

1. In the top right corner, select the Setup![Salesforce setup gear icon](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_icon_19x20.png) icon.
2. Select Setup from the drop-down menu.
    
    ![The Salesforce setup menu option.](/tableau/current/en-us/online/en-us/Img/tab_gai_data_cloud_setup3.png)
3. In the Quick Find box, type Users, then select **Users** from the results.
    
    ![The Users setup menu](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_users.png)
4. On the Users page, select the user who should have Data Cloud permissions. Click on the User name, Alias, or Username to open and edit the user profile.
    
    ![Admin Users list page in Salesforce.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_user_list.png)
5. To view the permission sets assigned to the user, on the User profile page, hover over Permission Set assignments, then select Edit Assignments. If the user is already assigned the Data Cloud Architect or Data Cloud Marketing Admin permission set, it would be shown in the first 5 permission sets.
    
    ![](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_user_permissions.png)
6. In the Permission Sets page, select the Data Cloud Architect permission in the Available Permission Sets then select the Add arrow to add it to the Enabled Permissions Sets. Then select Save.
    
    ![The Permissions Sets page in Salesforce.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_add_permissions.png)

You should now see Data Cloud Setup in the Setup menu.

![Salesforce Setup menu with Data Cloud Setup menu option highlighted](/tableau/current/en-us/online/en-us/Img/tab_gai_data_cloud_setup.png)

#### Step 3: Turn on Data Cloud

Enable Data Cloud in your provisioned Salesforce org. Users must have the Data Cloud Architect permission set assigned to enable Data Cloud. For more information about setting up Data Cloud in Salesforce, see [Set up and Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) in the Salesforce help.

1. Log in to your Salesforce org in Salesforce.
2. In the top right corner, select the Setup![Salesforce setup gear icon](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_icon.png) icon.
3. Select Data Cloud Setup from the drop-down menu. If you don’t see this option, your users might not have Data Cloud permissions set up. If this is the case, follow the steps in [Step 2: Set up a Data Cloud Architect User](#setup_dc_permissions).
    
    ![Salesforce Setup menu with Data Cloud Setup menu option highlighted](/tableau/current/en-us/online/en-us/Img/tab_gai_data_cloud_setup.png)
4. On the Data Cloud Setup page, in the bottom left hand corner, select Get Started to begin provisioning your org’s Data Cloud.  This may take a few minutes.
    
    ![Data Cloud Setup page in Salesforce org.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_datacloud.png)

The process runs automatically. Once complete your page will look similar to the page below.

![The Welcome to Data Cloud screen once initial setup is complete.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_datacloud2.png)

#### Step 4: Configure your Salesforce org

Set up your Salesforce org to turn on Einstein generative AI. Data Cloud setup must be complete before you can turn on the Einstein Trust Layer, set up data masking and turn on Einstein generative AI data collection and storage.

You'll need to do the following:

- Turn on Einstein Generative AI to sync Einstein and Data Cloud and use generative AI features.
- Set up Einstein Trust and optionally set up data masking for Personally Identifying Information (PII).
- (optional) Turn on Einstein data collection and storage to store your Einstein generative AI audit and feedback data in Data Cloud.

For more information, see [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) in the Salesforce help.

##### Turn on Einstein

1. In your Salesforce Org, if you aren't already in the Setup pages, select the Setup![Salesforce setup gear icon](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_icon.png) icon in the top right corner of the page. Then select Setup from the drop-down menu.
2. In the Setup Quick Find box, type Einstein Setup, then select Einstein Setup from the results.
    
    ![](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_einstein.png)
3. Enable Turn on Einstein.

![Einstein Setup dialog with options to enable Einstein generative AI, Trust and Auditing](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_einstein_setup.png)

##### Set up the Einstein Trust Layer

The Einstein Trust Layer identifies and masks sensitive information in the prompts before sending them to the large language model (LLM). The Einstein Trust Layer uses data masking to protect sensitive data such as personally identifiable information (PII) from being exposed to external LLMs. Complete this step to build trust in your generative AI and personalize data privacy controls that are integrated into the end-user experience.

Tableau Agent in Viz Authoring with Tableau Studio and Tableau Agent in Dashboards use Anthropic models on AWS Bedrock, through the Einstein LLM Gateway. To accurately generate visualizations, calculations, and dashboard insights, Tableau Agent requires access to unmasked schema metadata, filter values, and data samples (such as up to 1,000 unique values per field during data indexing).

You can turn on Large Language Model Data Masking but it can reduce the accuracy and usefulness of Tableau Agent responses because masked entity names, filter values, and numeric identifiers are hidden from the model during query and calculation generation. Turning on data masking also adds processing latency and limits models to a 65,536-token context window, and does not mask PII contained in dashboard images. For more information, see [Data Masking and Privacy in Tableau Agent](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#data-masking-and-privacy-in-tableau-agent) and [The Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) and [Data Masking Limitations in Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_trust_data_masking.htm&type=5) in the Salesforce help.

**Note**: Data Cloud setup must be complete before you can turn on the Einstein Trust Layer and configure data masking.

1. In the Einstein Setup page, in the Configure Einstein Trust Layer Settings section, select Go to Einstein Trust Layer.
2. (optional) In the Einstein Trust Layer page, turn on Large Language Model Data Masking and set the PII masking options for your organization.
    
    ![Einstin Trust Layer and PII masking settings page.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_trust_pii_2.png "Einstein Trust Layer PII masking settings.")

##### Turn on Einstein Generative AI data collection and storage

Track the use of generative AI in your Salesforce org and ensure that AI usage complies with your security, privacy, regulatory, and AI governance policies. This feature may consume Data Cloud credits. For more information see [AI in Tableau Usage](https://help.tableau.com/current/tableau/en-us/tableau_gai_usage.htm).

**Note**: Data Cloud setup must be complete before you can turn on Einstein generative AI data collection and storage.

1. In the Setup Quick Find box, type Einstein Audit, then select Einstein Audit, Analytics, and Monitoring Setup from the results.
    
    ![Salesforce Org Setup quick find box searching for Einstein feedback page.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_feedback.png)
2. In the Einstein Audit, Analytics, and Monitoring Setup page, turn on Audit and Feedback. It can take a few hours before Einstein Generative AI audit data is available in Data Cloud.
    
    ![Einstein Feedback page in the Salesforce Org.](/tableau/current/en-us/online/en-us/Img/tab_gai_sf_setup_feedback2.png)

### Configure AI in Tableau

Turn on generative AI functionality for specific features in Tableau Cloud by following the procedures below. For some features, you can choose to turn it on for a single group of users or for all users on your site. For more information, see [Turn on AI in Tableau for users in a group](#AI_user_groups).

**Note:** This feature uses generative AI, which is built on the Einstein Trust Layer. Your data stays safe and secure through data and privacy controls that are seamlessly integrated into the user experience. For more information, see [Einstein Trust Layer](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm).

1. Sign in to Tableau Cloud as a site administrator.
2. On the site where you want to turn on generative AI features, select Settings.
3. (Optional) In the AI Setting by Feature section, select the Actions ![Actions menu.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_actions_menu_24x13.png)menu, and select Turn On next to Tableau Pulse: Summarizes key metric insights and Tableau Pulse: Gets better semantic matches on insights in any languages when asking questions. These capabilities don't require a Salesforce org.
4. Connect your Salesforce org to Tableau. This completes the one-time OAuth 2.0 authorization flow to establish trust between your Tableau Cloud site and your Salesforce org.
    
    - **Standard login**: On the Login|Salesforce page, sign in with your Salesforce admin credentials.
    - **SSO or custom My Domain login**: If your org uses Single Sign-On (SSO) or restricts logins to a custom domain, select Use Custom Domain on the Salesforce login screen, enter your org's My Domain URL, and authenticate through your identity provider.
        
        The Salesforce user account you authenticate with must have the Customize Application profile permission (see [User capabilities with 'Customize Application' Profile permission](https://help.salesforce.com/s/articleView?id=000386451&type=1) in the Salesforce help) and your Salesforce org must have Einstein generative AI turned on.
        
        **About authentication and security**:
        
        - **One-time trust setup**: Tableau uses this initial OAuth 2.0 Web Server Flow with Proof Key for Code for Exchange (PKCE ) via Tableau’s global Salesforce Connected App to establish initial trust. After setup completes, Tableau and Salesforce communicate directly via secure service-to-service authentication rather than relying on your ongoing user session or credentials.
        - **Custom External Client Apps (ECA)**: If your organization's security policies prohibit global connected apps and require you to manage your own Salesforce External Client App or Connected App, configure a site-level custom OAuth client before connecting. For more information, see [Salesforce external client app](https://help.tableau.com/current/server/en-us/config_oauth_sfdc.htm#salesforce-external-client-app-recommended).
        
        ![Salesforce login page with fields for username and password and a blue Log In button.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_login_sf.png)
    - On the Allow Access page, select Allow.
    - After successfully connecting to your Salesforce org, you can also edit, test, or delete your connection as needed.
        
        ![AI in Tableau site setting showing the Connect section.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. For each AI in Tableau feature that you want to turn on, select the Actions ![Actions menu](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_actions_menu.png)menu , then select Turn On. Select from the following features:
    
    - Tableau Agent in Pulse: Uncover deeper insights with conversational analytics: Enable users to explore groups of metrics using Tableau Agent in Pulse. Tableau Agent in Pulse uses statistical algorithms to examine grouped metrics and surface insights that are relevant, interesting, and worth investigating. For more information about this feature, see [Turn on Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Note:** Enhanced Q&A (Discover) has been renamed to Tableau Agent in Pulse. The functionality remains the same. Only the name has changed.
    - Tableau Agent in Authoring: Builds visualizations or completes tasks for you using a conversational UI: Enable users to create visualizations and create and understand calculations with the assistance of Tableau Agent in Tableau Cloud web authoring and in Tableau Desktop (version 2025.1 and later). For more information about Tableau Agent, see [Explore Your Data with Tableau Agent](https://help.tableau.com/current/online/en-us/web_author_einstein.htm).
    - Tableau Agent in Dashboards: Delivers Dashboard summaries and insights and lets users ask questions about their data using natural language: Enable dashboard consumers to quickly get an overview or insights about their dashboards as well as query the underlying data source to ask questions about their data. Dashboard authors can control access to these capabilities as well as configure which worksheets and insights to include. For more information, see [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm).
        
        **Note**: Tableau Agent in Dashboards requires users to have the AI Access and Full Data Query permission capability on all workbooks where they want to use Tableau Agent. The Full Data Query permission ensures the agent has access to the underlying data needed to function. As an administrator you can also configure an option to let users request access permissions directly in Tableau Agent. For more information, see [Let users request permissions to access Tableau Agent in Dashboards](#request_permissions) and [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm#DashboardAgent).
    - Tableau Agent in Tableau Prep: Suggests steps to clean and transform your data: Enable users to clean their data, create calculated fields, and build flows with the help of Tableau Agent. This feature is available in Tableau Prep web authoring in Tableau Cloud and in Tableau Prep Builder (version 2025.2 and later). For more information about Tableau Agent in Tableau Prep, see [Build Tableau Prep flows with Tableau Agent](https://help.tableau.com/current/prep/en-us/prep_einstein.htm).
    - Tableau Agent in Tableau Catalog: Drafts asset descriptions: Enable users to automatically generate descriptions for data sources, workbooks, and tables. For more information about generative AI in Tableau Catalog, see [Manage Web Content](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm).
    - Tableau Knowledge: Manage and optimize business knowledge to improve AI Agent accuracy: Use Tableau Knowledge to create connected knowledge graphs that combine trusted Tableau Cloud content (workbooks, data sources, sheets) with organizational context and business preferences. For more information, see About Tableau Knowledge.
        
        ![AI in Tableau Site Setting section showing the list of avaialble AI features.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_agent_264.1.png)

#### Turn on AI in Tableau for users in a group

You can turn on AI in Tableau features for either a single group or for all users on your site. Currently this option is available for Tableau Agent in Pulse (selected features), Tableau Agent in Authoring, and Tableau Agent in Tableau Prep features. To learn how to create a group for users for these AI in Tableau features, see [Create a Group and Add Users to It](https://help.tableau.com/current/online/en-us/to_add_users_groups.htm).

1. Under AI in Tableau, select the Actions ![Actions menu.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_actions_menu_24x13.png)menu for the feature where you want to set group access.
2. If the feature isn't turned on, select Turn On.
3. Select the Actions ![Actions menu.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_actions_menu_24x13.png)menu again, then select Select User Group.
    
    ![Select User Group Actions menu.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_actions_group_menu.png)
4. In the Select User Group dialog, select a single group, then click Apply. Only users in this group will be able to access Tableau Agent for the selected feature area. All other users might be able to click the Tableau Agent icon, but will get a permissions error.
    
    ![Select User Group dialog.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_select_user_groups.png)
5. Click Save at the top of the page to save your Site Settings.

#### Let users request permissions to access Tableau Agent in Dashboards

To use Tableau Agent in Dashboards, users must have both the AI Access and Full Data Query permissions granted on the workbook. You can allow users who open Tableau Agent without these permissions to request them directly from the dashboard view. When enabled, the user will see an option to Request Access when they open Tableau Agent in a dashboard. An access request email is sent to the content owner or project owner who can then grant them the necessary permissions.

1. Sign in to your Tableau Cloud site as a site administrator.
2. In the navigation pane, click Settings.
3. On the General tab, scroll to the Request Access for AI Features section.
4. Select the check box for Let users request AI Access & Full Data Query permissions.
    
    ![Site Setting dialog to enable the Request Access for AI Features option.](/tableau/current/en-us/online/en-us/Img/tab_gai_dashboard_site_settings_request_access.png)
5. At the top or bottom of the Settings page, click Save.

Tableau Agent in Tableau Studio builds visualizations, troubleshoots calculations, and runs analytics workflows through natural conversation. It enables users to create and refine visualizations, write and debug calculations, and complete specialized tasks with Skills, such as reviewing workbooks before publishing, in Tableau Studio (Tableau Desktop version 2026.3.1 and later). Users need Creator or higher site permissions. If you don’t connect a custom Salesforce org, Tableau Agent in Tableau Studio connects to a shared, secure Salesforce org that has the Einstein Trust Layer enabled. For more information, see [Use Tableau Agent for Tableau Studio.](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm)

1. Sign in to Tableau Cloud as a site administrator.
2. On the site where you want to turn on generative AI features, select Settings.
3. In the AI Setting by Feature section, select the Actions menu, and select Turn On next to Tableau Agent in Authoring: Builds visualizations or completes tasks for users using Tableau Desktop with Tableau Studio (version 2026.3.1 and later).  
      
    ![](/tableau/current/en-us/online/en-us/Img/studio_cloudAITurnon.png)

## Turn on AI in Tableau with a Tableau Cloud new site trial

You can test AI in Tableau on a new Tableau site by signing up for a free trial of Tableau Cloud. To get started with the trial, [fill out the sign up form](https://www.tableau.com/products/trial), or contact your account executive. After you sign up, you’ll receive access to your new Tableau Cloud site.

As a trial user, most of the configuration is taken care of for you. While requests are free with the trial, limits may apply to the number of requests you can make per hour.

The Tableau Cloud new site trial includes the following AI in Tableau features.

- Tableau Agent in Pulse. Tableau Pulse insight summaries and Tableau Pulse semantic matching when asking questions don’t require Tableau+, so you don’t need a trial site to turn on those features.
- Tableau Agent features in web authoring, Tableau Desktop (version 2025.1 and later), and Tableau Prep Builder (version 2025.2 and later).
- Tableau Agent in Dashboards.
- Tableau Studio

The following features and options are not available when using the trial experience:

- Tableau Agent in Tableau Catalog
- Tableau Knowledge
- Customized data masking
- Audit trail in Data Cloud

> [!TIP]
> 
> You can't add a trial of all AI in Tableau features to an existing Tableau site. However, you can try Tableau Agent in Pulse on an existing site. For more information, see [Try Tableau Agent on an existing site](#Try-AI-Discover).

To start using AI in Tableau for Pulse, web authoring and dashboards, complete the following steps:

1. Sign into your trial Tableau Cloud Site as a site administrator.
2. Select Settings.
3. In the AI in Tableau section, AI Settings by Feature, select the Actions ![Actions menu](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_actions_menu.png)menu , then select Turn On.
    
    **Note**: For some features, you can choose to turn it on for a single group of users or for all users on your site. For more information, see [Turn on AI in Tableau for users in a group](#AI_user_groups).
    
    ![The AI in Tableau site settings page where you can turn on AI features for your trial site.](/tableau/current/en-us/online/en-us/Img/tab_gai_admin_trials_264.1.png)
4. Select from the following features:
    
    - Tableau Pulse Insight Summaries: Summarizes key insights for the metrics that users follow: Enable users to see their personalized insights summaries and get a quick overview of important changes to their metrics. For more information about generative AI in Tableau Pulse, see [AI in Tableau for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Tableau Pulse Semantic Matching: Gets better matches on insights in any language for Ask Q&A: Enable users to get the best semantic results when using Ask Q&A to explore a single metric, in any language. For more information about this feature, see [Turn on better semantic matches for Ask Q&A in Tableau](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent in Pulse: Uncover deeper insights with conversational analytics: Enable users to explore groups of metrics using Tableau Agent in Pulse and surface insights that are relevant, interesting, and worth investigating. For more information about this feature, see [Turn on Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent in Authoring: Builds visualizations or completes tasks for you using a conversational UI: Enable users to create visualizations and create and understand calculations with the assistance of Tableau Agent. For more information about Tableau Agent in Tableau Cloud web authoring, see [Explore Your Data with Tableau Agent](https://help.tableau.com/current/online/en-us/web_author_einstein.htm).
    - Tableau Agent in Dashboards: Delivers dashboard summaries and insights and lets users ask questions about their data using natural language: Enable dashboard consumers to quickly get an overview or insights about their dashboards as well as query the underlying data source to ask questions about their data. Dashboard authors can control access to these capabilities as well as configure which worksheets and insights to include. For more information, see [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/en-us/dashboard_narratives_overview.htm). You must first opt in to turn on this feature.
        
        **Note**: Tableau Agent in Dashboards requires users to have the AI Access and Full Data Query permission capability on all workbooks where they want to use Tableau Agent. The Full Data Query permission ensures the agent has access to the underlying data needed to function. For more information, see [Permissions](https://help.tableau.com/current/online/en-us/permissions.htm#DashboardAgent).
    - Tableau Agent in Tableau Prep: Suggests steps to clean and transform your data: Enables users to use Tableau Agent to help them clean their data, create calculated fields, and build flows. This feature is available in Tableau Prep web authoring in Tableau Cloud and in Tableau Prep Builder (version 2025.2 and later). For more information about Tableau Agent in Tableau Prep, see [Build Tableau Prep flows with Tableau Agent](https://help.tableau.com/current/prep/en-us/prep_einstein.htm).
5. Navigate to a Tableau workbook, dashboard, or Tableau Prep flow and select the Tableau Agent ![Tableu Agent icon.](/tableau/current/en-us/online/en-us/Img/tab_gai_desktop_agent_icon.png) icon to open the Tableau Agent pane and type a request. In Tableau Prep Builder, users must be signed into the Cloud site with AI in Tableau turned on to see the icon.

**Important**: To use AI in Tableau in your production site after your trial expires, you'll need to purchase Tableau Cloud+ or Tableau+, connect to a Salesforce org that has Einstein generative AI set up, and complete the configuration steps described above in this topic.

To start using AI in Tableau with Tableau Studio, complete the following steps:

1. Sign into your trial Tableau Cloud Site as a site administrator.
2. Select Settings.

1. In the AI in Tableau section, AI Settings by Feature, find Tableau Agent in Authoring using Tableau Desktop with Studio and select Turn On.

  
![](/tableau/current/en-us/online/en-us/Img/studio_turnonAItrial.png)  

## Try Tableau Agent on an existing site

You can try Tableau Agent in Pulse on your existing Tableau site with the Try AI site setting. This free trial is 60 days and limited to only Tableau Agent in Pulse. To learn more, see [Try Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/tableau_gai_trial.htm). Tableau Agent in Pulse was formerly known as Enhanced Q&A (Discover).

> [!TIP]
> 
> Try AI for existing Tableau sites doesn’t provide access to Tableau Agent for web authoring or dashboards. To try other AI in Tableau features, you must sign up for a Tableau Cloud new site trial. For more information, see [Turn on AI in Tableau with a Tableau Cloud new site trial](#GenAI_trial).

If you don’t have Tableau+, but have an existing Tableau Cloud site, you can try Tableau Agent with the Try AI site setting.

You can try the following AI in Tableau features:

- Tableau Agent in Pulse
- Tableau Agent in Tableau Prep (version 2026.3.1 and later)

This free trial is 60 days and limited to only these Tableau Agent features. Tableau Agent in Pulse was formerly known as Enhanced Q&A (Discover). To learn more, see [Try Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/tableau_gai_trial.htm). For more information about Tableau Agent in Tableau Prep, see [Try Tableau Agent in Prep for free](https://help.tableau.com/current/prep/en-us/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Start your trial

**Note**: Before starting the trial for Tableau Pulse, make sure that it's already set up on your site. To learn how to turn on Tableau Pulse, see [Set Up Your Site for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm).

There’s no way to pause the trial after it starts. Starting the trial automatically turns on Tableau Agent in Pulse and Tableau Agent in Tableau Prep for your site. You can turn off individual features once you start the trial. But the trial will continue to run for the full 60-day duration.

1. On the Tableau Cloud navigation pane, select Settings.
2. Under AI in Tableau > Try AI, select Start Free Trial.
3. At the top of the settings page, select Save.
    
    ![AI in Tableau site setting for trying AI for free.](/tableau/current/en-us/online/en-us/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

There's no further configuration required for the trial. AI in Tableau is powered by Einstein generative AI in Salesforce, but you don’t need to connect your Tableau site to Salesforce for the duration of the trial. The trial automatically connects to a shared Salesforce org.

### Limit the trial to specific users

By default, Tableau Agent in Tableau Pulse and Tableau Prep is available for all users on your site. If you want only a subset of your users to be able to test Tableau Agent in Tableau Prep, you can limit access to specific user groups.

1. On the Tableau Cloud navigation pane, select Settings.
2. Under AI in Tableau > AI Settings by Feature, select the Actions (...) menu for your feature.
3. Select User Access.
4. Select the user groups to limit access to, then select Apply.
    
    ![Select User Group dialog.](/tableau/current/en-us/online/en-us/Img/tab_gai_site_setting_select_user_groups.png)
5. At the top of the settings page, select **Save**.