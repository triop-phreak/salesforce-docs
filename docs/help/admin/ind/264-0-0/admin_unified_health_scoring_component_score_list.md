---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94d9337cb3446e15a0456eb7de6df1aadf58aaeb6a3e06acc9d1f03de9d0bd7d
title: Configure the Score List for Unified Health Scoring Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_component_score_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_component_score_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ab22224a98b3f7ee7f11f5bd9f609e6ec5e5b31b6ea0f3e7cee621c2a468d07
description: Place the Score List for Unified Health Scoring component on app or home pages. Then, configure the component to select the score category that sets its score context.
products:
  - Health
release: "264"
---
# Configure the Score List for Unified Health Scoring Component

Place the Score List for Unified Health Scoring component on app or home pages. Then, configure the component to select the score category that sets its score context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84068e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d84068e60 ">To update pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84068e60 ">Health Cloud Admin permission set</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84068e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In the Lightning App Builder, open or create an app page or home page.
2. Place the **Score List for Unified Health Scoring** component on the page.
3. Select the component.
4. In the Score Category field, select a score category.
5. Save your changes.

If you need to display lists for multiple score categories, add this component to the same page multiple times. Select the required categories for each instance of the component.