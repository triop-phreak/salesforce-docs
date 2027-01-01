---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ac81cfa87069bf260325ef46203f753f176f9ac22d3167774260180458f08f0
title: Associate Flow to Action Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_add_flows_apt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_add_flows_apt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fa09d208c4dbcb7cfba9a35c722687893952c02ff3eb5cd7228dd286eb26905
description: Your Salesforce Admin can create flows for activities that are specific to your business and not covered as a regular Consumer Goods task type. You can then add these flows in an action plan template and your field reps can perform these activities at a store.
products:
  - Consumer Goods
release: "264"
---
# Associate Flow to Action Plan Template

Your Salesforce Admin can create flows for activities that are specific to your business and not covered as a regular Consumer Goods task type. You can then add these flows in an action plan template and your field reps can perform these activities at a store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26548e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26548e63 ">To create flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26548e63 ">Manage Flows</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26548e63 ">To use flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26548e63 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

To add flows to action plan template, ensure that while creating flows the name of your input parameter must match one of these strings:

- No parameters
- Only visitId
- Only assessmentTaskId
- Both visitId and assessmentTaskId

1. From the App Launcher, find and open **Action Plan Templates**.
2. Select the required template.
3. Click **Add Flows**.
4. Select a task flow.
5. Select **Required** if you want to make the task mandatory to perform.
6. Click **Save**.