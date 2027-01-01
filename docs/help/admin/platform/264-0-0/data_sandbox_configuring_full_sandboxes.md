---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b12e168a290e6336193a8826718f7e5d3af31a926545f33ce4c5919f48917a9
title: Configuring Full Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_configuring_full_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_configuring_full_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d25d3e9cc58f9e251a3783fc2422eb4ba12f3336e7dcaf37bb7fc93b1111a589
description: When you create or refresh a full sandbox, you can configure it to determine what data is copied. Minimizing the amount of data you include speeds up your sandbox copy.
products:
  - Salesforce Platform
release: "264"
---
# Configuring Full Sandboxes

When you create or refresh a full sandbox, you can configure it to determine what data is copied. Minimizing the amount of data you include speeds up your sandbox copy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8463e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8463e73 ">To view a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8463e73 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8463e73 ">To create, refresh, activate, and delete a Full sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8463e73 ">Manage Sandboxes</td>

        </tr>
      </tbody>
    </table>

- Decide whether to include field tracking history.
- By default, Chatter data isn’t copied to your sandbox. Chatter data includes feeds and messages. Select **Copy Chatter Data** if you want to include it.
- The setup audit trail history of your production org isn’t copied to your sandbox. The audit trail for your sandbox org starts when you begin to use it.
- Archived activities (tasks and events that aren’t available because they’re over a year old) and user password history aren’t copied.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Don’t increase the default selections unless special circumstances require it. Large amounts of data can significantly lengthen the time it takes to copy your sandbox.