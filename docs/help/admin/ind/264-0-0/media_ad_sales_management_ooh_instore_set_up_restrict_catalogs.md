---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05300cecca052066d05260149dae3269fbc87f9ebc6e0c8b891553f14ea477f8
title: Limit Catalogs in the Discover Promoted SKUs Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_restrict_catalogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_restrict_catalogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5554b8e08822aa13da296ff55bd791489251ce97503200680b72695a565ca8
description: By default, the Discover Promoted SKUs flow shows all catalogs. Update the flow to control which product catalogs planners can use to add promoted products to a media plan.
products:
  - Media
release: "264"
---
# Limit Catalogs in the Discover Promoted SKUs Flow

By default, the Discover Promoted SKUs flow shows all catalogs. Update the flow to control which product catalogs planners can use to add promoted products to a media plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13840e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13840e63 ">To update flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13840e63 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select Flows.
2. Open the **Discover Promoted SKUs** flow.
3. Add the record IDs of the catalogs that you want to show to the `productCatalogIds` collection variable.
4. Save and activate the flow.