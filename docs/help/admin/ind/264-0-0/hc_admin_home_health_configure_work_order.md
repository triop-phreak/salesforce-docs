---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d56605fc11e9c3f569d326baf7006041bcdc4a15a092538e7f1257b12a5b9194
title: Configure the Work Order Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_configure_work_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_configure_work_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36442537806f5a149fe4cb805585e09edf1322c7386e17b568979878015cf6de
description: Configure the Work Order object to use Home Health and improve its experience on the mobile app. Update the page layout with the Patient Detail Lightning and Mobile action and create a Home Health record type.
products:
  - Health
release: "264"
---
# Configure the Work Order Object

Configure the Work Order object to use Home Health and improve its experience on the mobile app. Update the page layout with the Patient Detail Lightning and Mobile action and create a Home Health record type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95160e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95160e63 ">To modify object configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95160e63 ">Health Cloud Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to the Object Manager and find **Work Order**.
2. Click **Page Layouts** and open the layout assigned to your care resources.
3. Select **Mobile & Lightning Actions**.
4. In the Salesforce Mobile and Lightning Experience Actions section, select **override the predefined actions**, and then place the **Patient Details** quick action in this section.
5. Save your changes.
    
    Note: Make these changes to the other work order page layouts, as required.
6. Click **Home**, enter Home Health Settings in the quick find box, and then select **Home Health Settings**.
7. Click the **New Record Type** button under the Get Your Org Ready to Use Home section.
8. Click **Create** to create a Home Health record type for the associated work orders.