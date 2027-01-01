---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c640d8f300c802b8016b31ffdf938d4bbb0deaefddc9bff138f38d2f79e1777d
title: Delete Procurement Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_delete_proc_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_delete_proc_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 225a6212972c3e477c8c3bab03965db22ac4f06af0f8c721d6a3b8b7c7ac2bd9
description: Procurement emissions factor set records can be deleted, but only after all related scope 3 procurement item records and scope 3 procurement summary records have been unlinked or removed.
products:
  - Net Zero
release: "264"
---
# Delete Procurement Data

Procurement emissions factor set records can be deleted, but only after all related scope 3 procurement item records and scope 3 procurement summary records have been unlinked or removed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41815e70">Permission Set Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41815e70 ">To enter and modify data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41815e70 ">
            <p>Net Zero Cloud Manager</p>
            <p> OR</p>
            <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
          </td>

        </tr>
      </tbody>
    </table>

To prevent accidental removal of referenced data, you can’t delete:

- Procurement emissions factor set records that have related scope 3 procurement summary records.
- Procurement emissions factor set records that have related scope 3 procurement item records.
- Scope 3 procurement summary records whose carbon footprint is locked.
- Scope 3 procurement item records whose carbon footprint is locked.

To delete linked data

1. Unlock any locked carbon footprints.
2. To unlink a scope 3 procurement summary:
    1. Clear the scope 3 procurement item records’ procurement emissions factor set lookup.
    2. Clear the scope 3 procurement summary record’s procurement emissions factor set lookup.
3. To remove a scope 3 procurement summary, delete the record using the actions menu or from the record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Deleting a scope 3 procurement summary record also deletes any related scope 3 procurement item records.