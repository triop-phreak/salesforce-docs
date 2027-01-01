---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 078fa428603cfa3a5250c4e0f467c66211504a2c2b1d13675ed734eb3ebffb33
title: Set Up Service Agents for Conversational Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_set_up_agents_conv_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_agents_conv_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e6ae69208100b4a2b41501bf2e9726a7e575e1d2a2a3785a17fdd5b3327f848
description: The Agentforce agent powers your automated conversations. Before routing email replies, configure an Agentforce Service agent that supports email conversations. This setup ensures responses follow approved templates and comply with legal and brand guidelines. The agent uses these templates to generate consistent, compliant email responses.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Service Agents for Conversational Email

The Agentforce agent powers your automated conversations. Before routing email replies, configure an Agentforce Service agent that supports email conversations. This setup ensures responses follow approved templates and comply with legal and brand guidelines. The agent uses these templates to generate consistent, compliant email responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

To set up agents for conversational email:

1. From the App Launcher, enter Agentforce and select the **Agentforce Studio** app.
2. Click **New Agent**.
3. Select the **Agentforce Service Agent**.
4. Provide a name to the agent (for example, Email Service Agent) and complete the remaining fields.
5. Select or create an **Agent’s User Record** for this agent.
    
    To securely access data and perform actions, Service agents operate as an agent user. For more information, see [Best Practices for Agent User Permissions](https://help.salesforce.com/s/articleView?id=ai.agent_user.htm&language=en_US&type=5).
6. Add subagents and actions that align with the common questions or tasks your agent handles.
    
    Subagents and actions define the specific subjects that your agent understands and the tasks it can execute. For more information, see [Subagents](https://help.salesforce.com/s/articleView?id=ai.agent_topics_parent.htm&type=5&language=en_US) and [Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5&language=en_US).
7. Within the **Agent Builder**, go to **Agent Definition** > **Connections**.
8. Click the **+** button and then click **Add Connection**.
9. Select the **Marketing Email** connection, and click **Add to Agent**.
    
    A connection determines which communication channels the agent can monitor and respond to. If you don’t add the Marketing Email connection, incoming email replies aren't routed to this agent. For more information, see [Agent Connections](https://help.salesforce.com/s/articleView?id=ai.agent_connections_set_up.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)
    
    Note Currently, the agent only supports Plain Text response formats. Ensure your agent instructions account for a text-only output.
10. Select your **Escalation Flow**, enter an **Escalation Message**, and click **Save**.
    
    Email is an asynchronous channel and this escalation message is used for system transition logging and routing context. It isn’t sent as a visible email reply to the end-user.
11. Follow the on-screen instructions and click **Create**.
12. Within the **Agent Builder**, go to Agent **Definition** > **Settings** > **System**.
13. Remove the **Welcome Message** and click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_important.png)
    
    Important Due to a current product limitation, remove the welcome message. If the welcome message remains active, end users must reply to the email thread twice before receiving the agent’s first response.
14. Click **Commit**.
15. After the commit is successful, click **Activate** to make the agent available for routing.