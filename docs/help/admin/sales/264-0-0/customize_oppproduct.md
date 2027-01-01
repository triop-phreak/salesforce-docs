---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 460154edcf4a5a36ea291202e7674efe20784149ec0e63c0b4c4fe354d68baaa
title: Set a Default Product Quantity of 1 on Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_oppproduct.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_oppproduct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccdb310e2b313fba9039df74179080b12d571831c164bccafd1e18ed471d6d70
description: Help your sales reps keep data and forecasts current and complete. If the opportunity product quantity is always 1 or isn’t known until later in the sales cycle, set a default quantity of 1.
products:
  - Sales Cloud
release: "264"
---
# Set a Default Product Quantity of 1 on Opportunities

Help your sales reps keep data and forecasts current and complete. If the opportunity product quantity is always 1 or isn’t known until later in the sales cycle, set a default quantity of 1.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75135e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75135e75 ">To edit opportunity settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75135e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, use the Quick Find box to find **Opportunity Settings**.
2. Select **Prompt users to add products to opportunities**. Save your change.
    
    When reps create an opportunity, the button changes to **Save & Add Product** instead of **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip If there’s no need for sales reps to edit the quantity, reduce clutter: Remove the Quantity field from the opportunity products page layout and the multiline editor layout.