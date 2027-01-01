---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eb7b0ab83d00e08fe0a6c7f9e25ca3caaa504eb09de7d74faa292891f61e2eb
title: Build a Help Agent in Minutes with Quick Service Agent Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_agent_quick_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_agent_quick_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c04a113d781f2ca3f59c6e99bca6842743b0ac930e980ed3644bbb451a5cf71e
description: In a few quick steps, build AI-powered service channels grounded in your knowledge base by using Quick Service Agent Configuration. Build a Help Agent to resolve customer issues. To provide 24/7 support and deflect cases, deploy the agent to your channels, including Voice, web chat, help portal, SMS, and WhatsApp.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Build a Help Agent in Minutes with Quick Service Agent Configuration

In a few quick steps, build AI-powered service channels grounded in your knowledge base by using Quick Service Agent Configuration. Build a Help Agent to resolve customer issues. To provide 24/7 support and deflect cases, deploy the agent to your channels, including Voice, web chat, help portal, SMS, and WhatsApp.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <strong>Einstein for Service</strong>, <strong>Agentforce for Service</strong>, and <strong>Agentforce 1</strong> editions. It also requires the Help Agent add-on license. These editions come with other required licenses to set up and use Quick Service Agent Configuration, such as the Data 360 license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d39111e79">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39111e82">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39111e79 ">To build and manage Service Agents</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39111e82 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39111e79 ">To build a Help Agent using Quick Service Agent Configuration</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d39111e82 ">
              <ul>
                <li>Manage AI Agents</li>

                <li>Data Cloud Architect permission set</li>

                <li>Quick Service Agent Configuration permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note To use Quick Service Agent Configuration in a sandbox, you must [manually set up Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US), and then assign the Data Cloud permission sets to users.

#### See Also

