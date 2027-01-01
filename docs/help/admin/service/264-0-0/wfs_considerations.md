---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8552c588021345225d9e8bd6fcd6d402e1b4bdd6d21c1a4d4f1298d68c6c6c65
title: Considerations for Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fab3f4628a0026867724749ff1ca5c0d139596dfae1e2b9814a26c9a755207e5
description: Review the considerations, supported scheduling methods, and appointment types that shape what you can schedule in Workforce Scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Considerations for Workforce Scheduling

Review the considerations, supported scheduling methods, and appointment types that shape what you can schedule in Workforce Scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## General Considerations

- Changes made through the SObject API or a record page bypass scheduling logic. To keep schedules consistent, use the scheduling flows.
- Salesforce Shield tracks changes to the primary entity, not to related entities.
- Automatic scheduling and optimization apply to field appointments only.
- Lunch breaks are added automatically for field resources. For on-site resources, record breaks manually as absences.
- Avoid overlapping field and on-site shifts or operating hours for the same resource.
- Travel time is calculated from a resource's home base to the first appointment and from the last appointment back to the home base.
- Service Schedule Requests (SSR) are read-only for users. Therefore, you can't create or edit them. Only the Cloud Integration user can create SSR records.

## Government Cloud Considerations

- Service documents aren't supported in Government Cloud orgs.
- If you run Public Sector Solutions in Government Cloud, mobile data priming and related services run in Government Cloud. When you configure geolocation and offline access, account for Government Cloud data residency and location-tracking requirements. See [Mobile Prerequisites and Considerations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_overview.htm&release=264.0.0&type=5 "Engineered for the modern mobile workforce, the Field Service mobile app delivers an all-in-one, offline-first experience.").
- Workforce Scheduling Basic Settings include the Send Geolocation and Map Data to Google and Apple setting. When it’s on, Workforce Scheduling sends location and map data to Google and Apple so that maps and routes appear. Review this setting against your data residency and location-tracking requirements. See [Configure Additional Basic Settings](https://help.salesforce.com/s/articleView?id=service.wfs_configure_basic_settings.htm&release=264.0.0&type=5 "Turn on optional Workforce Scheduling features, including approval-based absence blocking and geolocation data sharing with Google and Apple.").

## Supported scheduling methods

  
| Method | Description | Examples |
| --- | --- | --- |
| On-site | Appointments take place at your office, agency, or facility. | Reviews, hearings, orientation sessions, board meetings. |
| Field | Appointments take place at the customer's location. | Inspections, home health appointments. |

## Supported appointment types

 
| Type | Description |
| --- | --- |
| Regular | A one-on-one appointment that a customer or your team books in advance. |
| Walk-in | An appointment for a customer who arrives without a booking. |