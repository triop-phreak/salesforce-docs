---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 067e1f23a4a13343204c079dd8c1405689129b71ef03bb9b45932385ca51a8f5
title: Change the Product Qualification Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_change_qual_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_change_qual_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7afd61a1257d963f67aa8fb73178cb5d97f797923e8212fe8256d6da78aa0d63
description: By default, the Discover Promoted SKUs flow uses the qualification procedure specified in Product Discovery Settings in Setup. To apply a different qualification criteria for the sponsored products, create a qualification procedure and specify its name in the flow.
products:
  - Media
release: "264"
---
# Change the Product Qualification Logic

By default, the Discover Promoted SKUs flow uses the qualification procedure specified in Product Discovery Settings in Setup. To apply a different qualification criteria for the sponsored products, create a qualification procedure and specify its name in the flow.

### Required Editions

Create a qualification procedure for the sponsored products that the media planners can use.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24474e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24474e66 ">To change the product qualification logic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24474e66 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the **Discover Promoted SKUs** flow.
3. Set the flow variable for the qualification procedure to the name of the procedure that you created.
4. Save and activate the flow.