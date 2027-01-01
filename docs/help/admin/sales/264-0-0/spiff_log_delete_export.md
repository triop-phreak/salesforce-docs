---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29a9fb947204f919926544b8efc81ad1eb20745899a22b3297eef901d0a6bf11
title: Delete a System Activity Log Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_log_delete_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_log_delete_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5727ca443cab906b7361e265dc8b601df1c11957da1285fd32eea90665d4f339
description: Remove a System Activity Log export you no longer need.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a System Activity Log Export

Remove a System Activity Log export you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47587e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47587e78 ">To delete a System Activity Log export:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47587e78 ">System Activity Log: View</td>

          </tr>
        </tbody>
      </table>

Deleting an export removes the ZIP file permanently. The deletion is irreversible, but the underlying System Activity Log data is retained. You can create a new export at any time to retrieve the same data again. Spiff records each deletion as an Export Deleted event in the System Activity Log, so there is a full audit trail of export management actions.

1. From the Admin menu, select **System Activity Log**, then select the **Exports** tab.
2. Find the export you want to remove.
3. Hover over the export row, then click the **Delete Export** icon.
4. Confirm the deletion when prompted.
    
    The export is immediately and permanently removed from the Exports tab. Spiff generates an Export Deleted event in the System Activity Log that records the export ID.