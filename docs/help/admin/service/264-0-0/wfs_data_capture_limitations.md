---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f856c275d4903b398bd4be8c53837a3e3b22eb1f94218f77a527f824e626c031
title: Data Capture Limitations and Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_data_capture_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_data_capture_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c874569408121d8194f8cd4104a0ee9477401497ccb978d127b1542eccd1a411
description: Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Data Capture Limitations and Guidelines

Data Capture has limitations and guidelines for offline data operations, performance, high-volume inspections, and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in orgs where Field Service and Discovery Framework are enabled.</td></tr></tbody></table>

## Forms and Flow Operations

- You can add Create, Update, or Delete operations only at the end of the flow. You can't add screens after or between Create, Update, or Delete operations. These operations can be in any order, as long as they're all at the end of the flow. This constraint protects offline integrity, because Create, Update, and Delete operations run only when a mobile worker is online.
- Create Records, Get Records, Update Records, and Delete Records operations retrieve only records of User Interface API enabled objects. See [All Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm).
- Subflows are supported, but you can't use Create, Update, or Delete operations with them.
- You can't mix components and questions in the same flow.

## Variables and Formulas

- Only these global variables are supported: `$Api`, `$Label`, `$Organization`, `$Profile`, `$System`, `$User`, `$UserRole`, `$Flow.CurrentDate`, `$Flow.CurrentDateTime`, `$Flow.InterviewStartTime`, and `$Flow.InterviewGuid`. See [Flow Resources: Global Variables](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_global_variables.htm&type=5&language=en_US).
- Collection variables aren't supported for conditional visibility.
- Record, Date & Time, and Date collection variables can't use the contains operator in Decision elements.
- For conditional visibility of Discovery Framework questions, you can't use the output of other questions in expressions. Use external data sources or user profile information instead.

## Performance and Scale

- You can't upload files larger than 100 MB. To compress image files, see [Media Utils](https://developer.salesforce.com/docs/component-library/bundle/lightning-media-utils/documentation).
- To avoid performance issues, use Data Capture on phones with more than 4 GB of RAM, and don't upload more than 10 files or images at a time.
- To avoid performance issues, break complex single-screen forms into multiple screens.
- Data Capture supports up to 2,000 records per data operation. For mobile stability, keep each operation to 250 records or fewer. For inspections that generate many violations, keep each submission within this guideline.
- For Get Records, you can sort a maximum of 2,000 records. To improve sort speed, use filters or a sort order.
- Prime high-volume reference data, such as regulatory codes, with Briefcase Builder. Test sync and search performance for your data volume before rollout.

## Permissions and Licenses

- Generating PDFs for completed Data Capture forms is available only in Unlimited Edition. PDFs are generated server-side and can't be generated offline.

## General Limitations

- Data Capture is supported only on the Field Service mobile app.
- When you use deep links, the URL must be shorter than 2,000 characters.
- Custom footer button labels aren't supported.