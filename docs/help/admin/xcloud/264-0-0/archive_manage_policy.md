---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75754c2df73938dcc6ea9f5e6dc193e9ae05aec26c2d0919f91c2899c1323dab
title: Publish and Manage a Legacy Salesforce Archive Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_manage_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 937219ea673ad9b496f19d1fa9f319ff0c768d778df02dafdde97972c2627257
description: To add your Legacy Salesforce Archive policy to the job queue, publish it. You can also edit, delete, or immediately run a policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Publish and Manage a Legacy Salesforce Archive Policy

To add your Legacy Salesforce Archive policy to the job queue, publish it. You can also edit, delete, or immediately run a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150177e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150177e66 ">To create, edit, and schedule Archive Policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150177e66 ">Manage Archive Policies</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Legacy Salesforce Archive. Read about the Archive managed package in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Make sure to publish your policy each time you update its object configuration. Otherwise, your changes aren't saved.

1. From the Archive Policies page, select the policy that you want to manage.
2. Select an option for your policy.
    
    ![Policy management options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/archive_manage_policy_actions.png)
    
    - **Edit** opens a window where you can change the policy name, description, and run frequency.
    - **Publish** saves any recent changes to your policy and puts it in the job queue. Make sure to publish your policy each time you update it. Publishing also reactivates policies that were previously deactivated.
    - **Deactivate** removes the policy from the job queue. The policy doesn't execute until you republish it. You can only deactivate policies that are published.
    - **Delete** removes the policy from your org. Deleted policies can't be recovered.
    - **Run Now** creates a new job session for the policy with an immediate runtime. If there's no other job in progress, the new job runs within five minutes after it's created. If another job is already in progress, the new job starts running afterwards.