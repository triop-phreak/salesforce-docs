---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54f86c93fda79e8d1783ac78eb8a950a9531d0923c4c5a413324d4843eea1366
title: Publish and Manage a Right to Be Forgotten Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_rtbf_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_rtbf_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4c5829d53e1e472c93bc8a9feeb6c307255c6c1c412f369f734f2cfb043490c
description: To assign a policy to a Right to Be Forgotten (RTBF) request, publish the policy. You can also edit, deactivate, or delete a policy.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Publish and Manage a Right to Be Forgotten Policy

To assign a policy to a Right to Be Forgotten (RTBF) request, publish the policy. You can also edit, deactivate, or delete a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17058e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17058e66 ">To create, edit, and run Right to Be Forgotten Policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17058e66 ">Manage Privacy Center Policies</td>

          </tr>
        </tbody>
      </table>

1. From the Privacy Policies page, select the RTBF policy that you want to manage.
2. Choose an option for your policy.
    - **Publish** saves any recent changes to your policy and activates it. Publishing your policy is required before you can assign it to an RTBF request. Make sure to publish your policy each time you update it.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
        
        Note The Publish action can sometimes take a minute or longer. A confirmation message appears when the process completes.
    - **Edit** opens a window where you can change the policy’s name or description.
    - **Deactivate** makes your policy unavailable to use with RTBF requests. If you deactivate a policy that's assigned to an RTBF request, the scheduled job session for that request is canceled.
    - **Delete** removes your policy from the org. Deleted policies can’t be recovered.