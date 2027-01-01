---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47d6442fa0e1c6d0c63f3d23d8ad4db52ece7f0d7b38fcca8675f461433c9817
title: Define Work Plan Selection Rules for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_define_work_plan_selection_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_work_plan_selection_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30d50329087b0bb7c4dc007667256605c033b6c18e3c7c1beb412584c83fa867
description: Work Plan Selection Rules determine when you use work plan templates to generate work plans for work orders. Health Cloud checks the values of certain fields on Work Order records, and then generates work plans from templates if those values match the selection rules that you define for different templates. Make sure you've already created records for the conditions you want to select. For example, create the necessary work types and service territories.
products:
  - Health
release: "264"
---
# Define Work Plan Selection Rules for Home Health

Work Plan Selection Rules determine when you use work plan templates to generate work plans for work orders. Health Cloud checks the values of certain fields on Work Order records, and then generates work plans from templates if those values match the selection rules that you define for different templates. Make sure you've already created records for the conditions you want to select. For example, create the necessary work types and service territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d246220e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d246220e63 ">To create work plan selection rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d246220e63 ">Create on work plan selection rules</td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, find and select **Work Plan Templates**.
2. Open the relevant work plan template and click the **Related** tab.
3. In the Work Plan Selection Rules related list, click **New Rule**.
4. Ensure that the work plan template selected in the **Work Plan Template** field is the one you’re adding the rule for.
5. Enter a description for the rule and select **Active**.
6. Specify conditions you want to trigger the template for. For instance, you can set the template to trigger when the Work Type is Elderly Care and the Service Territory is Florida.
7. Save your rules.

That’s it; you’ve configured task templates for your visits.