---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2eecdb34c6905ce32678e92df68ebbbdf8526253a29dfd6232bc7f224735258
title: Delete Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/basics_deleting_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.basics_deleting_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cc7215e3f016b4b7d504b52520113860fe76443b41b50507076d66cdc4fa27d
description: For some kinds of objects, deleting one record affects other, related records.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Delete Records

For some kinds of objects, deleting one record affects other, related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43705e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43705e58 ">To delete records: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43705e58 ">Delete on the object for the kind of record you’re
              deleting</td>

          </tr>
        </tbody>
      </table>

Before you delete a record, check whether there are related records. For example, if you delete an account or contact, all associated assets are also deleted.

1. Find and open the record you want to delete.
2. Click **Delete**.