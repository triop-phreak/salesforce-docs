---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ca444daaf8116a82c20b91844d8ff0f131e4bb4faeeb9c37be10c8be1b36536
title: Add the Inbound New Guest Appointment Flow to Websites Using Redirect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_expose_flow_on_website_using_redirect.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_expose_flow_on_website_using_redirect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fe9d5bbd594e7030e2a9b01aebb6562b1ab2e24194ee797db634e83cf7d47b4
description: Redirect unauthenticated users from your company websites (external websites) to experience cloud sites to give access to the Inbound New Guest Appointment standard flow.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add the Inbound New Guest Appointment Flow to Websites Using Redirect

Redirect unauthenticated users from your company websites (external websites) to experience cloud sites to give access to the Inbound New Guest Appointment standard flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ensure that you provide the required user and object permissions to your guest users. For more information, see [Grant Guest Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_guest_user_permissions.htm&release=264.0.0&type=5 "To schedule appointments, guest users need certain user and object permissions. You can grant these permissions to guest users through the guest user profile for your Experience Cloud site.") and [Create Sharing Rules for Guest Users Who Schedule Appointments](https://help.salesforce.com/s/articleView?id=platform.ls_guest_sharing_criteria.htm&release=264.0.0&type=5 "Create criteria-based record-sharing rules to control which records are exposed to your guest users.").

1. Create an Experience Cloud site page with the Inbound New Guest Appointment flow. For more information, see [Add the Inbound New Guest Appointment Flow to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.ls_publish_inbound_guest_flow.htm&release=264.0.0&type=5 "Add the Inbound New Guest Appointment flow to your Experience Cloud site so that your guest users can schedule appointments.").
2. Add the link of the Experience Cloud site page to your company website.