- [Let Users Build Help Agents](https://help.salesforce.com/s/articleView?id=service.help_agent_let_users_build.htm&release=264.0.0&type=5 "By default, only the Salesforce admin can build Help Agents. To let another user build Help Agents and have edit access to the Help Agents tab, assign the Help Agent Configuration permission set license and Quick Service Agent Configuration permission set.")
- [Considerations and Limitations for Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_considerations.htm&release=264.0.0&type=5 "Review these considerations and limitations before setting up, editing, or activating a Help Agent.")
- [What Are Data Libraries?](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&type=5&language=en_US)

## Prerequisites for Help Agent Setup

Before you can create a Help Agent, complete these steps.

[Turn on Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).

## Launch the Help Agent Salesforce Go Page

To create a Help Agent quickly, use the Salesforce Go page.

1. From Setup, in the Quick Find box, enter Salesforce Go, and then click **Salesforce Go**.
2. In the Search box, enter Help Agent, and then click **Help Agent**.
    
    The Help Agent Salesforce Go page appears.
    
    ![Help Agent page in Salesforce Go](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_get_started.png)
3. Click **Get Started**.

## Turn On Help Agent

In the previous section, you launched the Help Agent Salesforce Go page. Now, it’s time to turn on Help Agent. Turning on Help Agent not only enables users to build, manage, and use Help Agents, it also installs Resolution Analytics and adds the Help Agents tab to the Service Console.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important If you turned on Help Agent from the Help Agent Salesforce Go page before October 26, 2026, click **Try Again** on that page. This adds the new Help Agents tab, turns on and installs Resolution Analytics, and adds Help Agents tab to the Service Console if it’s not already there.

In the Turn On Help Agent section, click **Turn On**. This process completes the listed tasks and turns on the Agentforce Orchestrator.

![Turn on Help Agent section of the Help Agent page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_salesforce_go_page.png)

Conversation billing outcome data is stored in the default data space.

## (Optional) Prepare Salesforce Knowledge

In the previous section, you turned on Help Agent. Now it's time to prepare Salesforce Knowledge. Preparing Salesforce Knowledge articles stores and indexes your articles in Data Cloud so that Agentforce can retrieve them to ground the Help Agent’s responses. This section applies only if you want to ground your Help Agent’s responses in Salesforce Knowledge. Because indexing large knowledge bases can be time consuming, consider indexing your articles 24 hours before you start building the Help Agent. Starting this process early avoids potential delays. Otherwise, you need to wait for your knowledge articles to be indexed before you can preview your agent and use them as grounding.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important To index Salesforce Knowledge, turn on Knowledge in your org, with at least one published knowledge article. Indexing Salesforce Knowledge consumes Data 360 flex credits. For more information, see [How Agentforce Help Agent Is Billed](https://help.salesforce.com/s/articleView?id=experience.agentforce_self_service_billing_models.htm&language=en_US) and [Flex Credits Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&language=en_US).

1. In the Get Your Knowledge Ready section of the Help Agent Salesforce Go page, turn on **Prepare Salesforce Knowledge**.
    
    ![Help Agent Salesforce Go page shows Prepare Salesforce Knowledge toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_get_your_knowledge_ready.png)
2. Click **Prepare Knowledge**.
    
    Turning on this option stores and indexes knowledge articles in Data Cloud and creates a Help Agent Knowledge data library, called Sample Help Agent Knowledge Library.
3. If your knowledge base is large, you can then either wait for the indexing to complete or proceed with the rest of the setup and check the status later.

After indexing completes and your Help Agent is built, you can preview and test that your agent can answer questions grounded in your indexed Salesforce knowledge articles.

## Build the Help Agent and Add It to Channels

At this point, you’ve turned on Help Agent and might have also prepared Salesforce Knowledge. Now it’s time to build the Help Agent, ground it on knowledge, and add it to channels. Salesforce creates an Agentforce data library for each knowledge source that you add to the Help Agent. To enable the agent to quickly retrieve information from a library, Data Cloud indexes it. Indexing doesn't begin until after the knowledge content is ingested.

An [Agentforce data library](https://help.salesforce.com/s/articleView?id=ai.data_library_concept.htm&language=en_US) is how you configure trusted knowledge or files and expose them to an agentic experience. Data Cloud processes, indexes, stores, and retrieves knowledge or files for agentic queries.

1. In the Build a Help Agent step, click **Go**.
    
    Agentforce Studio opens.
    
    ![Get Started page for building a Help agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_guided_config_get_started.png)
2. Click **Get Started**.
3. In the Meet Your Agent page, enter the agent details.
    
    If you add multiple agents, provide them with unique names. The agent comes with a default greeting and instructions. Edit as needed.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)
    
    Important In the Agent Welcome Greeting field, include a message notifying customers that they're chatting with a virtual agent.
    
    ![Meet Your Agent page for adding Help agent details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_guided_config_meet_your_agent.png)
4. Click **Continue**.
    
    The Give Your Agent Context page appears.
    
    ![Give Your Agent Context page to upload knowledge source content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_guided_config_give_your_agent_context.png)
5. In the Give Your Agent Context page, optionally ground your agent’s responses by adding public-facing knowledge sources, such as FAQs or troubleshooting guides. Select one of these types of knowledge sources.
    1. To use your existing knowledge base available in Salesforce, select **Salesforce Knowledge**, select **I have read and agree to the terms**, and then click **Continue**.
        
        If Salesforce Knowledge is already turned on with published articles, you can select your existing data category groups. Any articles without a data category appear under an Uncategorized group. After you click **Continue**, all published articles are stored and indexed. Draft or archived articles are ignored.
        
        If Knowledge isn't already set up, this option isn't available. To set it up, click **Set Up Knowledge** and, to filter which articles are used for grounding, select the [data category groups](https://help.salesforce.com/s/articleView?id=service.category_whatis.htm&language=en_US&type=5).
        
        The status of Salesforce Knowledge appears in the upper-right corner of the Add to Channels page. In Progress means that Salesforce is indexing the Salesforce knowledge articles.
        
        ![The knowledge status appears in top right corner.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_preview_agent_channels.png)
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_warning.png)
        
        Warning Do not refresh the page. When you refresh the page, indexing continues in the background, but you can lose your unsaved agent changes.
    2. To add knowledge from files, select **Files**, click **Upload Files**, and then select one or more files.
        
        Salesforce adds these files to a new Agentforce data library. After the files are ready, select **I have read and agree to the terms**, and then click **Continue**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
        
        Note Uploading documents doesn't publish them to your public website. It strictly grounds the AI agent. Because the agent uses this data to generate answers for your customers, upload public-facing information only. Never upload internal compliance documents, sensitive architecture diagrams, or files containing personally identifiable information.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)
        
        Tip To update this library, run this setup flow again and add the latest files. The latest files overwrite the previous version.
    3. To add knowledge available in a website's webpage, select **Website Content**, enter the page URL, and then click **Sync**.
        
        The Help Agent is grounded in information available in the specified web page and up to 8 levels deep of linked pages, starting at the specified URL. If needed, you can enter multiple page URLs, one at a time. To capture changes to a webpage, changes sync every 24 hours.
    4. To add content from a connected app that you added to Salesforce, like Google Drive, click **Connected App**, click **Add Content**, expand the connected app, select a data model object (DMO), click **Use this Connector**, and then select the content.
        
        To change the DMO after you add it, click **Switch**. To disconnect the connected app, click the dropdown and select **Disconnect**.
        
        ![Connected App grounding source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_connected_app_source.png)
6. If you haven’t done so already, at the bottom of the Give Your Agent Context page, select **I have read and agree to the terms**, and then click **Continue**.
    
    We automatically activate the agent so you can add it to web chat. If needed, you can deactivate, edit, and customize the agent.
7. In the Add to Channels page, add your agent to channels.
    
    ![Add to Channels page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_guided_config_add_to_channels.png)
8. To add web chat to your website, in the Web Chat box:
    1. Click **Copy Code**.
        
        Salesforce automatically generates an asynchronous JavaScript code snippet for your site and new agent. Before copying it, enter the domain where you'll deploy the agent. The generated JavaScript runs only on that domain. If someone uses your snippet on an unauthorized domain, the agent won't activate. This protects your agent and your customers' data.
        
        ![Website and web chat details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_guided_config_add_chat_to_site.png)
    2. Enter the website domain where you want to offer the chat. For example, enter example.com.
    3. Select an escalation flow that’s used to escalate conversations in the web chat and, if configured, your help portal channels. Leaving this field blank triggers a default escalation flow.
        
        To see what Salesforce creates when you leave this field blank, see [Default Settings for Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_default_configuration.htm&release=264.0.0&type=5). For how escalation works after the conversation starts, see [Escalations from a Help Agent to Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5 "Customer conversations with the Help Agent can be escalated to a human service rep. By default, escalation is triggered when a customer explicitly requests to speak with a human or service rep.").
    4. Enter the escalation message to inform end users that their conversation is being transferred to a service rep.
    5. If you are done adding channels, click **Continue**.
        
        The code snippet generates. It can take up to a couple of minutes.
    6. To add the code snippet to your website, in the Add Web Chat to Your Site dialog, follow the on-screen instructions, and then click **Done**.
        
        ![Page where you can copy the javascript snippet to add web chat to your website](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_add_web_chat_to_your_site.png)
    7. To allow unauthenticated guest users to access cases in the web chat, grant the guest user API and Case Read access.
        
        To grant API access to guest users, in Setup, go to **All Sites**. In the All Sites list, click **Workspaces** for the embedded service deployment (ESD) site associated with your main site. Click **Administration** | **Preferences**, select **Allow guest users to access public APIs**, and then click **Save**.
        
        ![Embedded service deployment site preferences](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_guest_user_api_access.png)
        
        To grant Read access on Case to guest users, in Setup, go to **All Sites**. In the All Sites list, click **Workspaces** for the embedded service deployment (ESD) site associated with your main site, and then click **Builder**. Click **Settings** | **General**, and then select the Embedded Service deployment profile. Edit the profile, under **Standard Object Permissions**, enable Read access for the Cases object, and then click **Save**.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)
        
        Tip You can't use Quick Service Agent Configuration to add the Help Agent to other types of Messaging channels. To manually add the agent to one of those channels, after you create the Help Agent, see [Connect the Agent to Your Messaging Channel in the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_autonomous_scheduling_customer_initiated_setup_messaging_channel_studio.htm&language=en_US) and [Connect an Agent to Enhanced Chat v1](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_enhanced_chat_v1.htm&language=en_US). Complete all steps except creating an agent.
