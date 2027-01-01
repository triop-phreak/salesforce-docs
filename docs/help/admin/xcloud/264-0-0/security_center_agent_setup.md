---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f76ebeebe646fe6808e12038cbf68d234c88d6b8dbc05bc485daa025593403f4
title: Configure Your Security Agent (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a73e61a9b549d9582b612bf87e0f359dbbc192a01fa145d82dfe508ddbfd20f1
description: Configure Security Center with Agentforce to get the most out of agent capabilities for security triage, investigation, and response.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Configure Your Security Agent (Beta)

Configure Security Center with Agentforce to get the most out of agent capabilities for security triage, investigation, and response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To run agent tools (Default): | Use Agentforce Default Agent |
| To view Security Center pages: | View Security Center |
| To create and edit security policies: | Manage Security Center |
| To access Setup with Agentforce capabilities: | Use Setup with Agentforce |
| To access Event Monitoring log data: | View Event Log Files and View Event Log Object Data |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Security Agent is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

To use the Security Agent, turn on the Setup Agent. See [Configure Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_configuration.htm&type=5&language=en_US)

For the Security Agent to complete tasks such as querying data to answer your questions or completing remediation steps, assign agent actions to your agent.

1. From Setup, in the Quick Find box, enter Profiles, and select the profile to which you want to add the tab, for example, Salesforce admin and click Edit.
2. Locate the Security Investigations tab and the Configuration tab. Change the settings for both tabs from Tab Hidden to Default On and save.
3. In the App Manager, locate the Security Center Lightning app and click Edit.
4. In Navigation Items (1) in Available Items, search for Security Investigations (2) then click the right pointing arrow (3) to move it to Selected Items. Use the up-pointing arrow (4) to order it as the second tab and save.
    
    ![Add the Security Investigations tab to Navigation Items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/add_security_invest_tab.png)
    
    After you refresh, the Security Investigations tab appears in the Security Center app.
5. Open the Security Center app, and in the Configuration tab, in Agentforce for Security:
    1. Turn on Agentforce for Security to allow agent-powered functions within Security Center.
    2. Turn on Background Activity to allow running security investigations in the background.

To leverage Agentforce for Security actions, in Agent Builder, create a new topic for Security Support or similar. Assign the relevant tool to the Topic and activate your Agent.

## Security Agent Tools (Beta)

Use these agent tools to enable conversational security features:

- [Classify Security Risks](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_classify_security_risk.htm&type=5&language=en_US): Deliver clear, conversational risk identification and prioritized remediation plans, ensuring admins know both the 'what' and the 'how' of security responses
- [Get Security Alerts](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_security_alerts.htm&type=5&language=en_US): Cut through Salesforce notification overload by providing conversational, proactive security posture alerts.
- [Get Security Metric Data](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_security_metric_data.htm&type=5&language=en_US): Translate your security posture into plain language with the Get Security Metric Data agent action. Ask questions, get answers, and spot threats before they strike.
- [SaveInvestigationTimelineEntry](https://help.salesforce.com/s/articleView?id=ai.agent_ref_save_investigation_timeline_entry.htm&type=5&language=en_US): Enable the agent to analyze Event Monitoring logs and generate a visual timeline of activity before, during, and after an anomaly.
- [Summarize User Activity](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_user_activity.htm&type=5&language=en_US): Easily identify potential suspicious activity. Ask simple questions to get insight into when a user logged in, what they viewed, and more.