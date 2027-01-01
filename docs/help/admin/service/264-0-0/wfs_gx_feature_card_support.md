---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38d33785350d4db542a0919431091694bc6ca372eeeb8927058523cac8b1ec73
title: Guided Experience Feature and Card Support for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_gx_feature_card_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_gx_feature_card_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15ae784ada5e76a883b21a862330d652057a0c8fb1fc4421c8658976db522174
description: See which Guided Experience features and cards you can use with visits, online and offline.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Guided Experience Feature and Card Support for Visits

See which Guided Experience features and cards you can use with visits, online and offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: Workforce Scheduling</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Capture forms require Data Capture setup. See <a href="https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_about.htm&amp;release=264.0.0&amp;type=5" title="Data Capture creates dynamic forms that work online or offline in the Field Service mobile app. Build forms from reusable assessment questions that follow conditional logic, tailoring questions based on how a mobile worker answers earlier questions. With auto-save, mobile workers can navigate away from a form, and even close the app, without losing their work.">Capture Data by Using Forms in the Field Service Mobile App</a>.</td></tr></tbody></table>

Guided Experience is available for visits and isn't supported for interactions. It's supported in Government Cloud orgs, with card-level exceptions noted in the table.

   
| Feature or card | Visit online | Visit offline | Notes |
| --- | --- | --- | --- |
| Agentforce on Job Home | Supported | Not supported | Agentforce on Job Home is always visible but only functions online. |
| Background Flow Card | Supported | Supported | Runs a Guided Experience background flow when the mobile worker taps the card. |
| Confirm Record Details Card | Supported | Supported | Lets the mobile worker review and confirm a record's details. |
| Contact Card | Supported | See Notes | Guided Experience doesn't prime this card's data, so the card might not show the contact offline. |
| Data Capture Form Card | Supported | Supported | Opens one Data Capture form. |
| Data Capture Form List Card | Supported | Not supported | Lists the forms that are associated with the visit. |
| Escape Hatch | Supported | Supported | Tap to leave the guided experience and see the standard record details. You can't hide this option. |
| Job Steps | Supported | Supported | Shows the timeline of steps in the job. |
| Job Title | Supported | Supported | Shows the visit title and scheduled time. |
| Lightning Quick Action Card | Supported | See Notes | Service appointments and work orders aren't supported for Lightning web component quick actions. Quick action values aren't updated when the mobile worker is offline. |
| Location Card | Supported | Supported | Shows an address and opens directions. Maps and routes require Send Geolocation and Map Data to Google and Apple. |
| Mobile Screen Flow Card | Not Supported | Not Supported | Mobile Screen Flows aren't supported in Workforce Scheduling orgs. |
| Overview | Supported | See Notes | Opens the cards that the job's overview flow shows. |
| Pre-Work Brief | See Notes | See Notes | Pre-Work Brief requires additional licensing and isn't available to all customers. The Pre-Work Brief template is available for Licensing, Permitting, and Inspections (LPI) use cases only, with Business License as the assumed visit parent. |
| Record Details Card | Supported | See Notes | Shows the fields of one record. Offline, the record must be available on the device. |
| Related List of Attachments Card | Supported | Not supported | Files aren't available offline. If attachments are cached then they display even offline. |
| Related List of Records Card | Supported | See Notes | Shows records from a related list. Related lists don't work offline when the records are primed with Briefcase Builder. |
| Service Document Card | Supported | Not supported | Service documents are generated only when the device is online. Service documents aren't supported in Government Cloud orgs. |
| Work Plan Card | Not supported | Not supported | Work plans aren't supported in Workforce Scheduling orgs. |

#### See Also

- [Field Service Mobile App Limitations for Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_mobile_app_limitations.htm&release=264.0.0&type=5 "Review constraints for barcode scanning, inventory, knowledge, appointments, and work orders in the Field Service mobile app.")