9. To create an AI-driven help portal, in the Help Portal box:
    1. Click **Manage**.
        
        ![Sample site preview and brand details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_create_help_portal.png)
    2. Enter a name for this site, and optionally upload a logo.
    3. Optionally change the colors of your site.
    4. Select an escalation flow that’s used to escalate conversations in your help portal and, if configured, web chat channels. Leaving this field blank triggers a default escalation flow.
        
        To see what Salesforce creates when you leave this field blank, see [Default Settings for Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_default_configuration.htm&release=264.0.0&type=5). For how escalation works after the conversation starts, see [Escalations from a Help Agent to Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5 "Customer conversations with the Help Agent can be escalated to a human service rep. By default, escalation is triggered when a customer explicitly requests to speak with a human or service rep.").
    5. Enter the escalation message to inform end users that their conversation is being transferred to a service rep.
    6. Click **Create and Deploy**.
        
        You created an Agentforce customer service portal. This sample portal comes with a prompt bar and conversation interface. It is a starter portal—not a fully customized, production-ready site. Think of it as your foundation. Later, you can extend it through Experience Builder to add suggested themes, personalizations, branded components, and multiple workflow-driven agents. Building a full-featured portal is a more complex topic.
    7. If you are done adding channels, click **Continue**.
10. To add the agent to a Salesforce Voice (Native Telephony) channel, in the Voice box:
    1. Click **Manage**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
        
        Note This option requires a Voice license.
    2. Select a phone number.
        
        To use a phone number that's not in the list or to add a number, click **New Number**. Follow the prompts to get a new number from a supported country. New numbers can take up to 20 seconds to appear in the list. To see the latest numbers, refresh the list.
    3. Click **Create Channel and Attach Agent**.
    4. In the Manage Voice Settings page, select an escalation flow that’s used to escalate conversations in your voice channels. Leaving this field blank triggers a default escalation flow.
        
        To see what Salesforce creates when you leave this field blank, see [Default Settings for Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_default_configuration.htm&release=264.0.0&type=5). For how escalation works after the conversation starts, see [Escalations from a Help Agent to Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5 "Customer conversations with the Help Agent can be escalated to a human service rep. By default, escalation is triggered when a customer explicitly requests to speak with a human or service rep.").
    5. Enter the escalation message to inform end users that their conversation is being transferred to a service rep.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)
        
        Tip You can't use Quick Service Agent Configuration to add the Help Agent to a Partner Telephony Voice channel. To manually add an existing Help Agent to one of those channels, see [Connect a Service Agent to Partner Telephony](https://help.salesforce.com/s/articleView?id=ai.agent_connect_telephony_parent.htm&language=en_US). Complete all steps except creating an agent.
    6. Click **Save**.
    7. If you are done adding channels, click **Continue**.
