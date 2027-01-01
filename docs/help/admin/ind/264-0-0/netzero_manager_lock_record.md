---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 087d9b5ed03fe3b142039f231291280844be6d0ca93f42d9784d6e7622894464
title: Lock Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_lock_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0719ac1fa46604758b6d35324dfe814188c9886a9f16020beb5c3fc49d252124
description: Lock footprint records to ensure appropriate governance of your sustainability data. Locking footprint records ensures that no data changes are made to the footprint or underlying energy use records, generated waste, or the procurement data entry records after the footprint is completed and finalized. Lock records that you don’t want to be recalculated manually or by a system process. When you lock a footprint record, all energy use or generated waste records associated with that footprint are locked.
products:
  - Net Zero
release: "264"
---
# Lock Records

Lock footprint records to ensure appropriate governance of your sustainability data. Locking footprint records ensures that no data changes are made to the footprint or underlying energy use records, generated waste, or the procurement data entry records after the footprint is completed and finalized. Lock records that you don’t want to be recalculated manually or by a system process. When you lock a footprint record, all energy use or generated waste records associated with that footprint are locked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30192e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30192e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30192e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the record or who has Modify All Records access to the record can view or modify the record, including to lock or unlock the record. To enable a user to view or modify records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

To lock or unlock a record:

1. In the footprint tab, select a footprint record.
2. From the actions menu, select **Lock**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Users who don’t have the Modify All Records access to the required objects can’t see the Lock action in the actions menu.
    
    The locking process synchronously locks all the associated energy use or generated waste records also. To change data or to recalculate values, unlock the footprint record.