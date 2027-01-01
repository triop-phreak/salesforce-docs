---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db0bcc8cd85c6716434aeede8f72cc99177d686c868b15edcffa6c52e581ed73
title: Guided Experience Selection for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b275e387fc1f8b7fe4d96624a883c4cdb56f45521473a3ab980aa47c863083e4
description: When a mobile worker taps a visit, the Field Service mobile app opens the guided experience that's named in the GX Flow Definition field. The mobile worker's assigned resource takes precedence over the visit's service appointment.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guided Experience Selection for Visits

When a mobile worker taps a visit, the Field Service mobile app opens the guided experience that's named in the **GX Flow Definition** field. The mobile worker's assigned resource takes precedence over the visit's service appointment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Salesforce uses specific criteria to determine which guided experience opens for a mobile worker, so that field teams follow the right process for each mobile worker and visit.

Visits don't have a GX Flow Definition field. Set the field on one of two records: the service appointment that Workforce Scheduling creates for the visit, or the assigned resource record that connects the mobile worker to the visit's service appointment. Workforce Scheduling creates a service appointment and a work order for each visit and keeps them in sync with the visit. For how visits relate to service appointments and work orders, see What Are Workforce Scheduling Visits.

When multiple records store a GX Flow Definition, Salesforce uses the record with the higher precedence.

- The assigned resource for the mobile worker who opens the visit has the higher precedence. The application opens that worker's guided experience even when the visit's service appointment stores a different GX Flow Definition.
- The visit's service appointment has the lower precedence. The application opens the service appointment's guided experience when the mobile worker's assigned resource doesn't store a GX Flow Definition.

There's no org-wide default guided experience. Assign a guided experience to each visit's service appointment. See [Guided Experience Assignment for Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_assignment.htm&release=264.0.0&type=5 "To assign a guided experience to a visit in Workforce Scheduling, set GX Flow Definition on the visit's service appointment or on a mobile worker's assigned resource. The Field Service mobile app opens the guided experience when a mobile worker taps the visit."). When no guided experience is set, tapping the visit on the Schedule tab opens the visit's **Details** and **Related** tabs.

#### See Also

- [How Guided Experience Works with Visits](https://help.salesforce.com/s/articleView?id=service.wfs_gx_how_it_works.htm&release=264.0.0&type=5 "A guided experience connects to a visit through the visit's service appointment. Understand how a guided experience is assigned, how it gets visit data, and what mobile workers see when they open a visit.")
- [Understand Schedule Tab Details for Visits and Interactions in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_config_schedule_list_overview.htm&release=264.0.0&type=5 "Review information about the Schedule tab and compact layout before you set it up. This layout option lets your mobile workers see visit and interaction fields on the Schedule tab. Workers can scan a mixed day of field visits and on-site appointments and see who they’re meeting, where, and what kind of work before they open a record.")
- [Workforce Scheduling Visit Data Mapping](https://help.salesforce.com/s/articleView?id=service.wfs_aps_visit_service_appointment_mapping.htm&release=264.0.0&type=5 "Workforce Scheduling maps each field visit, such as an inspection, investigation, or a home visit to a service appointment so it can schedule, assign, and dispatch resources for visits.")