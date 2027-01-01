---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 338b2f93d04c1384ce3a455d8b94597a0d8013aaf6ddfda20ed9b2d42e731d52
title: Gather Encryption Statistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_stats_gather.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_gather.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a46d2ce450ea5bca3f8ec9f326e98f5ff1b4fdd8bbafd62f1fda2a81ad9ac57
description: The Encryption Statistics and Data Sync page shows you how much of your data is encrypted by Shield Platform Encryption, and how much of that data is encrypted by active key material. Use this information to inform your key rotation actions and time lines. You can also use the Encryption Statistics page to collect information about the fields and objects you want to synchronize with the background encryption service.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Gather Encryption Statistics

The Encryption Statistics and Data Sync page shows you how much of your data is encrypted by Shield Platform Encryption, and how much of that data is encrypted by active key material. Use this information to inform your key rotation actions and time lines. You can also use the Encryption Statistics page to collect information about the fields and objects you want to synchronize with the background encryption service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18416e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18416e77 ">To view Platform Encryption Setup pages: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18416e77 ">
              <p>View Setup and Configuration
              </p>
              <p>And</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18416e77 ">To view statistics when user is not a System Admin</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18416e77 ">View permission on all encrypted objects.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18416e77 ">To gather statistics when the user is not a System Admin</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18416e77 ">Modify Metadata Through Metadata API Functions system permission</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Encryption Statistics**.
2. Select an object type or custom object from the left pane. If you see a “--” in the Data Encrypted or Uses Active Key columns, you haven’t gathered statistics for that object yet.
    
    ![Encryption statistics overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/encryption_statistics_percent.png)
3. Click **Gather Statistics**.
    
    The gathering process time varies depending on how much data you have in your object. You’re notified by email when the gathering process is finished. When your statistics are gathered, the page shows updated information about data for each object. If encryption for field history and feed tracking is turned on, you also see stats about encrypted field history and feed tracking changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

- You can gather statistics once every 24 hours, either by clicking **Gather Statistics** or running the self-service background encryption service.
- Feed Item doesn’t display statistics because it’s derived from Feed Post. Gathering statistics for Feed Post is sufficient to confirm the encryption status of both Feed Post and Feed Item.
- As described in the User Permissions section, if you assign non-admin users to a permission set with the minimum required permissions (View Setup and Configuration and Customize Application) those users will experience issues when they try to view or gather encryption statistics. To resolve, you need to provide that permission set with View permission on all encrypted objects, and then include the Modify Metadata Through Metadata API Functions system permission.
- When your org migrates to Hyperforce, to a new cell in Hyperforce, or to a different data center, your existing encryption statistics are not copied to the new org. This affects both your production org and your sandboxes.

#### See Also

- [Sync Data with Self-Service Background Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_sync.htm&release=264.0.0&type=5 "Synchronizing your data with your active key material keeps your encryption policy up to date. You can sync data in standard and custom fields, the Attachment—Content Body field, and for field history and feed tracking changes from the Encryption Statistics and Data Sync page in Setup. To synchronize all other encrypted data, contact Salesforce Customer Support.")