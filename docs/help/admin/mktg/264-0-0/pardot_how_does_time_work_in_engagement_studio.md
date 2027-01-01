---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a057f64d5ba58a7ea6b71af45999db95fd650a2168c025b1b012a6a9cc36b2
title: How Wait Periods Work in Engagement Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_how_does_time_work_in_engagement_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_how_does_time_work_in_engagement_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c843ad374f544e50cf1e038068050c72a11306d33ea9367010f9023bf9d5e04e
description: When you add or edit a program step, you can choose to hold prospects for a specific period before moving them to the next step. How wait periods function in a program depends on whether the step is a trigger, action, or rule.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How Wait Periods Work in Engagement Programs

When you add or edit a program step, you can choose to hold prospects for a specific period before moving them to the next step. How wait periods function in a program depends on whether the step is a trigger, action, or rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

## Wait Options

The options available for waits depend on the type of step you’re working with. Action and rule steps can be evaluated immediately or after a specific period of time. For email send actions only, you can specify the date that you want the email to be sent. If no date is specified, the email is scheduled to send immediately when the prospect lands on the step.

Triggers wait for a prospect to take action, so you have the option to set a specific wait time or a maximum wait time. If the trigger occurs within a specific wait time, Engagement Studio still waits the full time before moving the prospect to the next step. If the trigger occurs during a maximum wait time, the prospect moves to the next step as soon as the trigger is met.

This table defines the different wait period options and shows which steps each is available for.

  
| Wait Option | Available In | Evaluates |
| --- | --- | --- |
| Immediately | Action Steps, Rule Steps | When the prospect lands on the step. |
| Wait | All Steps | After the specified amount of time. |
| Up to a max of | Trigger Steps | After the specified amount of time. If the trigger is met during the wait, the prospect moves to the next step immediately. |
| On date | Send Email Action Step Only | On the specified date. If the prospect lands on the step after the specified date, the email isn’t sent to them and they move to the next step. |

## Pausing an Engagement Program

If a prospect is waiting on a step when a program is paused, the wait period is also paused. When the program resumes, the prospect remains at the step until the wait period ends. This example shows how this process works.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect lands on an email send action step with a 5-day wait period. On day 2 of the wait, you pause the program for 3 days. When you resume the program, the prospect still has the remaining 3 days of their original wait period to complete before the email sends to them.

If you change a program’s time zone and a prospect is waiting on a step when the program is paused, the wait period isn’t paused. If the program is set to send emails only during business hours, the program uses the business hours for the new time zone when it resumes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect lands on an email send action step with a 5-day wait period. On day 2 of the wait, you pause the program for 3 days to change the program’s time zone. When you resume the program, the prospect is sent the email immediately because the original 5-day wait period has elapsed.

For date-based wait periods on email send actions, waiting prospects don’t receive the email at all if the program is in a paused state on the date specified. When the program resumes, they move to the next step. This example shows how this logic works.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect lands on an email send action step, scheduled to send on May 6. You pause the program from May 4 to May 10. Because the program is paused on the scheduled send date, the prospect moves to the next step when the program resumes and they don’t receive the May 6 email at all.

If a wait time is removed while the program is paused, prospect activity is evaluated from the time the prospect landed on the trigger step to the amount of time the program was paused. Depending on the circumstances, waiting prospects can automatically be sent down the “no” path for the trigger action when the program is resumed. This example shows how this logic works.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect lands on a trigger step, clicks the trigger link after 3 hours, and enters a 5-day wait. You pause the program, remove the wait time, then resume the program after 1 hour. The system evaluates the prospect’s activity for only the first hour after they land on the trigger step because that’s how long the program was paused for. The waiting prospect didn’t take any action during the first hour, so they’re sent down the “no” path for the trigger action.