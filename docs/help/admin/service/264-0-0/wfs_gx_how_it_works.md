---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56d9bac24323d7cd129403aa8bed320b03bf7621fe14a082b9550121e221e4f6
title: How Guided Experience Works with Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75979fe3e16c828760ef6f87fd00b3b5237faeea75869d1ec184eae05d68c67f
description: A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# How Guided Experience Works with Visits

A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## How a Guided Experience Is Assigned to a Visit

Workforce Scheduling creates a service appointment for each visit. The guided experience is assigned on that service appointment in the **GX Flow Definition** field. The visitor is the mobile worker resource assigned to the visit, such as an inspector or caseworker who completes the work.

You can also set it on the assigned resource record, which connects the visitor to the service appointment. The assigned resource record takes precedence. See Guided Experience Selection for Visits.

A visit's status follows its service appointment's status category.

## How Guided Experience Gets Visit Data

Data retrieval flows start from the visit's service appointment, which Workforce Scheduling links to the visit. To see how to build this kind of flow, see Create a Data Retrieval Flow for a Guided Experience.

To give inspectors an Overview with the cards that you choose, create a custom overview flow and select it in the orchestration's **Job Overview** setting.

## What Mobile Workers See

When a mobile worker taps a visit, the Field Service mobile app opens the guided experience when one is configured. Otherwise, the app opens the visit's **Details** and **Related** tabs.

Guided Experience is available for visits, not interactions. Interactions appear on the Schedule tab, but they don't represent field work, so mobile workers don't work through them in the Field Service mobile app.

Dispatchers and mobile workers see the visit, not the service appointment that's linked to it.

#### See Also

- [What Are Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_manage_visits_what.htm&release=264.0.0&type=5 "A Visit is a record that represents field work performed at a constituent or customer location or another external site. Workforce Scheduling creates a background Service Appointment and Work Order for each Visit — the scheduling engine acts on those underlying records, which syncs automatically with the Visit.")
- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")
- [How On-Site and Field Scheduling Coexist in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_hybrid_coexist.htm&release=264.0.0&type=5 "Manage on-site and field appointments in Workforce Scheduling through one unified data model, Operations Console, and scheduling engine.")
- [Learn About Schedule Tab Details for Visits and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5 "Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.")
- [Log In to the Field Service Mobile App with Deep Links](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_deep_links.htm&release=264.0.0&type=5 "Use a deep link so contractors open the Field Service mobile app with the login URL already set.")
- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")