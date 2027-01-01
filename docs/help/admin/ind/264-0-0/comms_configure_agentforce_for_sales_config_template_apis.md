---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fd27a0acafb77f4de81ebcfd1488f4482819410d75a2769e7f2d8933dd71b61
title: Configure Agentforce for Sales Config Template APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_agentforce_for_sales_config_template_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_agentforce_for_sales_config_template_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fee1764f5724a49c672a1b81f1d75520686d68019cb59e65038d160e7cb5f4f
description: Configure Agentforce to automate Sales Config Template API actions by creating agents, subagents, and specific agent actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Agentforce for Sales Config Template APIs

Configure Agentforce to automate Sales Config Template API actions by creating agents, subagents, and specific agent actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for CME Managed Package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d67621e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67621e68 ">To enable Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67621e68 ">CME Managed Package license</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67621e68 ">Agentforce for CME Managed Package</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter **Einstein** in the Quick Find box, and select **Einstein Generative AI** then select **Agentforce Agents**.
2. Click **New Agent** and select **Create from a Template**.
3. Select **Agentforce Employee Agent**.
4. Enter the agent details, and then save your changes.
5. On the Subagents page, click **New Subagent**.
6. Provide the required information related to the Template Feature.
7. Click **Next**, enter the remaining subagent details, and then click **Finish**.
8. On the subagent details page, click **New Action**.
9. For each Template API, create an Agent Action by entering the required sub-action details.
    1. The Input parameter has a pre-configured field Required Inputs.
    2. The Output parameter has a preselected Formatted Output and the select the **Show in conversation**.
10. Click **Finish**.
11. Repeat steps 9 and 10 for every invocable action required for your configuration.
12. Click **Activate**.

You can now use Sales Config Template APIs through your configured Agentforce Agents.

- **[Sample Agentic Instructions for Quote Order Templates](https://help.salesforce.com/s/articleView?id=ind.comms_sample_agentic_instructions_for_quote_order_templates.htm&release=264.0.0&type=5)**  
    Manage Quote and Order templates with five operations. Search templates using filters and keywords. Retrieve detailed information by ID or name. Save existing carts as reusable templates. Apply templates to new carts with customization. Delete templates including approved ones. All operations support asynchronous execution, pricing, and validation.