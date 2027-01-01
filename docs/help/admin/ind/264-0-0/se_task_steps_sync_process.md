---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6abe389d0e5944f7bd5feac070da04cee5f4595659fa61ac66a295dc47ef159e
title: Initiate a Sync Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_steps_sync_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_steps_sync_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 993a257f279ad4f94d3860119cfcfa303cb883ed891b22008710d1b22b6e5dec
description: Initiate a sync process for the Consumer Goods offline mobile app, including the Initial Sync performed after installation.
products:
  - Consumer Goods
release: "264"
---
# Initiate a Sync Process

Initiate a sync process for the Consumer Goods offline mobile app, including the Initial Sync performed after installation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4995e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4995e68 ">To sync data from the Consumer Goods offline mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4995e68 ">CGCloud Sales User</td>

          </tr>
        </tbody>
      </table>

1. Connect and download content in the mobile app:
    1. Load configuration and tracked object metadata.
    2. Initialize the database.
    3. Migrate and initialize scheduled jobs.
2. Upload and download data:
    1. Evaluate named queries and tracked objects.
    2. Download tracked object records.
        
        If the sync is Initial Sync, you have no data to upload.
3. Configure the mobile app and download named fetch tree (NFT) data.