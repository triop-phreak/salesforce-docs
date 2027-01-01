---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81494dede8726c1272803925127d70552f6466dadab84e9b07f6129316ff14b7
title: Build Service Catalog Actions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_actions_setup_ov.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_actions_setup_ov.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7204ecaa5f07d8b0d118005db7c37fb72d88bfa74f0e38435f1e98ffc3ba3b36
description: Set up and configure Service Catalog actions to resolve customer contact reasons with Agents.
products:
  - Service Cloud
release: "264"
---
# Build Service Catalog Actions (Beta)

Set up and configure Service Catalog actions to resolve customer contact reasons with Agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153503e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153503e55 ">To create a Service Catalog Action in Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153503e55 ">
              <p>Service Catalog Builder permission set </p>
              <p>AND</p>
              <p> Agentforce Default Admin
                permission set </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Service Catalog Agent actions are available for setup in the Agent Actions Setup page. Setup and use of Service Catalog actions in your self-service site and digital channels aren't available.

Before you get started with Service Catalog actions:

- Complete the general [Set Up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm&type=5&language=en_US).
- Make sure you understand [How Service Catalog Works in Agents (Beta)](https://help.salesforce.com/s/articleView?id=service.svc_site_copilot_operation.htm&type=5&language=en_US).

Keep these important considerations in mind for Service Catalog actions.

- Access: Standard Service Catalog actions are available only when you have Service Catalog enabled with the proper licensing and permissions for Service Catalog and Agents. See [Service Catalog in Agentforce (Beta)](https://help.salesforce.com/s/articleView?id=service.svc_site_copilot_learn.htm&release=264.0.0&type=5 "Learn the feature fundamentals and important permissions information.").
- Standard Catalog Actions Setup: The Service Catalog actions we’ve provided you aren’t included in the Agent Actions page with the rest of the [Standard Agent Action Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&type=5&language=en_US). To access Service Catalog actions, you must install the sample catalog items, launch the Agent custom action guided setup, and select **Service Catalog Item** as the Reference Action Type. The actions associated with sample items are then available for selection in the Reference Action field.
- Custom Catalog Actions Setup: All your published catalog items are populated in Reference Action field of the guided setup. You can choose which items to create actions for.

## Access the Sample Catalog Items

Expedite your Agent setup for Service Catalog with the sample catalog items that resolve common contact reasons such as updating a phone number or email.

Download the sample items with the provided URL and review the instructions for further installation guidance.

[https://github.com/salesforce/service-catalog-copilot](https://github.com/salesforce/service-catalog-copilot)

## Set Up Standard Service Catalog Actions

Take these steps to use the actions associated with the sample catalog items.

1. From Setup, in the quick find box, enter Agent Actions and then select **Agent Actions.**
2. From the Agent Actions page, click **+New Agent Action**.
3. From the Agent Actions setup window, in the Reference Action Type field, select **Service Catalog Item.**
4. From the Reference Action field, select one of these catalog actions.
    
    - Update Email
    - Update Phone Number
    - Open a Support Case
5. Optional: Edit the name of the label name and API name.
6. Click **Next**.
7. Optional: Edit the default action instructions, inputs, and outputs.
    
    - For information on each input and output setting, see [Create a Custom Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&type=5&language=en_US).
    - For editing the action instructions, see [Best Practices for Agent Action Instructions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_instructions.htm&type=5&language=en_US).
8. From Outputs, select **Show in conversation**.
9. Click **Finish**.
10. Assign the action to your agent from the Agent Actions page, the record page for an action, or the Agent Action Library tab of the actions panel in the Agent Builder. To make changes, your agent must be deactivated.

## Set Up Custom Service Catalog Actions

Take these steps to build custom actions for any of your catalog items with the custom action guided setup.

All your published catalog items are automatically populated in the guided setup model, providing you an easy way to build actions for your entire catalog. Keep these considerations in mind.

- Agent automatically executes your items that contain autolaunched flows as part of their fulfillment without additional setup.
- Agent executes your catalog items that contain orchestration or screen flows when you turn on Catalog Items Sharing in the Catalog Settings setup page.

1. From Setup, in the Catalog Settings page, turn on Catalog Item Sharing.
    
    The item sharing setup window opens.
2. From the setup window, choose an Experience Cloud site or a custom site to enable item sharing.
    
    If you’re using an externally built site, provide a URL to the site that meets these requirements.
    
    - Format: https://www.mysite.com/catalog/:recordId
    - 1,000 characters or fewer
3. Save your work.
4. Review [Best Practices for Agent Action Instructions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_instructions.htm&type=5&language=en_US).
5. [Create a Custom Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_custom.htm&type=5&language=en_US).