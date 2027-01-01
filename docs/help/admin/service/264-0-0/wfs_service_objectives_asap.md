---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6660098d39f0b4c0fc3daf34b18924044e76581fb398668681c0049c7002ae9
title: "Workforce Scheduling Service Objective: ASAP"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_service_objectives_asap.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_asap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8e28e125a40f278e9afb8dd28ae3069e0f0181b3dc0a8fa28a0f9697f2128cd
description: Use the Workforce Scheduling ASAP objective to instruct the scheduling engine to prioritize scheduling an appointment at the earliest possible time. Scheduling appointments as soon as possible improves customer satisfaction and SLA adherence and allows for a more utilized schedule with less resource idle time. This objective is relevant for field scheduling only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Service Objective: ASAP

Use the Workforce Scheduling ASAP objective to instruct the scheduling engine to prioritize scheduling an appointment at the earliest possible time. Scheduling appointments as soon as possible improves customer satisfaction and SLA adherence and allows for a more utilized schedule with less resource idle time. This objective is relevant for field scheduling only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

This objective prioritizes scheduling an appointment as early as possible within the appointment’s earliest-start and due-date window. It grades earlier slots higher than later ones. Use this objective to fill schedule gaps and cut the elapsed time between appointment creation and completion.

Include the ASAP objective in a scheduling policy and define a weight to control how much the scheduling engine prefers scheduling an appointment to an earlier date or time over other scheduling preferences, such as minimizing travel time. When you use the ASAP objective to prioritize scheduling an appointment at the earliest possible date or time, consider also how its weighting affects other scheduling goals (service objectives).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note We recommend that you include the ASAP objective in all scheduling policies with a weight of at least 1. This way you can make sure that, with all other variables being equal, the scheduling engine prefers to schedule work sooner rather than later.

The earliest date or time an appointment can be scheduled is represented as the latest value of either the current date or time, the appointment’s earliest start permitted date or time, the appointment arrival window start time, or the optimization horizon start time (when you’re using an optimization service). This value represents the earliest logical time the appointment can be scheduled. The ASAP objective scores earlier scheduling options higher than later ones.

For example, consider an appointment with

- Earliest Start Date: January 1, 2024, at 8:00 AM
- Due Date: January 30, 2024, at 8:00 PM

The current time is January 7, 2024, at 12:00 PM, and the optimization horizon is from January 10, 2024, at 5:00 AM to January 17, 2024, at 5:00 AM.

In this scenario, the earliest time the optimizer can schedule the appointment is the start of the optimization horizon on January 10, 2024, at 5:00 AM. Assuming all other factors remain the same, scheduling an appointment at this time receives a higher score than scheduling an appointment on January 10, 2024, at 6:00 AM.

The ASAP objective is graded on a scale of 0 to 30 days in the future, where the earliest date/time described in the example is considered as 0. Understanding this scale is important when you consider the weighting of this objective relative to other objectives. For example, scheduling an appointment 1 day in the future versus 28 days has a significant difference on the 0 to 30 day scale. However, if all your appointments have 2-hour appointment windows, scheduling an appointment earlier in the 2-hour appointment window versus later in the appointment window has a less pronounced difference on the 0 to 30 day scale.

Using the 0 to 30 day scale, each minute that an appointment is scheduled after the earliest possible scheduled time is penalized, even minutes greater than the 30-day scale. The penalty is calculated as X minutes divided by the 30-day scale (30 days × 24 hours per day × 60 minutes per hour). The total penalty points are multiplied by the weight of the ASAP objective in the scheduling policy used to contribute to the resulting score of the schedule for that appointment.

This calculation can be used to equate to the penalty per minute of added travel time in the Minimize Travel Time objective.

#### See Also

- [Create and Manage Service Objectives in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_manage.htm&release=264.0.0&type=5 "Add service objectives to a scheduling policy to represent your business priorities. The scheduling engine grades candidate schedules against the objectives you assign and their relative weights.")