---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 585ac4d0c6b6ce38b1911f0af8b1d46148a6aa278d8ff9e345b87b4148e2f14d
title: Guided Experience Assignment for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee3f15f2d50a4dccf15a92c47ec06b19ec3ee4bf228ba951ea8b8b4e27311713
description: To assign a guided experience to a visit in Workforce Scheduling, set GX Flow Definition on the visit's service appointment or on a mobile worker's assigned resource. The Field Service mobile app opens the guided experience when a mobile worker taps the visit.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guided Experience Assignment for Visits

To assign a guided experience to a visit in Workforce Scheduling, set GX Flow Definition on the visit's service appointment or on a mobile worker's assigned resource. The Field Service mobile app opens the guided experience when a mobile worker taps the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## How the GX Flow Definition Field Works for Visits

Visits don't have a GX Flow Definition field. The field is on the Service Appointment and Assigned Resource objects. GX Flow Definition on that service appointment names the guided experience that opens when a mobile worker taps the visit on the Schedule tab. The field is a lookup to an active Guided Experience orchestration. In some Flow Builder screens, the field appears as Orchestration ID.

To understand which guided experience opens if the field is set on more than one object, see [Guided Experience Selection for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_selection.htm&release=264.0.0&type=5 "When a mobile worker taps a visit, the Field Service mobile app opens the guided experience that's named in the GX Flow Definition field. The mobile worker's assigned resource takes precedence over the visit's service appointment.").

## Assign Guided Experiences to Visits

Before you assign a guided experience, make sure that the users and automation that save visit appointments have access to Guided Experience orchestrations. See the Give Mobile Workers Guided Experience Permissions section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

Admins assign guided experiences. To assign a guided experience to a visit, set GX Flow Definition on the visit's service appointment. To assign it to one mobile worker on the visit, set GX Flow Definition on that mobile worker's assigned resource. Workforce Scheduling keeps a visit and its service appointment synchronized, and you usually don't work on the service appointment directly. Changes made through the SObject API or a record page bypass scheduling logic. On the service appointment, change only the GX Flow Definition field.

Start by testing the guided experience on one visit. Then, to assign it to visits in production, set GX Flow Definition on each visit's service appointment. Use the same steps as for the test visit. See [Assign a Guided Experience to a Test Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assign_test_visit.htm&release=264.0.0&type=5 "To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_important.png)

Important GX Flow Definition accepts only an active Guided Experience orchestration. If it's set to an orchestration that isn't active, the visit's service appointment can't be saved. Activate the orchestration before you assign it.

Next, [Assign a Guided Experience to a Test Visit](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assign_test_visit.htm&release=264.0.0&type=5 "To test a new guided experience for Workforce Scheduling, set GX Flow Definition on the service appointment of a test visit. The guided experience then opens when the mobile worker taps the visit.").

#### See Also

- [How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5 "A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.")
- [Service Appointments, Visits, and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_manage_sa_visits_interactions.htm&release=264.0.0&type=5 "Workforce Scheduling schedules work as Service Appointment, Visit, or Interaction records (objects). The record type reflects the type of work and where it happens. It determines which record you interact with directly.")
- [What Are Workforce Scheduling Visits](https://help.salesforce.com/s/articleView?id=service.wfs_manage_visits_what.htm&release=264.0.0&type=5 "A Visit is a record that represents field work performed at a constituent or customer location or another external site. Workforce Scheduling creates a background Service Appointment and Work Order for each Visit — the scheduling engine acts on those underlying records, which syncs automatically with the Visit.")