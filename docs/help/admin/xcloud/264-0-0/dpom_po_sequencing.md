---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec51fee4c725c4850c9d865c1539fa799e9d5bfc39a824576fa7c798dc9e267
title: Set Up Purchase Order Sequencing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/dpom_po_sequencing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.dpom_po_sequencing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1866a99fc15464b5ed923c53692c3cd2409c87728d14a54d0e66d8f02b1d3a4
description: Configure the Sequence Service to automatically assign unique, standardized identifiers to Purchase Orders. This configuration ensures consistent numbering across different business contexts, such as supplier and distributor management, and automatically recovers numbers from failed transactions.
products:
  - Manufacturing
  - Automotive
release: "264"
---
# Set Up Purchase Order Sequencing

Configure the Sequence Service to automatically assign unique, standardized identifiers to Purchase Orders. This configuration ensures consistent numbering across different business contexts, such as supplier and distributor management, and automatically recovers numbers from failed transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions in Manufacturing Cloud and Automotive Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.">required add-ons</a>.</td></tr></tbody></table>

For the permissions that you need, see [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&release=264.0.0&type=5 "Review the supported editions and the permission sets that you need to set up and use Distributor Purchase Order Management.").

- License: Verify that the SequenceServiceAdmin license is active in your org.
- Enable Preference: Go to Setup > Sequential Numbering and turn on Sequence Service. Records created before you enable the service aren't retroactively sequenced.
- Permissions: Assign sequence management permissions to administrators.
- Object Prep: Ensure that the Usage Type field is populated on Purchase Order records to drive policy selection.
- Ensure that Experience Cloud site users have Read access to Sequence Policies. Otherwise, sequencing fails during record creation.

1. Define sequence policies. Create the rules that govern how numbers are formatted for different business units.
    1. In Setup, navigate to **Sequence Policies**.
    2. Create a new policy for each business context (for example, SUPPLIER\_PO\_Policy and DISTRIBUTOR\_PO\_Policy).
    3. Define the Sequence Pattern using the {SequenceValue} placeholder. For example, SUPPLIER-{SequenceValue}.
2. Set up policy selection conditions. Tell the system which policy to apply based on the record's data.
    1. Navigate to **Sequence Policy Selection Conditions**.
    2. Map policies to specific usage types. Map internal users to the Distributor Management usage type (System Default). Map Experience Cloud site users to the Purchase Order usage type.
    3. Use field-based filters (Field, Operator, Value) to finalize the mapping.
        
        Selection conditions evaluate only fields on the record itself. They can't detect the user's role or the specific application context (for example, Experience Cloud or Lightning Experience).
3. Verify field mappings. The system automatically handles the assignment after the insert, but make sure that these fields are visible on your layouts if users need to see the breakdown.
    1. PurchaseOrderNumber: The final formatted ID (replaces the Name field).
    2. SequenceValue: The raw incrementing number.
    3. SequencePolicy: The lookup to the applied policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-distributor_po_management-264-0-0-production-enus/0f39f907-44d1-47a0-b99d-9940e2f2f9b9/images/icon_note.png)

Note

- The Name Field: The standard Auto Number on the Name field must remain active. The Sequence Service uses this to satisfy initial save requirements before overwriting it with the final formatted sequence number.
- Gap Reconciliation: You don't need to manually trigger number recovery. Numbers from deleted records are released for reuse immediately. A background job automatically recycles numbers from failed saves after 24 hours.
- Selective Sequencing: If you create a Purchase Order that doesn't meet any policy conditions, it defaults to the standard platform Auto Number, and the sequence fields remain blank.