---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 864f2c40a2ae61780971707977b50356821b72b3fb225d14955db3a875a09108
title: Add or Edit Task Status Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_task_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_task_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e4d0ec407fda8f79d2319b2516e6e41b2c3910539e6f3126d7825a81a7e0000
description: You can change the values that appear in the Status field that shows the progress or measures the completion of a task.
products:
  - Health
release: "264"
---
# Add or Edit Task Status Values

You can change the values that appear in the Status field that shows the progress or measures the completion of a task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Task, go to Fields & Relationships.
2. Click **Status**.
3. To add a value to the Task Status Picklist Values list, click **New**.
4. Add one or more picklist values in the text box. Put each value on its own line.
5. Select Care Plan Task so that the new values are associated with the care plan.
6. Click **Save**.
7. To change the order in which the values display in the picklist, click **Reorder**.
8. To specify a default value for the picklist, select the Default checkbox for that status.
9. To select a value that closes the task, select the Closed checkbox for that status.