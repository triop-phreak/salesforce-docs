---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcc2db67c83ba1aff42533c4af15c2a248e662236f89489621c16adf2351bab8
title: "Workforce Scheduling Service Objective: Minimize Gaps"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_service_objectives_minimize_gaps.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_minimize_gaps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15d66963b17583c0733f17888868d5d45985448e4f1d7fa16d79929e851bd740
description: The Workforce Scheduling Minimize Gaps service objective packs appointments into contiguous blocks by grading candidates higher when scheduling closes a gap on their day. Use Minimize Gaps to raise utilization and reduce idle time between appointments and improve resource productivity. This objective is relevant for field scheduling only.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Service Objective: Minimize Gaps

The Workforce Scheduling Minimize Gaps service objective packs appointments into contiguous blocks by grading candidates higher when scheduling closes a gap on their day. Use Minimize Gaps to raise utilization and reduce idle time between appointments and improve resource productivity. This objective is relevant for field scheduling only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Include the Minimize Gaps service objective in a scheduling policy to prefer scheduling service appointments consecutively and prevent schedule gaps. Use this objective to make sure service resources have a continuous block of service appointments rather than multiple idle times between appointments throughout the day.

This objective, which targets mainly healthcare companies that have part-time employees, lets them better manage employee schedules with back-to-back appointments for improved productivity. It also helps them avoid financial penalties from failing to comply with labor laws.

Typically, the engine schedules appointments as early as possible within a service resource’s availability while considering the time constraints defined in the Match Time Rule work rules, such as the Earliest Start Permitted and Due Date work rules. With this objective, if the resource has an assigned appointment later in the day, the engine first tries to schedule a new appointment at a later time so that the appointments are scheduled together. If that’s not possible, it schedules the appointment at the earliest available time within the resource’s availability.

For example, a healthcare company needs a nurse practitioner, whose operating hours availability is between 8:00 AM and 8:00 PM, to see four patients in one day. They prefer those appointments to be scheduled consecutively rather than spread out across the day. The nurse practitioner’s first scheduled appointment has an arrival window between 12:00 PM and 4:00 PM. The appointment is scheduled to start at 12:00 PM, the earliest time possible. The next appointment that needs to be scheduled has an arrival window between 8:00 AM and 12:00 PM. Without the Minimize Gaps objective, the engine schedules this appointment to start at 8:00 AM, the earliest time possible. With the objective, the engine schedules this appointment closer to the end of its arrival window, so it’s scheduled back-to-back with the first scheduled appointment, while taking travel time into account.

The time frame you define for the service appointment directly impacts whether schedule gaps are minimized when you use this objective. For example, if two appointments have a different arrival window, one between 8:00 AM and 12:00 PM and the other between 4:00 PM and 8:00 PM, the engine doesn’t schedule the appointments consecutively.

The Minimize Gaps objective also reduces the number of service resources dispatched to the field. For example, if a service appointment can be assigned to one of two service resources but one resource has no assigned appointments and the other has an assigned appointment, the engine schedules the appointment with the resource who already has an assigned appointment.

Because each company has a different definition of a gap, you must configure the minimum duration that your company considers a gap. A gap is considered idle time between service appointments. Travel time isn’t considered idle time. For example, let’s say you configured the minimum gap duration to 30 minutes. Your first appointment is scheduled from 8:00 AM to 9:00 AM, and your next appointment is scheduled to start at 10:00 AM. It takes 35 minutes to travel between these appointments. Because travel time isn’t considered idle time, the actual gap is 25 minutes, which is less than the minimum gap duration you configured. Therefore, the engine doesn’t minimize this gap. The gap remains.

## Considerations

- This objective is supported only for the schedule, bulk schedule, in-day, and global optimization services. It isn’t supported for these services.
    - Schedule New Appointment or Change Time Slot
    - Drag and Drop
    - Find Candidates
    - Resource Schedule Optimization (RSO)

#### See Also

- [Create and Manage Service Objectives in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_manage.htm&release=264.0.0&type=5 "Add service objectives to a scheduling policy to represent your business priorities. The scheduling engine grades candidate schedules against the objectives you assign and their relative weights.")