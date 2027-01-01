---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc1e30e6db3f632c6db3c2edf38048ec37a6ddbaf7a75804964f6db160303a64
title: Add the Inbound New Guest Appointment Flow to an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_publish_inbound_guest_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_publish_inbound_guest_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f62cb0ed9cbcca0668f41bd22dfbb718b83cbfa94a4c5a1bbe2c2906702d96ee
description: Add the Inbound New Guest Appointment flow to your Experience Cloud site so that your guest users can schedule appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add the Inbound New Guest Appointment Flow to an Experience Cloud Site

Add the Inbound New Guest Appointment flow to your Experience Cloud site so that your guest users can schedule appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ensure that you provide the required user and object permissions to your guest users. For more information, see [Grant Guest Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_guest_user_permissions.htm&release=264.0.0&type=5 "To schedule appointments, guest users need certain user and object permissions. You can grant these permissions to guest users through the guest user profile for your Experience Cloud site.") and [Create Sharing Rules for Guest Users Who Schedule Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_guest_sharing_criteria.htm&release=264.0.0&type=5 "Create criteria-based record-sharing rules to control which records are exposed to your guest users.").

1. In your site, in the profile menu, click Experience Builder.
2. In Experience Builder, select **Components**.
3. Enter Flow.
4. Drag the Flow component onto a public page on your site.
5. From the Flow list, select **Inbound New Guest Appointment**.
6. To save and then publish your changes, click **Publish**.