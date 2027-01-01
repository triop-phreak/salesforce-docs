---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d55e469da8fb8907a1667e7970f89ded5d11515c37f4560cbf3b92a2198d9122
title: Data Type Compatibility for Field and Attribute Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_comptibility_for_field_and_attributes_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_comptibility_for_field_and_attributes_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a6a0b2da19490ce05077c58534e2b9576130c35c78f681243d556742d1f6581
description: When you map a source attribute or field to a target attribute or tag, Dynamic Revenue Orchestrator (DRO) validates that the source and target data types are compatible. If they aren't compatible, the mapping can't be created.
products:
  - Revenue Cloud
release: "264"
---
# Data Type Compatibility for Field and Attribute Mapping

When you map a source attribute or field to a target attribute or tag, Dynamic Revenue Orchestrator (DRO) validates that the source and target data types are compatible. If they aren't compatible, the mapping can't be created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

This table lists the supported target data types for each source data type.

Supported Source-to-Target Data Type Mappings  
| Source Data Type | Supported Target Data Types |
| --- | --- |
| String (Context Tag) | String, Text |
| Text (Product Attribute) | String, Text |
| Date/Time | Date/Time, Date, String, Text |
| Date | Date, datetime, String, Text |
| Boolean (Context Tag) | Boolean, Checkbox, String, Text |
| Checkbox (Product Attribute) | Boolean, Checkbox, String, Text |
| Picklist | Picklist, String, Text |
| Currency | Currency, String, Text, Number |
| Number | Number, String, Text, Currency |
| Percent | Percent, String, Text |

- A context tag's String corresponds to a product attribute's Text datatype, and a context tag's Boolean corresponds to a product attribute's Checkbox. You can map between these equivalent types.
- Any data type that isn't listed in the table can map only to the same data type, or to String or Text.

#### See Also

- [Define Field and Attribute Mapping](https://help.salesforce.com/s/articleView?id=ind.dro_define_field_and_attribute_mapping.htm&release=264.0.0&type=5 "Define how Dynamic Revenue Orchestrator (DRO) maps fields and attribute data between products. DRO uses this mapping to copy or transform commercial order data to the data that fulfillment systems or processes require.")