11. If you added a Voice channel, in the Voice Settings page, select the voice of your agent, and click **Continue**. To help you choose the right voice, preview different voices.
    
    ![Voice Settings page where you preview and select a persona for the Help Agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_voice_settings.png)
    
    For help with choosing the right voice, see [Select the Right Persona for Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_select_voice_persona.htm&language=en_US).
12. To add the agent to a WhatsApp channel, in the WhatsApp box:
    1. Click **Manage**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
        
        Note This option requires a Salesforce Message Credits - WhatsApp license.
    2. If you don’t already have a WhatsApp number or to use one that's not in the list, click **Add New Number**. In the Messaging Settings screen, add a new WhatsApp channel with a number. For details, see [Create or Migrate to an Enhanced WhatsApp Channel](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_enhanced.htm&language=en_US).
        
        ![The WhatsApp channels show in the Channels and Routing section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_manage_whatsapp_settings.png)
    3. To attach Help Agent to a WhatsApp channel, click **Attach Agent** next to the channel.
    4. To immediately begin routing WhatsApp conversations to Help Agent, click **Yes, attach agent**.
    5. Select an escalation flow that’s used to escalate conversations in your WhatsApp channel. Leaving this field blank triggers a default escalation flow.
        
        To see what Salesforce creates when you leave this field blank, see [Default Settings for Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_default_configuration.htm&release=264.0.0&type=5). For how escalation works after the conversation starts, see [Escalations from a Help Agent to Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5 "Customer conversations with the Help Agent can be escalated to a human service rep. By default, escalation is triggered when a customer explicitly requests to speak with a human or service rep.").
    6. Enter the escalation message to inform end users that their conversation is being transferred to a service rep.
    7. If you are done adding channels, click **Continue**.
