---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5575a659897a64aff45b876dfcb4b59e39e172c00cf98e053a19986367976de8
title: "Workforce Scheduling Rule Type: Service Resource Availability"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_work_rules_service_resource_avail.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_service_resource_avail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1514b9902ba29c209f930b1abf0ff998ea0ad3c2c068619b6fb454556dbb133a
description: Service Resource Availability is a Workforce Scheduling work rule type that ensures that a service resource is available to perform a service appointment. You can schedule breaks automatically, account for travel time, or set up short breaks between service appointments. Service Resource Availability work rules are applicable to field and on-site scheduling. A work rule of this type is mandatory for all scheduling policies to ensure that both resource absences and availability are respected during the scheduling process. Service Resource Availability work rules are applicable to field and on-site scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Rule Type: Service Resource Availability

Service Resource Availability is a Workforce Scheduling work rule type that ensures that a service resource is available to perform a service appointment. You can schedule breaks automatically, account for travel time, or set up short breaks between service appointments. Service Resource Availability work rules are applicable to field and on-site scheduling. A work rule of this type is mandatory for all scheduling policies to ensure that both resource absences and availability are respected during the scheduling process. Service Resource Availability work rules are applicable to field and on-site scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The work rules consider these factors.

- The service resource’s operating hours, which are defined on their service territory member record or—if no hours are specified there—on their service territory record
- Travel time
- Break times
- The scheduled start and end time of other scheduled appointments, shifts, and resource absences.

Service Resource Availability work rules have these settings, relevant for field availability and scheduling only.

 
| Field Name | Description |
| --- | --- |
| Break Start | Set a single break time that the scheduling engine inserts between scheduled service appointments. For example, if service resources prefer to take lunch at 12:00 PM, enter 12:00. Breaks are scheduled as close as possible to the Break Start time, allowing for flexibility to start and complete appointments. |
| Break Duration | The length of the break. |
| Overtime | Allow service appointments to be scheduled during time slots or shifts of the Extended type. |
| Travel From Home (minutes) | The number of minutes that the resource has available for travel before the start of the work day (at the resource’s expense). If this field is empty or zero, all travel will be scheduled within the work day. If you want travel from home to be at the resource’s expense, enter a high value, for example 5 hours. |
| Travel To Home (minutes) | The number of minutes that the resource has available for travel after the end of the work day (at the resource’s expense). If this field is empty or zero, all travel will be scheduled within the work day. If you want travel to home to be at the resource’s expense, enter a high value, for example 5 hours. |

## Travel

Complete the travel fields according to where service resources are expected to be at the beginning and end of their periods of availability.

- Field work: If a service resource is expected to begin work at a specific location at the beginning of their availability, for example, if they start work at 9:00 AM, then travel must occur before that time. In this case, fill out the Travel To and From Home fields and include the duration of expected travel time outside the service resource’s working hours.
- Start driving: If a service resource is expected to start traveling at the beginning of their availability, set the Travel To and From Home fields to zero.

## Break Schedules

To set a single break to Service Resource Availability work rules, fill out the Break Schedule fields. If you don’t want to use breaks, leave these sections empty.

When you use the Break Schedule settings, these conditions apply.

- A service resource’s lunch break is created at the time defined in the Service Resource Availability work rule when the first service appointment is scheduled in the day. When you drag an appointment or schedule a new one, the Service Resource Availability work rule ensures that the service resource takes a break either at the set Break Start time or immediately after the last appointment that started before the Break Start. The scheduling engine allows for some flexibility.
- When a service appointment starts before the Break Start time and ends after, then the break is pushed forward to the end of the service appointment. For example, with Break Start set to 12:00 PM, the scheduling engine can schedule a service appointment from 11:30 AM to 12:30 PM, and move the break to 12:30 PM, so that the service resource’s break starts as soon as the resource has completed that appointment. The lunch break can be moved forward as long as there’s availability.
- If the travel time to the next appointment prevents the break from being scheduled at the set Break Start time, the break is pushed back until the end of the first service appointment scheduled on that day. For example, if the Break Start is set to 12:00 PM and lasts 30 minutes, and a service appointment is scheduled at 12:30 PM to 13:30 PM, but includes a 30-minutes travel time to the appointment, then the break is pushed back and scheduled from 11:30 AM to 12:00 PM.
- If there are multiple service appointments after the Break Start and there’s no room for the break, or if an appointment is extended so that the break after it overlaps with the next appointment’s travel time, the break defaults to the Break Start time set in the availability rule. This overlap results in a rule violation. For example, if a Break Start is set to 12:00 PM and a service appointment is scheduled from 11:00 AM to 12:00 PM, and then you drag another service appointment to 12:00 PM until 1:00 PM, the break doesn’t move to 1:00 PM. A resource availability rule violation is displayed. Also, if you drag an appointment to after the break but its travel time overlaps with the break, the scheduling engine doesn’t move the break, and a rule violation is displayed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note For Field availability, we recommend that you avoid creating manual breaks so that only the scheduling engine creates and modifies breaks. For on-site availability time (operating hours or shifts), absences need to be added to the resources manually.

Create work rules from Setup. Find and go to **Workforce Scheduling**, and under **Scheduling and Optimization** | **Appointment Scheduling Logic**, select **Work Rules**. To view or add work rule fields open the Object Manager in Setup and select the **Work Rule** custom object. To add work rules to a scheduling policy, see [Create and Manage Scheduling Policies in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5 "Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.").

#### See Also

- [Create and Manage Work Rules in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_manage.htm&release=264.0.0&type=5 "Work rules filter candidates for a service appointment by rejecting service resources that violate any rule. Every scheduling policy uses work rules to filter candidates before service objectives grade them.")