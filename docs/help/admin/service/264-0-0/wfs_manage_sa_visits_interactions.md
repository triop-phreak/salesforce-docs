---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4b36d54afeee6b7a93355e85c53f10f1c833e21055d52d40541ced2767e14f3
title: Service Appointments, Visits, and Interactions in Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_manage_sa_visits_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_manage_sa_visits_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 563e58d10505f34162208918c2cea1479b1488f5ae4773d108f3adbb17e236b8
description: Workforce Scheduling schedules work as Service Appointment, Visit, or Interaction records (objects). The record type reflects the type of work and where it happens. It determines which record you interact with directly.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Service Appointments, Visits, and Interactions in Workforce Scheduling

Workforce Scheduling schedules work as Service Appointment, Visit, or Interaction records (objects). The record type reflects the type of work and where it happens. It determines which record you interact with directly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Workforce Scheduling supports scheduling work at your organization’s location (on-site) and at a customer’s location or another external site (in the field). Scheduled work is backed by a Service Appointment record. For industry-specific work, Workforce Scheduling schedules Visits or Interactions instead. Visits represent field work, for example, home inspections or property assessments. Interactions represent on-site work at your organization’s location, for example, benefits interviews at a government office or DMV licensing appointments. When you schedule a Visit or Interaction, Workforce Scheduling creates a Service Appointment in the background. The record type that gets scheduled — Service Appointment, Visit, or Interaction — is determined by the work type.

Service Appointments are the core scheduling object in Salesforce. The scheduling engine uses Service Appointments to find available time slots, assign resources, optimize schedules, and detect scheduling conflicts. Scheduling configurations — including work types, service territories, and scheduling policies — tell the engine how to schedule and assign work.

Which record should you use? You typically work with Service Appointment records directly when scheduling field work that doesn’t require industry-specific fields or workflows, such as break-fix, repair, or maintenance work, which is backed by a Work Order.

Visits are industry-specific objects for field appointments, commonly used in Public Sector Solutions for home visits, inspections, or case management. Use Visits when the work requires a service resource to travel to a customer site, a property, or another external location. Each Visit is automatically created and connected to a Service Appointment and Work Order in the background. You don’t interact with the underlying Service Appointment or Work Order directly — the scheduling engine keeps them synchronized with the Visit.

Interactions represent on-site appointments at your organization’s location, such as in-office interviews or orientation sessions. Interactions are also created and synced automatically with Service Appointments in the background. Unlike Visits, Interactions are designed for customers coming to your location — for example, a benefits interview at a Family Services office or a DMV licensing appointment.

The scheduling engine uses the appointment details on the Visit or Interaction record, such as the customer address, service territory, earliest start, and due date, to find optimal time slots and assign resources. When you schedule a Visit or Interaction, the scheduling engine schedules the underlying Service Appointment. When the engine assigns a resource, the Visit or Interaction updates automatically. For most fields, you edit the Visit or Interaction record — not the underlying Service Appointment or Work Order — and your changes sync to the Service Appointment.

The scheduling and optimization engine owns a few fields on the Visit or Interaction record: Scheduled Start, Scheduled End, Assigned Resource, and Status. These fields are read-only on the record page. To change status, use an action that updates it, such as Schedule, Cancel Appointment, or [Change Status in the Operations Console](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Change the status of on-site and field appointments to reflect the current state of the work."). The change syncs to the Service Appointment automatically.

#### See Also

- [Manage Appointments](https://help.salesforce.com/s/articleView?id=service.wfs_schedule_manage_appointments.htm&release=264.0.0&type=5 "Schedule, reschedule, unschedule, and manage on-site and field service appointments through the unified scheduling flow.")
- [Manage Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_schedule_manage_visits.htm&release=264.0.0&type=5 "A Visit represents field work performed for a customer or constituent at their location or another external site. Create and manage Visits to schedule industry-specific field work, for example, child welfare wellness checks, housing inspections, and benefits eligibility verifications.")
- [Manage Workforce Scheduling Interactions](https://help.salesforce.com/s/articleView?id=service.wfs_schedule_manage_interactions.htm&release=264.0.0&type=5 "An Interaction represents on-site work performed for a customer or constituent at one of your branches. Create and manage Interactions to schedule industry-specific on-site work, for example, consultations, audits, or board meetings.")