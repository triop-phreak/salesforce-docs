---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7faf1e6577304c0b86459ca4e13163b4daeaad61bf408e6f0594d1e6d02faca9
title: Create and Plan an Enablement Coaching Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_create_and_plan_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_create_and_plan_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afa8b567c0e23fd09f24ef1a706a3253d4ea0a560e8d17580c54b99f34092c2c
description: Schedule a coaching evaluation, select its assessment, assign one coachee, and optionally relate visits. The coach and assessment definition become read-only after creation, and the coachee becomes read-only after assignment.
products:
  - Life Sciences
release: "264"
---
# Create and Plan an Enablement Coaching Event

Schedule a coaching evaluation, select its assessment, assign one coachee, and optionally relate visits. The coach and assessment definition become read-only after creation, and the coachee becomes read-only after assignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d66607e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66607e68 ">To create and manage coaching events:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66607e68 ">Manage Enablement Coaching</td>

          </tr>
        </tbody>
      </table>

## Create an Enablement Coaching Event

Create and schedule an Enablement Coaching event with an active assessment definition.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Click **New**.
3. Enter a name for the enablement coaching event.
4. For Status, select **Planned**.
5. Select an active Assessment Definition.
6. Select a planned start date and time. By default the event is created for a 30 minute duration.
7. Save your changes.

## Create an Enablement Coaching Event from Calendar

Schedule an Enablement Coaching event directly from Calendar.

1. From the App Launcher, find and select **Calendar**.
2. Click the plus icon, or click an empty slot on the calendar grid.
3. Select **Enablement Coaching**.
4. On the New Enablement Coaching window, complete the required fields.
    
    1. Enter a name for the enablement coaching event.
    2. For Status, select **Planned**.
    3. Select an active Assessment Definition.
    4. Select a planned start date and time.
    
    By default the event is created for a 30 minute duration.
5. Save your changes.

## Add a Coachee

Assign an employee as the coachee for a planned Enablement Coaching event.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Select an enablement coaching event that’s in Planned status.
3. Select the Evaluation tab, and then click **Add Coachee**.
4. For Coachee, select the employee you want to add as the coachee for the event.
5. Click **Add**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If you can’t find the employee in the search results, ask your Salesforce admin to check the Coach User Profile settings.

## Add Related Visits

Relate field visits to an Enablement Coaching event to provide context for the evaluation.

1. From the App Launcher, find and select **Enablement Coachings**.
2. Select an enablement coaching event that’s in Planned status.
3. Select the Related tab.
4. In the Enablement Coaching Sessions section, click **New**.
5. For Related Record, select the related visit.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Similarly, add all other visits related to the enablement coaching.