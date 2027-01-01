---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c63d9850d5becb229c1f4d3c3e5b2a3e121e583b03cac0a9d386b0eab581a4b
title: Update Field-Level Security for the Time Slot Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_update_fls_concurrent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_update_fls_concurrent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de7c6b1105f867498e35d4a757a7eb95fc2dd0d656cfe6b0e3b384aa1e15a72
description: Update the field-level security on the Work Type Group and Max Appointment fields on the Time Slot object for all user profiles involved in scheduling.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Update Field-Level Security for the Time Slot Object

Update the field-level security on the Work Type Group and Max Appointment fields on the Time Slot object for all user profiles involved in scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter Object Manager, and select **Object Manager**.
2. Select **Time Slot**.
3. Select **Fields & Relationships**.
4. Select **Maximum Appointments**.
5. Click **Set Field-Level Security**.
6. Select the **Visible** checkbox for all profiles, including the System Administrator.
7. Save your changes.
8. Click **Back to Time Slot Fields**.
9. Select **Work Type Group**.
10. Click **Set Field-Level Security**.
11. Select the **Visible** checkbox for all profiles, including the System Administrator.
12. Save your changes.