---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52eaa11c40f0fe8b8b5659d36148110ebdc063cf9895e784e066ad65452e9104
title: Turn on the Workflow Trigger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_enable_generic_workflow_trigger.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_enable_generic_workflow_trigger.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc61e82869200c94fd5c8cc553f58d4bd4f73bcac6fd55a7605e2df15d5c12fc
description: For triggering the workflow, turn on the StagePathPermissionsHandler trigger.
products:
  - Life Sciences
release: "264"
---
# Turn on the Workflow Trigger

For triggering the workflow, turn on the StagePathPermissionsHandler trigger.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33456e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33456e66 ">To turn on the workflow trigger:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33456e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Trigger Handler Administration**.
3. Search for **StagePathPermissionsHandler**, and turn it on.