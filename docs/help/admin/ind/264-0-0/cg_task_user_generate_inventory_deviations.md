---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 425f10137aa693d19130ddc07c9b646c409e8fea1eb202bc8ff6074a44d1ab8d
title: Get Inventory Deviations for a Warehouse
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_generate_inventory_deviations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_generate_inventory_deviations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2854090ff1d7eebf973f20fb590181a34342a8f09f6b0e62b332657a6259fea
description: Users can view and identify ‌inventory deviations post inventory reconciliation based on the chosen prompt in the Quick Insights section for a warehouse.
products:
  - Consumer Goods
release: "264"
---
# Get Inventory Deviations for a Warehouse

Users can view and identify ‌inventory deviations post inventory reconciliation based on the chosen prompt in the Quick Insights section for a warehouse.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consider Goods Cloud, Agentforce for Consumer Goods and the <a href="https://help.salesforce.com/s/articleView?id=ind.cg_licenses_embeddedai.htm&amp;release=264.0.0&amp;type=5" title="To prepare your Salesforce org for the generative AI capabilities available in Consumer Goods Cloud, make sure you have the required licenses for your Salesforce org.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18320e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18320e73 ">To view warehouse inventory deviations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18320e73 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          </tr>
        </tbody>
      </table>

Make sure you complete these prerequisites for your users before they generate a summary.

- Turn on Einstein generative AI in Retail Execution Settings from Setup. See [Enable Einstein Generative AI in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_org_pref_embedded_ai.htm&release=264.0.0&type=5 "Before you get started with generative AI, enable Einstein in Consumer Goods Cloud from the Setup page.").
- Add Quick Insights as a component in the page layout. See [Configure the Einstein Quick Insights for Account and Warehouse Objects](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_einstein_summary_component.htm&release=264.0.0&type=5 "Add Quick Insights to the Account and Warehouse object record pages so that your users can generate summaries and provide information to customers. You can determine which prompts appear in the summary component for users to choose.").
- Assign required permission sets to the user. See [Assign Permission Sets to Consumer Goods Cloud’s Einstein Generative AI Users](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_permsets_embedded_ai_users.htm&release=264.0.0&type=5 "Provide users with the required permission sets to access and use the Einstein generative AI features in Consumer Goods Cloud.").

Here are the steps for users to get inventory deviations:

1. From the App Launcher, find and select **Warehouses**.
2. Search for and select an warehouse.
3. In the Quick Insights section, select the prompt to generate inventory deviations and select **Summarize**.
4. Provide feedback on the response.