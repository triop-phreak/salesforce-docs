---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faaf8ccc7e61149b9ac36da4c6fe31867c0b9e9394076b88f6087815f40af391
title: Enable Shared Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activities_enable_shared_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activities_enable_shared_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1506ebec664379c23aa116b29f9bf2e72e36745fe0bfc63f215972d7697ee6fe
description: With shared activities, users can relate up to 50 contacts (but only 1 lead) to an event or a task.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable Shared Activities

With shared activities, users can relate up to 50 contacts (but only 1 lead) to an event or a task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130970e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130970e79 ">To enable shared activities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130970e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Activity Settings in the Quick Find box, then select **Activity Settings**.
2. Select **Allow users to relate multiple contacts to events and tasks**.
3. Click **Submit**.
4. To show related contacts on event and task detail pages, ensure that the Name related list is included on event and task page layouts. The items in the Name related list aren’t fields, so they don’t adhere to field-level security settings.

After enablement, it can take up to 48 hours for shared activities to be ready. During this process, sales reps can continue working with events and tasks. The Activity Settings page in Setup displays messages about the status and what to do if the process doesn’t finish.

#### See Also

- [_Knowledge Article_: Orgs Can't Have a Lead and a What on the Same Record](https://help.salesforce.com/articleView?id=000357025&type=1&mode=1&language=en_US)