---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 586d38ca8560421d622e322db486338b62d3db6f9c3c3baf312d1f5fe5cdf632
title: Assign the Salesforce Backup & Recover Next Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59299b41d37636f37d64299732ae3de2c07d245a5dde4c0a2e06e85262aa5b62
description: Use Backup & Recover Next permissions so that users can run backups, configure specific settings, and run Backup & Recover Next activities. Assign them to profiles or permission sets to give your users the specific permissions that they need in Backup & Recover Next.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Assign the Salesforce Backup & Recover Next Permissions

Use Backup & Recover Next permissions so that users can run backups, configure specific settings, and run Backup & Recover Next activities. Assign them to profiles or permission sets to give your users the specific permissions that they need in Backup & Recover Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191064e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191064e74 ">To assign permission sets:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191064e74 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

A permission set that grants all the Backup & Recover Next permissions is available for users. To assign access:

1. From Setup, in the Quick Find Box, enter `Users`, and select **Users**. Then select the user that you want to grant admin access to Salesforce Backup & Recover Next.
2. From Permission Set Assignments, click **Edit Assignments**.
3. Under Available Permission Sets, select **BackupRecoverSuperAdmin**, click **Add** and then save.

These permissions are only available with Salesforce Backup & Recover Next.

 
| Permission | Use |
| --- | --- |
| Run Backup | Enable the backup policy. |
| Manage Backup Exclusions | Add or remove exclusion rules. |
| Manage Backup of Files and Attachments | Include or exclude files and attachments from backups. |
| Manage Backup Retention Policy | Edit backup retention policy. |
| Manage Backup Schedule | Update when the backup runs. |
| Run Compare | Initiate a compare between backups. |
| Run Restore | Initiate a restore from a backup to the org. |
| View Compare | View compare activities in the Activities list. |
| View Restore | View restore activities in the Activities list. |
| View Backup & Recover Audit Logs | View audit logs. |
| Download Backup & Recover Audit Log | Download audit logs. |
| View Backup Exclusions | View backup exclusions settings. |
| View Backup Files and Attachments Settings | View the Files and Attachments settings page. |
| View Backup Retention Policy | View the backup retention policy settings. |
| View Backup Schedule | View the backup schedule settings. |
| View Backup Details | View backup details in the Backup tab. |
| Access Activities Tab | View the activities tab. |
| View Region Selection | View the region selection page. |
| Manage Region Selection | Select the storage region for backups. |
| Cancel Backup | Cancel a running backup. |
| Cancel Pending Data Privacy Requests | Cancel pending data privacy requests. |
| Run Search | Initiate search across backups. |
| Submit Data Privacy Requests | Submit data privacy requests. |
| View Data Privacy Requests | View data privacy requests. |
| View Search | View search activities and results. |

#### See Also

- [_Salesforce Help_: Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)
- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)