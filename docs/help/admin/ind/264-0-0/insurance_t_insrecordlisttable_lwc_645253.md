---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f16c811dd96ebed2832e96ff2047acd969b51516b01cee516dea717867dd6ea
title: insRecordListTable LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_insrecordlisttable_lwc_645253.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_insrecordlisttable_lwc_645253.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23de9b096b20d48cddb0edff107ac7cc7b762c4c7ed87d81416ba857a3be7028
description: This component displays a list of records from a data source that is provided to the component.
products:
  - Insurance
release: "264"
---
# insRecordListTable LWC

This component displays a list of records from a data source that is provided to the component.

This component works on the desktop.

Here's what it looks like:

![Illustrates how the component renders in the UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insrecordlisttable.png)

The **insRecordListTable** LWC displays:

1. Options to sort the records
2. Record details
    
    This can be configured to customize which columns are displayed
3. Options to filter records
4. The quote for the account
5. An icon for the account

## What Users Can Do on this LWC

With the **insRecordListTable** LWC, users can:

- Sort records
- Filter records
- Navigate to a specific record within the list

## What this LWC Does

When the user clicks the record, the **insRecordListTable** LWC retrieves the row ID for the quote and navigates to it.

## Services Called by this LWC

The **insRecordListTable** LWC doesn't call any services.

## Other LWCs Used by this Component

The **insRecordListTable** LWC uses these components:

- **pubsub**
- **navigateAction**
- **insField**

## Extend this LWC

To learn how to extend this component, see Extend, Modify, or Replace a Lightning Web Component