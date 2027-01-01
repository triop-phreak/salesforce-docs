---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bcbc0510cd7e91edeb8fe2f526bfff2f995a4bd47f4db857edb869e6c58d333
title: Keep Manual Shares When Transferring Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_keep_manual_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_keep_manual_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb30da6103cca91e103e6681fbb05f764aab3c7738753e2e6467020f73fa7abc
description: By default, when ownership of a record is transferred, Salesforce deletes manual shares on the record, which can cause users to lose record access. Enable the “Keep manual shares when transferring records” setting to retain manual shares when a record’s owner changes.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Keep Manual Shares When Transferring Records

By default, when ownership of a record is transferred, Salesforce deletes manual shares on the record, which can cause users to lose record access. Enable the “Keep manual shares when transferring records” setting to retain manual shares when a record’s owner changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54577e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54577e77 ">To modify sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54577e77 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Click **Edit** in the Organization-Wide Defaults area.
3. Select **Keep manual shares when transferring records**.
4. Save your changes.

#### See Also

- [Manual Sharing](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records.htm&release=264.0.0&type=5 "Manual sharing allows users to share individual records with other users, public groups, and roles.")
- [Transfer Records](https://help.salesforce.com/s/articleView?id=xcloud.data_about_transfer.htm&language=en_US)