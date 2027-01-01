---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f35b9b2f3af7f3e801114a1d81707bd20553002d20b2dcfba15db0000cb8a4e
title: Exclude Files and Attachments from Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_exclude_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_exclude_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4921db7983c5b3d1ca54bb5d0597627be2d9b09a1dfa210901dab15d48441962
description: Backing up files and attachments makes sure that backups are as true and accurate as possible for recovery. If backups of files and attachments aren’t necessary in your case, you can remove them for improved backup times.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Exclude Files and Attachments from Backups

Backing up files and attachments makes sure that backups are as true and accurate as possible for recovery. If backups of files and attachments aren’t necessary in your case, you can remove them for improved backup times.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155191e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155191e74 ">To exclude files and attachments from a backup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155191e74 ">Manage Backup of Files and Attachments</td>

          </tr>
        </tbody>
      </table>

To exclude files and attachments from your backups:

1. In Salesforce Backup & Recover Next, click the **Settings** tab.
2. From the navigation bar on the left, click **Files and Attachments**.
3. Turn off **Include Files and Attachments**.