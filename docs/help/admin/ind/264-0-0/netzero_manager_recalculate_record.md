---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0cc975d243de1df71ae1805179356bffa16b9b38d4f7b0742532a66bd42c3c2
title: Recalculate Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_recalculate_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalculate_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4015687d10585d7d9df49bf72e24fc01142b394841a109cb61696f9111d82e66
description: Recalculate your footprint records whenever you update your data.
products:
  - Net Zero
release: "264"
---
# Recalculate Records

Recalculate your footprint records whenever you update your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12200e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12200e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12200e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

When you change data, such as emissions factors, sometimes not all changes cascade to all records associated with your data. For example, if you change data in an electricity emissions factor set record, the energy use records that use the electricity emissions factor set record’s data aren’t automatically recalculated. To ensure that the energy use records, footprint records, footprint item records, scope 3 procurement summary, scope 3 procurement item, generated waste, or building energy intensity records don’t get out of sync, use the Recalculate action. When you recalculate a record, only its associated records are updated. If you turn on field history tracking on any of the objects and their fields, the changes resulting from record recalculation are automatically tracked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Only the user who created the record or who has Modify All Records access to the record can view or modify the record, including to recalculate the record. To enable a user to view or modify records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

1. Select a footprint record.
2. From the actions menu, select **Recalculate**.
    
    Manually lock the records that you don’t want to recalculate by using Record Locking.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Users who don’t have the Modify All Records access to the required objects can’t see the Recalculate action in the quick actions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Recalculation time depends on the number of records you have in Net Zero Cloud. Salesforce recommends that you run full recalculations overnight or on weekends.