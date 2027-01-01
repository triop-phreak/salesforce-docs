---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7de59020469f2e23bf5c2542b4d7f4396ba3a7a5212537a297bd5d5deee1657
title: Configure Location-Based Pricing for OOH and In-Store Media Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_location_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_location_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d48086ad1c98d088e6599891f167e02b25bf30a748febcebb3cede31a0c4b5f
description: Create and activate a pricing procedure to price out-of-home (OOH) and in-store products by store or screen per week.
products:
  - Media
release: "264"
---
# Configure Location-Based Pricing for OOH and In-Store Media Products

Create and activate a pricing procedure to price out-of-home (OOH) and in-store products by store or screen per week.

### Required Editions

Before you begin, prepare the pricing context for location-based pricing and verify field-level security for the Ad Space Spec Location Count object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32665e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32665e67 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32665e67 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Expression Sets, and then select **Expression Sets**.
2. Create an expression set from the Advertising Sales Management: Default Ad Placement Pricing Procedure template.
3. Create a pricing procedure that uses the expression set.
4. Map the applicable context definition to the pricing procedure, and then activate the procedure.
5. Save your changes.

Sync your pricing data to make sure that the latest information is available.