---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baca67db34771ea074f9e5856c472df1423a1de11762bea9d73c07bf9d194093
title: Associate Procurement Items with Supplier Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_associate_procurement_items_with_supplier_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_associate_procurement_items_with_supplier_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38857971277074e7ea84e8f4eadcd212af4c0c05601f0b41039476ce607dc6ea
description: Based on the sustainability scorecard record's supplier, start date, and end date and the corresponding scope 3 procurement item’s supplier name and spent date, the procurement items are automatically associated with the sustainability scorecard.
products:
  - Net Zero
release: "264"
---
# Associate Procurement Items with Supplier Data

Based on the sustainability scorecard record's supplier, start date, and end date and the corresponding scope 3 procurement item’s supplier name and spent date, the procurement items are automatically associated with the sustainability scorecard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40435e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40435e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40435e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the records or who has Modify All Records access to the records can view or modify the record. To enable a user to have Modify All Records access to the records, your Salesforce administrator must enable the Modify All Records access for the user on the required object. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. From Sustainability Scorecard, select a scorecard record.
2. Click **Associate Procurement Items** from quick actions.
    
    The scope 3 procurement item records are automatically associated with the scorecard record based on the scope 3 procurement item supplier name and spent date, where the spent date is within the range of the start date, and end date of the scorecard record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Users who don’t have the Modify All Records access to the scope 3 procurement item records can’t see the Associate Procurement Items action in the quick actions.