13. To add the agent to an SMS channel, in the SMS box:
    1. Click **Manage**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
        
        Note This option requires a Salesforce Message Credits - SMS license.
    2. If you don’t already have an SMS number or to use one that's not in the list, click **Add New Number**. In the Messaging Settings screen, add a new SMS channel with a number.
        
        ![SMS channels in Messaging Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_add_sms.png)
    3. To attach Help Agent to a SMS channel, click **Attach Agent** next to the channel.
    4. To immediately begin routing SMS conversations to Help Agent, click **Yes, attach agent**.
    5. Select an escalation flow that’s used to escalate conversations in your SMS channel. Leaving this field blank triggers a default escalation flow.
        
        To see what Salesforce creates when you leave this field blank, see [Default Settings for Help Agent](https://help.salesforce.com/s/articleView?id=service.help_agent_default_configuration.htm&release=264.0.0&type=5). For how escalation works after the conversation starts, see [Escalations from a Help Agent to Service Rep](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5 "Customer conversations with the Help Agent can be escalated to a human service rep. By default, escalation is triggered when a customer explicitly requests to speak with a human or service rep.").
    6. Enter the escalation message to inform end users that their conversation is being transferred to a service rep.
    7. If you are done adding channels, click **Continue**.

Your agent is now activated. Your Agentforce Help Agent can now answer customer questions around the clock.

The Chat with Your Agent page opens.

![Take your agent for a spin, with Help Portal, Voice, and Web Chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_take_your_agent_for_spin.png)

## Preview the Help Agent

After you add the Help Agent to channels, test the agent in the preview. Play the role of the customer and chat directly with the agent in real time. Use the preview to check how well the agent learned the knowledge that you grounded it on. Ask questions based on that content, and then review the sources that the agent cites for each response.

1. To preview the agent, in the Chat with Your Agent page, start a conversation with your agent. Enter your comment or request in the chat box.
    
    ![Take your agent for a spin, with Help Portal, Voice, and Web Chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_take_your_agent_for_spin.png)
2. To test the voice channel, call the phone number for the Voice channel.
3. To test your help portal, open it in an incognito browser window so that you test as a guest user. The Help Agent portal is currently enabled for guest users only.
4. You can deactivate your agent anytime from Agentforce Builder or Manage Agents section on the Help Agent Salesforce Go page.
    
    ![The Build and Manage Your Agents page in setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_edit_agent.png)

## Tips for Previewing the Help Agent

Consider these tips when previewing the agent.

- Test the agent's boundaries. Ask it a question that isn't covered in the grounded knowledge. A well-grounded agent should politely decline to answer or offer to route you to a service rep, rather than hallucinating or making up an answer.
- If the agent can't find a good answer, verify its ability to create and escalate a case right from the preview pagescreen. For the full escalation path, including what happens when no rep is available, see [Escalation Path in the Conversation Lifecycle](https://help.salesforce.com/s/articleView?id=service.help_agent_escalation.htm&release=264.0.0&type=5).
- When you preview your help portal, open it in an incognito browser window so that you test as a guest user. The Help Agent portal is currently enabled for guest users only. An incognito window lets you experience the portal exactly as an unauthenticated customer would, without your own Salesforce login session interfering.
- If the agent isn't answering correctly in the Chat With Your Agent page, click **Back** to adjust your knowledge.
- You can preview Help Agent against different agent versions.

## Review the Initial Test Results

If you add a Salesforce Knowledge or Enterprise Knowledge grounding source to the agent, Salesforce automatically runs initial tests after the knowledge is indexed. You can view the test results on the Chat with Your Agent page.

1. To review the results, check out the Initial Test Results section of the Chat with Your Agent page.
    
    ![Initial test results for Help Agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_initial_test_results.png)
2. To dive deeper into the chat results, click **Testing Center**.
3. To run the test results again, click **Run Again**.

## Test and Go Live with Your Help Agent

After you build or update a Help Agent, run tests to evaluate the agent’s performance and accuracy. For example, you can compare the agent's actual response to the expected one. In Testing Center (Beta) in Agentforce Studio, you can build test suites and run multiple test scenarios simultaneously. A test suite run can catch intermittent bugs, like skipped actions and even things missed while previewing the agent.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)

Tip Given that you can run a test suite against different agent versions, check the versions before comparing the results.

1. To test your agent before deploying it to production, in the Chat with Your Agent page, click **Test & Go Live**.
    
    The Tests tab opens.
2. In Test Suites (Beta) of Agentforce Studio, click **Create Test Suite**, and the select **Agent** or **Prompt Template**.
3. Create tests.
    
    The test cases appear in the Test Cases tab of Agentforce Studio.
    
    ![Test cases for a Help Agent test suite.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_test_suite.png)
4. To run the test suite, click **Run Test**.

The test suites appear in the Evaluations subtab in the Help Agents tab.

![Test cases for a Help Agent test suite.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_evaluations_testsuite.png)

For more information, see [Set Up and Run Tests in Agentforce Studio](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&language=en_US).