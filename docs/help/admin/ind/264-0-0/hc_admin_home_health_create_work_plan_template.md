---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2df9bece3810265c7a1292b7c2183d436cb63f561c1f143f2d167a7f39f9aecd
title: Create Work Plan Templates for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_work_plan_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_work_plan_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9baaec039b32491a0b1dd7387e11e98abed0e6e9aeb7e997e567a084fadd376
description: Each work plan template record represents a group of tasks that a field resource must perform as part of a visit.
products:
  - Health
release: "264"
---
# Create Work Plan Templates for Home Health

Each work plan template record represents a group of tasks that a field resource must perform as part of a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35452e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35452e63 ">To create work plan templates</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35452e63 ">Create on work plan templates</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Plan Templates**.
2. Enter a name and description for the work plan template and select **Active**.
3. Specify a whole number value for the Relative Execution Order field. This value determines how the different groups of tasks are sorted on the field resource’s mobile page.
4. Save the record.

Next, create tasks for this group using the Work Plan Template Entry object.