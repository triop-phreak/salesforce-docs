---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbab574c96539a82deed9dffec9241e377d15693efa2bf6d6ed093f147860bf4
title: Update Sharing Settings for Walk-In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_walk_in_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_walk_in_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18bd673c93d60d2c7a67cd10ce94dcc055d19bcb85086f4f854d85281b0fe629
description: To manage and attend walk-in appointments, update the organization-wide default sharing settings.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Update Sharing Settings for Walk-In Appointments

To manage and attend walk-in appointments, update the organization-wide default sharing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Organization-Wide Defaults section, click **Edit**.
3. Select these permissions.
    
     
    | Object | Default Internal Access |
    | --- | --- |
    | Lead | Public Read/Write/Transfer |
    | Service Appointment | Private |
    | Service Resource | Public Read/Write |
    | Service Territory | Public Read/Write |
    | Waitlist | Public Read/Write |
    | Work Type | Public Read/Write |
4. Save your changes.