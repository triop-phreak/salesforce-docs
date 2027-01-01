---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b3fe0af616177992e999fbe86281cfd3f42af1faf4936d3c2566402462588f
title: Offline Guided Experiences with Performance Priming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_offline_performance_priming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_offline_performance_priming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fda4f0fb9d73750fa55da25d4654507cf000570450991676d4e37b556f36653
description: Keep guided experiences for Workforce Scheduling working when mobile workers have low or no connectivity so work on the visit continues without interruption. Performance Priming downloads guided experience flows and record data to the device.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Offline Guided Experiences with Performance Priming

Keep guided experiences for Workforce Scheduling working when mobile workers have low or no connectivity so work on the visit continues without interruption. Performance Priming downloads guided experience flows and record data to the device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Performance Priming is required for offline data in Workforce Scheduling, and it isn't turned on by default. To set it up, see [Set Up Performance Priming in the Field Service Mobile App for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_set_up_performance_priming.htm&release=264.0.0&type=5 "Make visits and associated records available to mobile workers while offline, so technicians can complete and update work at remote sites without a connection.").

## What Performance Priming Downloads

Guided experience flows, including orchestration, screen, overview, data retrieval, and background flows, are primed along with record data, so mobile workers have the latest process when they're offline.

Data Capture forms are primed for a guided experience only when a card in one of its flows references the form, such as a Data Capture Form card. A form that's associated with a visit but not referenced by a flow isn't primed.

## What Isn't Available Offline

Guided Experience doesn't prime the data for Contact, Data Capture Form List, and Related List of Attachments cards. Plan for these cards to use records from your briefcases or to work online. See [Guided Experience Card Reference](https://help.salesforce.com/s/articleView?id=service.wfs_gx_card_reference.htm&release=264.0.0&type=5 "Each card is an action or a piece of information that the mobile worker sees on a step's screen. This reference lists each card's properties and considerations for Guided Experience screen flows and overview flows on Workforce Scheduling visits."). Files also aren't available offline.

## Where Record Data Comes From

Record data comes from your Performance Priming briefcases. A briefcase is the set of records that Performance Priming downloads to the device. When a job needs records that the briefcases don't include, such as records that your data retrieval flows read, add them with Briefcase Builder. Related lists don't work offline when the records are primed with Briefcase Builder. See the Make Visit Data Available Offline for Guided Experience section in [Prepare Your Org and Mobile Workers for Guided Experience](https://help.salesforce.com/s/articleView?id=service.wfs_gx_prepare_org_mobile_workers.htm&release=264.0.0&type=5 "Set up your org and mobile workers so that guided experiences run in the Field Service mobile app, including offline. Turn on Performance Priming, give mobile workers the permissions they need, and make the visit's records available on the device.").

Performance Priming has limits, such as the number of service appointments in a briefcase and the number of records primed for each user. See Work with Performance Priming in the Field Service Mobile App. For briefcase considerations for Public Sector Solutions data, see Field Service Mobile App Limitations for Workforce Scheduling.

#### See Also

- [Work with Performance Priming in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_work_with_performance_priming.htm&release=264.0.0&type=5 "Equip your workforce with the Field Service mobile app's offline capability so that they can complete tasks regardless of network availability.")
- [Offline Priming FAQ for Workforce Scheduling in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_offline_priming_faq.htm&release=264.0.0&type=5 "Find answers to common questions about offline priming for the Field Service mobile app.")
- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")
- [Set Up Regulatory Compliance and Automated Violations](https://help.salesforce.com/s/articleView?id=service.wfs_df_data_capture_regulatory_compliance_setup.htm&release=264.0.0&type=5 "Create the regulatory codes your inspections check against, define the compliance statuses that represent a failure, and associate codes with questions. Inspections then generate Regulatory Code Violation records automatically.")