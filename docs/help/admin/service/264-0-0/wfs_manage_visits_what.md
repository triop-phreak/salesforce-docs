---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b60dc215c6d84d470b900e46cba15a8abfa1eb30223825fb3c6c9f2188d47ee
title: What Are Workforce Scheduling Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_manage_visits_what.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_manage_visits_what.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f886ac22556dfb1130b36b7f5d10a6601929f7740735b0eaa4331aa6617812
description: A Visit is a record that represents field work performed at a constituent or customer location or another external site. Workforce Scheduling creates a background Service Appointment and Work Order for each Visit — the scheduling engine acts on those underlying records, which syncs automatically with the Visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# What Are Workforce Scheduling Visits

A Visit is a record that represents field work performed at a constituent or customer location or another external site. Workforce Scheduling creates a background Service Appointment and Work Order for each Visit — the scheduling engine acts on those underlying records, which syncs automatically with the Visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

A Visit represents a service resource’s physical presence at an external location — for example, a home inspection, an eligibility verification, or a wellness check — along with the work performed at that location. Use Visits if your appointments relate to a Claim, Application Form, or other Public Sector objects, for example, in Public Sector Solutions or other industry-specific products.

## How Visits and Service Appointments Work Together

A Visit and a Service Appointment describe the same piece of work from two different points of view.

- **The Visit is for users:** A case worker, inspector, dispatcher, or supervisor creates a Visit, defines the location, selects the Work Type and arrival window, and schedules it. A Visit is the primary record users interact with in list views, on the Operations Console Gantt, and on the map. Status updates on the Visit reflect real-time progress in the field. You can’t edit the Visit status manually from the record page, or through [API](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Workforce-Scheduling-Resources). The status changes only through an action that updates it, such as [Schedule](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Schedule field appointments from the appointment list.") or [Change Status](https://help.salesforce.com/s/articleView?id=service.wfs_ops_manage_onsite_field_appointments.htm&release=264.0.0&type=5 "Change the status of on-site and field appointments to reflect the current state of the work.") in the Operations Console. Users can update the status on the Service Appointment record, which automatically syncs to the Visit record. This mapping is handled automatically by system logic and isn’t configured in the context definition. See how [Service Appointment status category maps to the Visit status](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.").
- **The Service Appointment is for the scheduling engine:** Workforce Scheduling automatically creates a background Service Appointment and a parent Work Order for every Visit. The scheduling engine uses this underlying Service Appointment to find time slots, assign resources, and schedule the Visit according to the scheduling policies. All scheduling and optimization logic, including overlap detection, runs on the Service Appointment. Changes then sync to the Visit.

The Visit and its Service Appointment stay in sync automatically. When you schedule, reschedule, or unschedule a Visit, the scheduling engine updates the underlying Service Appointment first, and the changes immediately sync back to the visible Visit record.

The background Service Appointment and Work Order don’t appear in Operations Console list views, on the Gantt, or on the map. They do appear in the Service Appointment object list view, reports, API queries, and developer or admin views, so that the scheduling engine has the underlying records it needs while the dispatcher’s workspace stays focused on the Visit.

## Key Fields

When you create or manage Visits, you work with these key fields:

- Work Type: A template that defines the work and its requirements, such as required skills, duration type, due date, and estimated duration. Instead of entering these requirements per visit, you select the Work Type — its values flow to the scheduling engine automatically.
    - Required Skills: The certifications or licenses a service resource must have to perform the Visit (for example, a licensed inspector or social worker).
    - Estimated Duration: How long the appointment should take, which tells the scheduling engine how much time to block on the service resource’s calendar.
    - Due Date Requirements: The timeframe within which the appointment must be completed.
    - Scheduling Method: Determines what appointments can be scheduled for that work; On-site, Field, or both. A work type also names the object to schedule against for each method.
- Earliest Start Permitted: The exact date and time after which a service resource can begin work.
- Visit Priority: How the scheduling engine ranks the Visit relative to others.
- Due Date: The latest date by which the Visit must be completed.
- Service Territory: The geographic or functional area where the Visit occurs.
- Account: The customer, constituent, or organization being visited.
- Address: The physical location of the Visit.

The scheduling engine also uses data from the Visit’s related Account, Asset, and Location records — including Preferred Resource, Visiting Hours, Excluded Resource, Required Resource, and Entitlement.

#### See Also

- [Manage Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_schedule_manage_visits.htm&release=264.0.0&type=5 "A Visit represents field work performed for a customer or constituent at their location or another external site. Create and manage Visits to schedule industry-specific field work, for example, child welfare wellness checks, housing inspections, and benefits eligibility verifications.")
- [Working with Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_manage_visits_work_with.htm&release=264.0.0&type=5 "Create a Visit when a constituent or customer needs field work performed at their location or another external site. Workforce Scheduling actions schedule Visits through their underlying Service Appointments according to the scheduling policy. The scheduling policy combines work rules and service objectives to determine eligible resources and time slots. You can reschedule, cancel, or unschedule a Visit.")
- [How Workforce Scheduling Uses Context Service](https://help.salesforce.com/s/articleView?id=service.wfs_context_service_use.htm&type=5&language=en_US)
- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")