---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97a47f11f39a2a6dc4bb620c3258892753f3d600a27e011253b1ce3e9e6fa5cf
title: Update Usage Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_update_usage_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_update_usage_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dbc8eada6ba06e0012b3f52420df17ad7436deed82fd5d067a12257da556bcc
description: Update or replace the elements that have the deprecated Data Processing Engine definitions with the elements that use the new Data Processing Engine definitions. The Generate Usage Summary flow uses the Create_Usage_Summary_v3 DPE and the Generate Liable Summary flow uses the Create_Liable_Summary_v3 DPE.
products:
  - Revenue Cloud
release: "264"
---
# Update Usage Flows

Update or replace the elements that have the deprecated Data Processing Engine definitions with the elements that use the new Data Processing Engine definitions. The Generate Usage Summary flow uses the Create\_Usage\_Summary\_v3 DPE and the Generate Liable Summary flow uses the Create\_Liable\_Summary\_v3 DPE.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96668e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96668e74 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96668e74 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The flow element names match the standard flow template. If you customized the flow element names, refer to the flow template.

1. In Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select a flow template.
3. If you’ve cloned the flow and activated an overridden version of the flow template, then select the overridden flow.
4. If you’re updating the overridden flow, in the Flow Builder toolbar, click **Deactivate**.
5. Replace the action element.
    1. Find the action element, and then click ![Action element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/icon_add_flow_element.png)before the action element.
    2. Select the action element, and then in the Actions panel, click **Data Processing Engine**.
    3. In the list of Data Processing Engine definitions, select the name of the new Data Processing Engine definition. See [Clone the Create Usage Summary Template Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_clone_usage_summary_template_dpe.htm&language=en_US).
    4. Enter a label, API name, and description for the action element.
    5. Select **Manually assign variables (advanced)**, and then in Batch Job Id, find and select **GenerateUsageSummaryJobId** or **GenerateLiableSummaryJobId**.
    6. Select the Wait for Usage Summary Generation wait element.
    7. In the Job Status Changed wait configuration, remove the reference to the action element. In the Job Status Changed wait configuration, create a condition with the new action element as the resource, Was Visited as the operator, and true as the value.
    8. Close the Wait element.
    9. Click ![Delete element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/icon_ellipses_flow_element.png)for the action element, and then click **Delete Element**.
6. Click **Save As New Flow**.
7. If you’re updating an overridden version, then click **Save As New Version**.
8. Enter a flow label, API name, and description for the flow.
9. Save your changes, and then click **Activate**.