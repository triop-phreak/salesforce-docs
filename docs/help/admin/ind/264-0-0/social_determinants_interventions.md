---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 297d6cb2adc62468aa1548ba72e55cba9d3ca9ce10d9cc5d8b3698ae424cf099
title: Add Care Interventions to Address Barriers to Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/social_determinants_interventions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.social_determinants_interventions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02df02adf89393e172b5f86b69025ba70caa66c239f1410021d49cbc60a4fcf6
description: An intervention is a task you create to address one or more aspects of the related barrier. For example, if someone can’t get to the grocery store, you can create a task to sign them up for a meal delivery service. You can assign the task to a person, and set a due date, status, and priority. Optionally, you can add a contact and relate the task to an account.
products:
  - Health
release: "264"
---
# Add Care Interventions to Address Barriers to Health

An intervention is a task you create to address one or more aspects of the related barrier. For example, if someone can’t get to the grocery store, you can create a task to sign them up for a meal delivery service. You can assign the task to a person, and set a due date, status, and priority. Optionally, you can add a contact and relate the task to an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the account’s record page, scroll down to Barriers. Edit an existing Barrier.
    
    To create care intervention tasks associated with a care barrier, click **Save Barrier and Create Intervention** when you save the care barrier.
2. For Assigned To, select the name of the person that the task is assigned to. The task appears in that person’s task list.
3. Select a status for the task.
4. Select Care Intervention Type for the task type.
    
    Add picklist values to the TaskType field from the Activity object. If you or your admin created a SocialDeterminant record type for the Task object, make the new picklist values available for it. The SocialDeterminant record type drives the Task page layout that's used in the Care Determinants component.
5. Enter a task subject, such as Arrange for child care during appointment.
6. Select the name of the person who must complete the task.
7. For Due Date, select a date by which the task must be completed.
8. Relate the task to the patient or member’s account or you can create one, if necessary.
9. Select a priority for the task.
    
    High-priority tasks are flagged for greater visibility.
10. Select a care intervention type.
11. Add any comments that pertain to the task.
12. Click **Save Intervention**.