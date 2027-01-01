---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0a97f8af3bb908079dfb47173f5c2b4aaa6ba80f4f947860cfa42ff6bcc1221
title: Enable Send Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_enable_send_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_send_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08b3a3f9c22b24087df35d47848c6db2075eaafcef5b4be982d0a327514a0707
description: Allow business users to schedule single and bulk send Quick Send messages for a future time and date. Messages are scheduled and sent in the running user’s time zone. Messages must be scheduled at least 5 minutes in the future and can be canceled up to 5 minutes before the send.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Enable Send Scheduling

Allow business users to schedule single and bulk send Quick Send messages for a future time and date. Messages are scheduled and sent in the running user’s time zone. Messages must be scheduled at least 5 minutes in the future and can be canceled up to 5 minutes before the send.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15543e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15543e38 ">To enable send scheduling</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15543e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

Considerations:

- Send scheduling can’t be enabled if manual approvals are enabled and vice versa.
- Campaign sends can’t be scheduled.
- Users can’t have more than 25,000 messages scheduled for the same date and time. If more than 25,000 messages are scheduled for the same date and time, the send fails.
- If a custom send cap is defined, the sends are deducted at the time of scheduling. If the cancellation is within the same time window as the schedule, sends that are canceled before the send are credited back to the user.

To enable Quick Send scheduling, follow these steps:

1. In Salesforce, navigate to App Launcher.
2. Search for and select Distributed Marketing Administration.
3. In the Send Scheduling section, enable send scheduling.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example

1. A user has a cap of 10 sends per day. At 8:00 AM on Day 1, the user schedules 10 sends. The user can schedule more sends at 12:01 AM on Day 2.
2. A user has a cap of 10 sends per day. At 8:00 AM on Day 1, the user schedules 10 sends. The user cancels 5 sends at 2:00 PM. The user can now schedule or initiate up to 5 sends before 12:01 AM on Day 2.
3. A user has a cap of 10 sends per day. At 8:00 AM on Day 1, the user schedules 10 sends for 3:00 PM Day 3. The user can’t schedule or initiate any sends until 12:01 AM on Day 2. At 8:00 AM on Day 2, the user schedules 10 more sends for 3:00 PM on Day 3. Now the user can’t schedule or initiate any sends until 12:01 AM on Day 3. At 8:00 AM on Day 3, the user schedules 5 more sends for 3:00 PM Day 3. At 3:00 PM, 25 messages are sent. The user can schedule or initiate up to 5 more sends before 12:01 AM on Day 4.
4. A user has a cap of 10 sends per week. At 8:00 AM on Day 1, the user schedules 10 sends. The user can’t schedule or initiate any sends until 12:01 AM on Day 8.
5. A user has a cap of 10 sends per week. At 8:00 AM on Day 1, the user schedules 10 sends. The user can’t schedule or initiate any sends until 12:01 AM on Day 8. On Day 5, the user cancels 5 sends. The user can now schedule or initiate up to 5 sends before 12:01 AM on Day 8.
6. A user has a campaign with 50,000 campaign members. The user schedules two bulk sends with 25,000 individuals each for 8:00 AM on Day 1. The send fails at the scheduled time or date. Instead, the user can schedule one bulk send for 8:00 AM and the second bulk send for 8:30 AM.

#### See Also

- [How to Enable the Distributed Marketing Scheduled Sends Tab](https://help.salesforce.com/s/articleView?id=002416572&type=1&language=en_US)