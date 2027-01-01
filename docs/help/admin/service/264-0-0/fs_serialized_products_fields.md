---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70ebf3c85973cc402695c1c719e8c169b9143a77d3c6f0d3b2e0219e2733e817
title: Serialized Products and Serialized Products Transactions Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_serialized_products_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_serialized_products_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c782e1a393f88ad9e999fd363184358c0abcfe5e62e6ea914f734cb3584b21a
description: Review the Serialized Products and Serialized Products Transactions fields. Sometimes you can’t see or edit certain fields because of your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Serialized Products and Serialized Products Transactions Fields

Review the Serialized Products and Serialized Products Transactions fields. Sometimes you can’t see or edit certain fields because of your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Serialized Products

Each serialized product has a serial number. They have these fields.

 
| Field Name | Description |
| --- | --- |
| Asset | The asset associated with the serialized product. |
| Expiration Date | The date the product expires. |
| Name | The name of the serialized product record (auto-generated). |
| Owner Name | The person who owns the serialized product. |
| Product | The product associated with the serialized product. |
| Product Item | The product item associated with the serialized product. |
| Serial Number | The serial number of the product. |
| Status | The status of the serialized product. |

## Serialized Products Transactions

Serialized product transactions are auto-generated records that help you track the status change for a serialized product. They have these fields.

 
| Field Name | Description |
| --- | --- |
| Name | The number automatically assigned to the serialized product. |
| Serialized Product | The serialized product associated with the transactions. |
| Related Record | The product transfer or product consumed associated with the serialized product. |
| Transaction Type | The action that the transaction tracks. |