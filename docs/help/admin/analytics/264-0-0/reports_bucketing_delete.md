---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829afcd361f8cabf10ed7702939679240cab23ffc459502409f9051ca7bd3052
title: Delete a Bucket Column
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_bucketing_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_bucketing_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc5db3485ec3aa14b699f75c7d5e2f239204447ea64609e63b9058354f26efdb
description: When you no longer need a bucket column, delete it.
products:
  - Cross Cloud
release: "264"
---
# Delete a Bucket Column

When you no longer need a bucket column, delete it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d40282e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40282e78 ">To add, edit, or delete a bucket column in
              private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40282e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Create and Customize Reports </dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40282e78 ">To add, edit, or delete a bucket column in
              public and private reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40282e78 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">
                  <p style="margin-bottom:0;">Report Builder OR Report Builder (Lightning
                    Experience)</p>
                </dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

Deleting a bucket column doesn’t affect the source fields. Deleting a bucket column from the report preview also deletes it from the Columns section. If you accidentally delete a bucket column, undo the delete action to retrieve it.

1. Edit the report.
2. From the report preview, find the bucket column you want to delete and click **![the more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/dropdown.png)** | **Delete Bucket Column**. Alternatively, find the bucket column in the Columns section and click **X**.
3. Click **Save**.

The bucket column is deleted.