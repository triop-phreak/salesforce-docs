---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b69b4ee2285e29e6c86f84ab1019c4edb4e0ee1d84a31bf4c92d3ba55ed1854a
title: Set Up the Milestone Tracker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_milestone_tracker.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_milestone_tracker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe3b77c6c46acd8f7ab08562ca4e2b9f0da2cf392793d83c594e7237ebc85b7a
description: The milestone tracker gives support reps a complete view of upcoming and completed milestones, and displays countdowns for active and overdue milestones. Add it to the case feed, work order feed, a custom page, or the Service Console.
products:
  - Service Cloud
release: "264"
---
# Set Up the Milestone Tracker

The milestone tracker gives support reps a complete view of upcoming and completed milestones, and displays countdowns for active and overdue milestones. Add it to the case feed, work order feed, a custom page, or the Service Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194562e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194562e57 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194562e57 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194562e57 ">To assign page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194562e57 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194562e57 ">To set how time displays in the milestone tracker:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194562e57 ">Manage Entitlements</td>

          </tr>
        </tbody>
      </table>

Often, support reps’ performance is measured by how often they meet milestones. The milestone tracker helps support reps be prepared for support deadlines by showing them:

- The time remaining until an active milestone reaches its Target Date
- The time passed since an overdue milestone’s Target Date
- A list of upcoming milestones
- A list of completed milestones

When a milestone is in progress, the milestone is represented by a green circle. The circle winds down clockwise as time elapses. The remaining time is shown in the center of the circle. When the time to complete the milestone expires, the circle turns red. The amount of time that the milestone is overdue is shown in the center of the circle. If more than 24 hours remain on a milestone, the countdown displays in days (for example, 1d). When fewer than 24 hours remain, the countdown format switches to hours/minutes/seconds.

In Salesforce Classic:

![Case Feed showing a green circle for a milestone in progress](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/milestone_tracker.png)

In Lightning Experience:

![Case Feed showing a green circle for a milestone in progress](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/entitlements/milestone_tracker_lex.png)

1. Expose the milestone tracker to support reps.
    
    In Lightning Experience, go to Lightning App Builder and add the Milestones component. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=lightning_app_builder_customize_lex_pages.htm&language=en_US) . In the Lightning App Builder, you can opt to hide the Mark Completed link from your support reps.
2. Set how the milestone tracker displays time remaining or time overdue on milestones.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note By default, the tracker displays actual hours.
    
    To make it display time remaining or time overdue in business hours, follow these steps.
    
    1. From Setup, enter Entitlement Settings in the Quick Find box, then select **Entitlement Settings**.
    2. In the Milestone Tracker section, deselect **Show the time remaining in actual hours, not business hours**.
    3. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example Suppose an active milestone’s business hours are 9 a.m. to 5 p.m. Right now, it’s 4:30 p.m. and the milestone’s Target Date is 11:00 a.m. tomorrow.

- If the milestone tracker shows the remaining time in business hours (the default setting), it displays a countdown of 2 hours and 30 minutes (4:30 to 5 p.m. today and 9 to 11 a.m. tomorrow).
- If the milestone tracker shows the remaining time in actual hours, it displays a countdown of 18 hours and 30 minutes (4:30 p.m. today to 11:00 a.m. tomorrow).