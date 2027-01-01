---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c62ea6d3a2908ca33f9a90e224c77398aefb04b41bec2a39560edaf9f7a51b91
title: Action Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/the_action_launcher_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd553e78ccc298fed048914375c0496f12f31ab0e21b751e3e57d7ccb27ba3be
description: Add actions in the Action Launcher Lightning web component so that your users can search for and launch an action easily. Action Launcher helps your users to resolve customer requests and issues quickly and deliver better customer service. For example, users can initiate a fee-reversal flow or launch a service-order action from Action Launcher.
products:
  - Manufacturing
release: "264"
---
# Action Launcher

Add actions in the Action Launcher Lightning web component so that your users can search for and launch an action easily. Action Launcher helps your users to resolve customer requests and issues quickly and deliver better customer service. For example, users can initiate a fee-reversal flow or launch a service-order action from Action Launcher.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

Companion org users can use the Data Cloud Action Launcher actions. To enable and access Data Cloud features from your companion org, see [Access Data Cloud One from a Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&type=5&language=en_US).

![The Action Launcher component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher.png)

You can launch these types of actions through Action Launcher:

- Active screen flows, field service mobile flows, and autolaunched flows
- Aura components
- Button- and link-based actions or WebLinks
- Flow orchestrations
- OmniScripts
- Quick actions

Here are a few points to remember about actions.

- Autolaunched flows don’t require user input.
- Action Launcher supports record-based OmniScripts that are created using Salesforce Omnistudio and file-based or out-of-the-box OmniScripts.

To associate actions with a record page, create an Action Launcher deployment.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_warning.png)

Warning This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

- **[Action Launcher Add-Ons and Permissions](https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&release=264.0.0&type=5)**  
    Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.
- **[Create an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    Create a deployment that includes the component settings for the Action Launcher component. The settings determine the actions, such as flows, flow orchestrations, Omniscripts, and quick actions, which users can initiate from the Action Launcher search results. The Action Launcher component includes RecordAction junction objects, which associate an action with the parent record.
- **[Create an Action Launcher Prompt Template](https://help.salesforce.com/s/articleView?id=ind.action_launcher_create_an_action_launcher_prompt_template.htm&release=264.0.0&type=5)**  
    Configure an Einstein prompt template to instruct the generative AI engine about how to derive the action's purpose from text, such as the case subject and description.
- **[Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&release=264.0.0&type=5)**  
    Make the Action Launcher component available to your users by adding the component to the required Lightning record page and selecting a deployment or service catalog. Users can then search for and launch the actions included in the deployment or the service processes included in the service catalog.
- **[Use a Standard Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.use_ootb_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    Save the time and effort to configure Action Launcher for your contact center agents. The deployments come preconfigured with context objects, actions, and frequently used actions that you can easily modify to meet your business requirements.
- **[Integrate Service Processes with Action Launcher](https://help.salesforce.com/s/articleView?id=ind.integrate_service_catalog_with_action_launcher.htm&release=264.0.0&type=5)**  
    Help your contact center agents (CCAs) to search for and launch service processes instantly through Action Launcher. Service processes use OmniScripts and flows to provide a smooth and effortless customer service experience to CCAs.
- **[Provide Access to OmniScripts](https://help.salesforce.com/s/articleView?id=ind.provide_access_to_omniscripts.htm&release=264.0.0&type=5)**  
    Give standard users or contact center agents (CCA) access to OmniScripts so that the users can see OmniScripts in the Action Launcher search results.
- **[Recommended Actions Configuration](https://help.salesforce.com/s/articleView?id=ind.action_launcher_recommended_actions_configuration.htm&release=264.0.0&type=5)**  
    Action Launcher shows recommended actions based on semantic search or the meaning of search keywords. Recommended actions can also be based on context, deriving the appropriate purpose from record data, such as Case Subject and Description, or from customer conversation transcripts. To configure recommended actions, first set up the recommended actions admin settings. Next, you must create data streams to get actions and service processes from Salesforce objects, map these data streams to Data Model Objects (DMOs), and create search indexes for the DMOs.
- **[Launch Actions](https://help.salesforce.com/s/articleView?id=ind.launch_action_launcher.htm&release=264.0.0&type=5)**  
    Complete your work quickly by launching actions easily from the Action Launcher component.
- **[Launch Service Processes](https://help.salesforce.com/s/articleView?id=ind.launch_service_processes.htm&release=264.0.0&type=5)**  
    Efficiently assist customers by quickly launching service processes from Action Launcher.
- **[Methods for Using Recommended Actions](https://help.salesforce.com/s/articleView?id=ind.action_launcher_launch_recommended_actions.htm&release=264.0.0&type=5)**  
    Action Launcher can recommend the best suited actions to resolve your customer's issues and requests. Action Launcher finds recommended actions based on your search keywords or by analyzing your customer interaction through messaging session or voice call channels. It can also find recommended actions by analyzing record data like the case subject and description. Identify the appropriate recommended action from the search results, and launch it to resolve the issue or request.
- **[Configure Action Launcher in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.action_launcher_deployment_experience_cloud.htm&release=264.0.0&type=5)**  
    To help people launch actions through Action Launcher without logging in to Salesforce, add Action Launcher to your Experience Cloud site.
- **[Edit an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.edit_an_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    Modify the type of actions, the context, and the actions available for your users in a deployment.
- **[Delete an Action Launcher Deployment](https://help.salesforce.com/s/articleView?id=ind.delete_an_action_launcher_deployment.htm&release=264.0.0&type=5)**  
    Delete the deployments that are no longer required.

#### See Also

- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- [Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.customize_enterprise.htm&type=5&language=en_US)
- [WebLink](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_weblink.htm)
- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)
- [Flow Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_flow_orchestrator.htm&type=5&language=en_US)
- [_Lightning Flow for Service Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/salesforce_guided_engagement.htm)