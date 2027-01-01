---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caf7a20661e2846520d93b06aa545dda4c9f6e6cc7d918e142fe43ce873fe570
title: Recalculate a Scope 3 Procurement Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_recalc_procurement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_procurement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fa8d5e120a5496f5555d179f2160e0459dec874b7ebae7438752524db2bd392
description: Any changes to the emissions factors or inflation rates after the original matching can cause the Scope 3 procurement summary records to go out of sync with the reference data. Recalculate the Scope 3 procurement summary if the related carbon footprint record isn’t locked.
products:
  - Net Zero
release: "264"
---
# Recalculate a Scope 3 Procurement Summary

Any changes to the emissions factors or inflation rates after the original matching can cause the Scope 3 procurement summary records to go out of sync with the reference data. Recalculate the Scope 3 procurement summary if the related carbon footprint record isn’t locked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22641e70">Permission Set Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22641e70 ">To enter and modify data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22641e70 ">
            <p>Net Zero Cloud Manager</p>
            <p> OR</p>
            <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Only the user who created the record or who has Modify All Records access to the record can view or modify the record, including to recalculate the record. To enable a user to view or modify records created by other users, your Salesforce administrator must enable the Modify All Records access for the user on the required objects. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

From the actions menu on the scope 3 procurement summary page, select **Recalculate**. The process runs asynchronously and can be monitored by using Apex Jobs from Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Users who don’t have the Modify All Records access to the required objects can’t see the Recalculate action.