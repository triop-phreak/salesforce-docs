---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf7835806f93f06a5db3fb21f969a237d69e66c9b6f2759373cdd9a226520a0
title: Publish and Manage a Data Management Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_data_management_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_data_management_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67b225ac90f865924fbe181db6f752cb235f24615ae728d45f245f8b91e7a27d
description: To add your policy to the job queue, publish it. You can also edit, delete, or immediately run a policy.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Publish and Manage a Data Management Policy

To add your policy to the job queue, publish it. You can also edit, delete, or immediately run a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17725e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17725e46 ">To create, edit, and schedule Data Management Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17725e46 ">Manage Privacy Center Policies</td>
          </tr>
        </tbody>
      </table>

To manage your policy:

1. From the Privacy Policies page, select the policy that you want to manage.
2. Select an option for your policy.
    
    ![The Edit, Deactivate, Publish, Delete, and Run Now options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/privacy_center_manage_dm_policy.png)
    
    - **Edit** opens a window where you can change the policy name, description, and run frequency. Additionally, under Action on Associated Records, you can manage policy-level record deletion settings.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
        
        Note If a setting is enabled at the policy level, it’s applied to all objects on the policy, and you can no longer edit the setting at the object level. If you want to apply the setting only to certain objects, don’t select it at the policy level. For more information, see [Mask or Delete Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.mask_delete_data_management_policies.htm&release=264.0.0&type=5 "Define how an object’s records are masked or deleted from your org, and determine how related files and attachments are handled.").
    - **Publish** saves any recent changes to your policy and puts it in the job queue. Make sure to publish your policy each time you update it. Publishing also reactivates policies that were previously deactivated.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
        
        Note The Publish action can sometimes take a minute or longer. A confirmation message appears when the process completes.
    - **Deactivate** removes the policy from the job queue. The policy doesn’t execute until you republish it. You can only deactivate policies that are published.
    - **Delete** removes the policy from your org. Deleted policies can’t be recovered.
    - **Run Now** creates a new job session for the policy. If there’s no other job in progress, the new job starts running within five minutes after it’s created. If another job is already in progress, the new job starts running afterwards.