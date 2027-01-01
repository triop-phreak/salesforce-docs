---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f006c04a5f7ce770daedd859a7466c9f022ca5ee95b709ee5a96a4e85526768
title: Search for Terms in Your Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_recover_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_recover_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13635827652683daf0e885837c6fa9effe3dcea15eac95ae085d0c281dbab671
description: Find specific records across your backup data history. Search for records that contain a keyword or phrase and filter the search by object and backup date range. Add conditions to narrow the search results further.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Search for Terms in Your Backups

Find specific records across your backup data history. Search for records that contain a keyword or phrase and filter the search by object and backup date range. Add conditions to narrow the search results further.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Backup &amp; Recover Data and Backup &amp; Recover Files add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d86696e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86696e74 ">To search in backups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86696e74 ">Run Search</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86696e74 ">To view search results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86696e74 ">View Search</td>

          </tr>
        </tbody>
      </table>

1. Click the **Activities** tab.
2. Click **Search Data**.
3. Enter a search term. Use quotation marks for exact matches.
4. Select whether to search in **All Objects** or **Specific Objects**. If you select Specific Objects, enter the objects to search.
5. Select the backup range. Options include a specified backup, a range between two backups, or your entire backup history.
6. Select **Associated Objects** to search in Share, History, and Feed objects. These objects are excluded by default and including them can increase the search run time.
7. Click **Search**.

You can also start a search from the backup list or backup details pages to prepopulate the backup or object selection.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Search results are limited to 500 results per object and 5000 total results.

**Search Results**

A search begins and appears in the Activities list. When the search is complete, the results appear in the search activity. Search results show the records that contain your search term, separated by object. Each result shows which fields matched your search term and the range of backup dates where each record version appears. You can open a data privacy request from any record.