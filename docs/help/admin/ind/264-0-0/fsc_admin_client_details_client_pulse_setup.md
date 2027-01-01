---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01305f518bc45dba34d2689379a7e452488a4b42def24e749c4df0d4e20d73fa
title: Set Up and Configure Client Pulse
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_client_pulse_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_client_pulse_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6373c32596fc192dc4cb7faf2b3489e90a9110ab3c5fcf4a516b6aece32875a6
description: Configure Client Pulse so that advisors have AI-generated summaries of client activity and sentiment available at a glance before each conversation. Start from a prebuilt template or from scratch to define multiple configurations once, and reuse them for each role or line of business across record pages and external surfaces, such as Microsoft Teams.
products:
  - Financial Services
release: "264"
---
# Set Up and Configure Client Pulse

Configure Client Pulse so that advisors have AI-generated summaries of client activity and sentiment available at a glance before each conversation. Start from a prebuilt template or from scratch to define multiple configurations once, and reuse them for each role or line of business across record pages and external surfaces, such as Microsoft Teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d289060e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289060e66 ">To edit Lightning components in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289060e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The AI Summary component in Lightning App Builder powers Client Pulse. The component appears as Client Pulse on person account record pages and as Household Pulse on household record pages. When you select the configuration in Lightning App Builder, look for AI Summary in the components list.

Client Pulse generates an AI-powered financial summary each time advisors open a person account or a household record. The summary includes assets under management, financial performance changes, goals, plans, upcoming life events, and cases, giving advisors complete client context before an interaction.

A configuration sets how Client Pulse generates and presents the AI summary. Create and activate a configuration, and then select the configuration in the properties of the AI Summary component.

1. Client Pulse uses the AI Summary component, which requires specific permissions for users to access the component. [Assign the required permissions](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_permissions.htm&language=en_US) to your users.
2. Client Pulse generates summaries using Einstein Generative AI. [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_enable_einstein_generative_ai.htm&language=en_US) in your Salesforce org.
3. From Setup, in the Quick Find box, enter Client Pulse Setings, and then select **Client Pulse Settings**.
4. On the Client Pulse Settings Setup page, click **New Configuration**.
5. In the New Client Pulse Configuration modal, click **Create from Scratch**, or select a prebuilt template.
6. On the Define step, enter a label, API name, and description for the configuration, and then click **Next**.
7. On the Configure step, for Account Type, select **Person Account** or **Household**.
8. If you select Person Account as account type, then for prompt template type, select **Client Pulse**. If you select Household as account type, then for prompt template type, select **Household Pulse**.
9. Select a prompt template that matches your org’s data model and account type you selected. See [Client Pulse Flows and Prompt Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_client_pulse_flows.htm&release=264.0.0&type=5 "Client Pulse relies on flows to retrieve account data and prompt templates to generate AI-powered summaries. Use the flow and prompt template that match your org's data model and account type.") for the correct template to select.
10. Click **Next**.
11. On the Activate step, turn on the **Activate this configuration** toggle, and then click **Save Configuration**.
    
    Turn on the toggle to make the configuration available for selection in Lightning App Builder. Otherwise, the configuration stays inactive.
12. From Setup, in the Quick Find box, enter Agentic Advisor, and then select **Agentic Advisor**.
13. Go to the Client Detail section.
14. Next to the record page you want to configure, click **Go to Lightning App Builder**.
15. Click the AI Summary component on the record page to open its properties.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you're configuring a person account record page, the AI Summary component appears as Client Pulse. If you're configuring a household record page, the component appears as Household Pulse.
16. In the properties, select the configuration.
17. To change a configuration later, on the Client Pulse Setup page, find the configuration in the list, and select **Edit**, **Clone**, or **Delete** from its row actions.
    
    Updates to an active configuration apply automatically wherever the configuration is selected, including external surfaces such as Microsoft Teams. You don't need to select or save the configuration again.