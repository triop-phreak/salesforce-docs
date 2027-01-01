---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2052b6a9ab72acf178320a7c8028bba81668059e64019a2083407a7b8f41df71
title: Update Sharing Settings for Drop In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_update_sharing_settings_for_dropin_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_update_sharing_settings_for_dropin_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff1669a17667a32698616c2a34b33a094a12bb733d098e4af1605a9292c04ff5
description: To manage and attend drop-in appointments, update the organization-wide default sharing settings.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Update Sharing Settings for Drop In Appointments

To manage and attend drop-in appointments, update the organization-wide default sharing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Click **Edit** for Under Organization-Wide Defaults.
3. Select these permissions.
    
    | Object | Default Internal Access |
    | --- | --- |
    | Lead | Public Read/Write/Transfer |
    | Service Appointment | Private |
    | Service Resource | Public Read/Write |
    | Service Territory | Public Read/Write |
    | Shift | Private |
    | Waitlist | Public Read/Write |
    | Work Type | Public Read/Write |
    | Work Type Group | Public Read Only |
4. Save your changes.