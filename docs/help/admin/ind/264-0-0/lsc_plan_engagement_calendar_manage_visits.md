---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a08edc933e1e849467391b44d57d10f6e8d5bf5ef673256608f2c1a28f459691
title: Manage Visits in Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_plan_engagement_calendar_manage_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_plan_engagement_calendar_manage_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deec3decb28f5fdf150cf1150ec35830567503af37b96ea73e2ea5247aa01891
description: Learn how to manage your visits directly from the calendar, including how to create, reschedule, and delete them.
products:
  - Life Sciences
release: "264"
---
# Manage Visits in Calendar

Learn how to manage your visits directly from the calendar, including how to create, reschedule, and delete them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Create a Visit

Create visits from the calendar using several intuitive methods. Simply drag an account from the account list to the calendar grid, tap + on the calendar grid, or long tap (tap and hold) an empty slot.

When you drag and drop an account to a time slot, the visit is automatically scheduled for the account's preferred address. If there isn't a preferred address, the primary address is used. You can also view all addresses for an account and drag a specific address to the calendar.

The Calendar helps you choose the optimal time for a visit by showing your best time, provider’s best time, appointment time, and unavailable time, and colleague visits with the same account in the background.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can’t schedule a visit during your time off territory, unless it is allowed by your time off territory overlapping rules. If your Salesforce admin has configured rules to prevent visits from being scheduled to close to each other, you'll get a warning or error if you try to create a visit for an account that already has one scheduled within the period specified by the admin.

## Reschedule a Visit

Move a visit on the calendar grid to reschedule it to a new time. To reschedule a visit, simply drag it to the new time slot on your calendar.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You’ll get a warning or error message if the move isn't possible according to the validation rules set up by your Salesforce admin.

## Preview and Delete a Visit

Preview a visit to confirm the details and delete it from the calendar. Tap the visit on the calendar grid to open the preview. From there, you can confirm or delete the visit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can't delete a submitted or signed visit, a visit with an attendee signature, or a shared visit where you were added as a visitor. If you delete a remote visit, cancellations are emailed to the account and attendees.