---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8211cb5feb9ea8d1922ed39a11511525e91cd5db37779ba2732ca7f1b34eaff
title: Deactivate a Developer Edition Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_deactivate_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_deactivate_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df43c84cfc0fcce25aa7d8ceea76445ec168c78b9fc8ad52ac7cf3af02bab8c
description: When a Developer Edition org has outlived its usefulness and it’s time to move on, you can deactivate it or allow it to expire.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Deactivate a Developer Edition Org

When a Developer Edition org has outlived its usefulness and it’s time to move on, you can deactivate it or allow it to expire.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128132e37">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128132e37 ">To view company information</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128132e37 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128132e37 ">To deactivate an org</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128132e37 ">Modify All Data</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
2. Click **Deactivate Org**.
3. Enter the org name to confirm its deactivation.
4. Click **Deactivate Org**.

If the org has released a managed package, you can’t deactivate it. Contact Salesforce Customer Support for assistance.

 
| Days after DE Org Deactivation | Can I Reactivate the Deactivated Org? |
| --- | --- |
| From 1 through 30 | Yes. You can change your mind and reactivate the org via Setup. |
| From 31 through 60 | Yes. The org is locked, but you can contact Salesforce Customer Support to reactivate the org. |
| From 61 and later | No. The org is permanently deleted and can’t be reactivated. |