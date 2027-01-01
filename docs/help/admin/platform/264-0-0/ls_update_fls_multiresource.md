---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f645a4d58c5154f40a633b01cc94e5a0c30446383964e7ff93d3f2eabb091c94
title: Update Field-Level Security for Multi-Resource Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_update_fls_multiresource.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_update_fls_multiresource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a751a4b69d73f497f6fb2b9a914186da2bc64dab8d081cbc949d205198dc740d
description: Update the field-level security settings on the Primary Resource field on the Assigned Resource object for all user profiles that need to access multi-resource scheduling.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Update Field-Level Security for Multi-Resource Scheduling

Update the field-level security settings on the Primary Resource field on the Assigned Resource object for all user profiles that need to access multi-resource scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter Object Manager, and select **Object Manager**.
2. Select **Assigned Resource**.
3. Select **Fields & Relationships**.
4. Select **Primary Resource**.
5. Click **Set Field-Level Security**.
6. Select the **Visible** checkbox for all profiles that need access to multi-resource scheduling in Salesforce Scheduler, including the System Administrator.
7. Save your changes.

#### See Also

- [Provide User Profile Access to the Asset Field](https://help.salesforce.com/s/articleView?id=platform.ls_asset_field_access.htm&release=264.0.0&type=5 "Grant field-level access to the Asset field on Service Resource to allow users to create or manage resources in Salesforce Scheduler.")