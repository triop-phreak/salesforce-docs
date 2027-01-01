---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 147a7576aa22a12547c65ac21a422237177da25d253924027139eca144e36d49
title: Scope 3 Carbon Footprints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_carbon_footprint_procurement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_carbon_footprint_procurement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1194f526aa4f24702e159166ccd062c7203ac9cc967ca0d876827e3df5cb1ee3
description: For easy reporting, create a carbon footprint for each fiscal year. If you want to separate emissions by attributes, such as region, or country, create multiple carbon footprint records for the same year. You can also roll multiple procurement summaries into a single carbon footprint record.
products:
  - Net Zero
release: "264"
---
# Scope 3 Carbon Footprints

For easy reporting, create a carbon footprint for each fiscal year. If you want to separate emissions by attributes, such as region, or country, create multiple carbon footprint records for the same year. You can also roll multiple procurement summaries into a single carbon footprint record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48372e70">Permission Set Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48372e70 ">To enter and modify data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48372e70 ">
            <p>Net Zero Cloud Manager</p>
            <p> OR</p>
            <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
          </td>

        </tr>
      </tbody>
    </table>

When creating a carbon footprint record, set the Name, Footprint Stage, Reporting Year, Start Date, and End Date.

## Recalculate Out-of-Sync Carbon Footprint

You can recalculate carbon footprint records that are out of sync with underlying data due to manual overrides if the record isn’t locked.

Recalculating a carbon footprint record recalculates related scope 3 procurement summaries and energy use records if the child records aren’t locked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Only the user who created the record or who has Modify All Records access to the record can view or modify the record, including to recalculate the record. To enable a user to view or modify records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

To recalculate, from the actions menu on the Carbon Footprint page, select Recalculate. The process runs asynchronously.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Users who don’t have the Modify All Records access to the required objects can’t see the Recalculate action.

## Lock a Carbon Footprint

To ensure that records aren’t updated accidentally or by automated processes, lock carbon footprint records.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Only the user who created the record or who has Modify All Records access to the record can view or modify the record, including to lock or unlock the record. To enable a user to view or modify records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

To lock or unlock a carbon footprint record, from the actions menu on the Carbon Footprint page, select Lock. Locking a carbon footprint record also locks any related scope 3 procurement summary and scope 3 procurement item records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Users who don’t have the Modify All Records access to the required objects can’t see the Lock action in the actions menu.