---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0038898c2925e230a1f622c7b8169d5d657eb342284a7b0bcdd5b88c15d596d9
title: Add Service Appointment Bundling to the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_bundling_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 832d45d173a5ab1c09a000f14f4c2fefc710361a6ebe120d1e7094502cc35898
description: To give mobile workers access to the bundled service appointments in the Field Service mobile app, you update the service appointment layout and add field permissions for mobile users.
products:
  - Field Service
release: "264"
---
# Add Service Appointment Bundling to the Field Service Mobile App

To give mobile workers access to the bundled service appointments in the Field Service mobile app, you update the service appointment layout and add field permissions for mobile users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Watch the video to see how grouping short appointments at nearby or same-site locations to create a bundle helps you and your customers.

- **[Add the Appointment Bundling Related List to Service Appointments](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_setup_add_to_layout.htm&release=264.0.0&type=5)**  
    In new Salesforce orgs, the Bundle Member Service Appointments related list appears in the service appointment’s Related tab. In existing orgs, you add the Bundle Member Service Appointments related list and its properties to the service appointment layout.
- **[Add Field Permissions for Mobile Users](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_setup_field_permissions.htm&release=264.0.0&type=5)**  
    Give mobile users read access to fields on the Service Appointment object.
- **[Show or Hide the Bulk Status Change Icon for Bundled Service Appointments](https://help.salesforce.com/s/articleView?id=service.mfs_bulk_status_icon.htm&release=264.0.0&type=5)**  
    Control the visibility of the Bulk Status Change icon for bundled Service Appointments in the Field Service mobile app to prevent data sync errors. Using a single action to manage multiple appointments can sometimes lead to synch queue problems if some appointments fail validation. Disabling this icon requires mobile workers to review and update the status of each appointment individually, which helps prevent potential sync issues.