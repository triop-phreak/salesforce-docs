---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bf856e0fb4461d37a1f4b4b841fd9e6bad959d338437e8b6e1c149fd4cd8d7f
title: Set Up Custom Recommendations with Standard Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_create_custom_recommendations_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_create_custom_recommendations_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db41a89207c789e12dfe925da441570d3fe2897e56caf576749b6563c8c13ed8
description: To add a custom signal that uses a standard action to the feed, clone the Create Custom Recommendations flow.
products:
  - Sales Cloud
release: "264"
---
# Set Up Custom Recommendations with Standard Actions

To add a custom signal that uses a standard action to the feed, clone the Create Custom Recommendations flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d68478e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68478e66 ">To create and modify flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68478e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Save a custom signal type in Workspace Signals and copy its developer name.

1. From Setup, in the Quick Find box, enter and select **Flows**.
2. Find and select **Create Custom Recommendations** and then click **Save As New Flow**.
3. To configure the custom signal you want to generate feed for, click **Get Custom Definition**.
4. For the Name field, replace the value with the developer name of the custom signal.
5. To show a standard action for the custom signal, click **Create Recommendation**.
6. For the Standard Action field, replace the default action with the action you want to trigger.
7. For the Action Label field, replace the default value with a label you want to show for the standard action in the feed.
8. Click **Save** and **Activate**.