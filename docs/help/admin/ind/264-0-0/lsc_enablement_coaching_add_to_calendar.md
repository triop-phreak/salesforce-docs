---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea115339812e0267f22270195f1f8e2e78f39a3f37c43aa308fadbf38f70648
title: Add Enablement Coaching to Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_add_to_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_add_to_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3208b9c448ea4fec1dcf58ed7ea37fc97ed5cce17c0b9c1ab415a06d5966f238
description: Show Enablement Coaching events with other field activities in Calendar.
products:
  - Life Sciences
release: "264"
---
# Add Enablement Coaching to Calendar

Show Enablement Coaching events with other field activities in Calendar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Before you add enablement coaching events to Calendar, configure the event metadata and make the Calendar tab available to coach and coachee profiles.

## Create a Calendar Event

Define the Calendar event metadata that identifies Enablement Coaching events.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Planner** and then select **Calendar Event**.
3. Click **New**, and then complete the fields to create a calendar event for Enablement Coaching.
    1. For Event Label, enter Enablement Coaching.
    2. For Developer Name, enter EnablementCoaching.
    3. For Color, enter #FEC8D4.
    4. For DML Instance Class, enter CalendarEnablementCoachingEventDML.
    5. For Object Type, enter EnablementCoaching.
    6. For Override Color Field, enter ColorEnablementCoaching.
    7. For Modal Title Custom Label Field, enter EventEnablementCoaching.
    8. Select **Is Active**.
4. Save your changes.

## Turn On Enablement Coaching in Calendar

Show Enablement Coaching events in Calendar for coaches and coachees.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Planner** and then select **Planner Settings**.
3. Select **Enable Enablement Coaching**.
4. Save your changes.

## Turn On the Calendar Tab for Coach and Coachee User Profiles

Make the Calendar tab available by default for coach and coachee user profiles.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a coach or coachee profile, and click **Edit**.
3. In the Custom Tab Settings section, for Calendar, select **Default On**.
4. Save your changes.