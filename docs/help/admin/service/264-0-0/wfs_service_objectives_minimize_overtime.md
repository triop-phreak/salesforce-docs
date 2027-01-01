---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cea6afa4cba8ec6fa8736e6b3be369429ec6ea301ed2cb796548c2b6dfe77fb8
title: "Workforce Scheduling Service Objective: Minimize Overtime"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_service_objectives_minimize_overtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_minimize_overtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24f7a2f69d832f70a2cd65cec415e565b32ce2a5ceb0356469ce77306d0e9aa5
description: Use the Workforce Scheduling Minimize Overtime objective to reduce the duration of time that appointments are scheduled into extended hours. Scheduling during overtime hours is generally less desirable than during standard working hours because overtime usually comes at a higher cost and causes strain on service resources. This objective is relevant for field scheduling only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Service Objective: Minimize Overtime

Use the Workforce Scheduling Minimize Overtime objective to reduce the duration of time that appointments are scheduled into extended hours. Scheduling during overtime hours is generally less desirable than during standard working hours because overtime usually comes at a higher cost and causes strain on service resources. This objective is relevant for field scheduling only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Include this objective in a scheduling policy to control how much you trade off other scheduling preferences to reduce overtime used for scheduling. Overtime hours are represented by Extended time slots in operating hours or Extended shifts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note An Extended time slot or shift is considered as overtime only if it’s created immediately after a normal time slot or shift. For example, an 8:00 AM to 5:00 PM normal time slot and 5:00 PM to 7:00 PM extended time slot. If an extended time slot or shift is created before normal working hours, between two normal working hours, or not immediately following normal working hours, it isn’t considered as overtime by this objective.

During schedule creation, the objective calculates the amount of overtime added to the schedule. Added overtime means the objective considers only the difference in total overtime between the old schedule and the new schedule. For example, a new appointment needs to be scheduled, and three options for the appointment exist.

- Option 1: Overall overtime added to the schedule is 65 minutes.
- Option 2: Overall overtime added to the schedule is 38 minutes.
- Option 3: Overall overtime added to the schedule is 0 minutes (no overtime).

Of the three options, option 3 is preferred, because the difference in overtime is the lowest out of all available options (0 minutes).

Every minute of an appointment scheduled in Extended time is considered as overtime. This time also includes any:

- Travel time during Extended time, unless it’s within the parameters configured in the Resource Availability rule to allow for travel to home at the resource’s expense.
- Break time that takes place during Extended time.

Each minute of Extended time that’s used is penalized. The penalty can be calculated as x minutes in Extended time divided by a 2-hour scale (2 hours × 60 minutes per hour). The total penalty points are multiplied by the weight of the Minimize Overtime objective in the scheduling policy to determine the resulting score of the schedule for that appointment.

#### See Also

- [Create and Manage Service Objectives in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_manage.htm&release=264.0.0&type=5 "Add service objectives to a scheduling policy to represent your business priorities. The scheduling engine grades candidate schedules against the objectives you assign and their relative weights.")