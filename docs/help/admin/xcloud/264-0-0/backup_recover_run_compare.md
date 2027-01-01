---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6901087b85a943c8d0f0de36460cdf7ce219ca9247a687aaa381dd730cb4abda
title: Compare Your Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_run_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_run_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dceb319ce5c8613311dbd70bfab136a98dfbf34a2ccb04ecad4f1dad51fb2d2f
description: Identify record changes between two Salesforce backups by comparing them. Quickly spot additions, modifications, and deletions to ensure data accuracy and integrity.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Compare Your Backups

Identify record changes between two Salesforce backups by comparing them. Quickly spot additions, modifications, and deletions to ensure data accuracy and integrity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85600e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85600e74 ">To run compare:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85600e74 ">Run Compare</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85600e74 ">To view compare reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85600e74 ">View Compare</td>

          </tr>
        </tbody>
      </table>

1. Click the **Activities** tab.
2. Click **Compare**.
3. Select the two backups to compare. By default, the last two backups are selected.
4. Select whether to compare **All Objects** in the backups or **Specific Objects**. If you select Specific Objects, enter the objects to compare.
5. Click **Compare**.

The compare begins and is added to the Activities list. When complete, view the final compare report from the Activities list.

- **[View Compare Results](https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_view_compare.htm&release=264.0.0&type=5)**  
    The compare report shows the record changes, including additions, modifications, and deletions, between objects in two different backups.