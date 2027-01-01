---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10b34042340325c8fdd4fe267ccc79f23d73da225c64ffbe482dd3ed3bd5a86a
title: Supported Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_supported_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_supported_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef07a82a9db85f955eac49d5d9ba508d1de06cc792aa74313d91f89f2d87a1d2
description: When creating store questions and surveys, ensure that your questions use one of the five supported data types.
products:
  - Consumer Goods
release: "264"
---
# Supported Data Types

When creating store questions and surveys, ensure that your questions use one of the five supported data types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Supported Types

  
| Data Type | UI Rendering | Behavior and Specifications |
| --- | --- | --- |
| Boolean | Yes/No Toggle | Includes a blank (unanswered) tri-state. Captures True, False, or blank. |
| Picklist | Single-Select Toggle or List | Captures a single selection from defined picklist values. |
| DateTime | Date Picker | Supports minimum (MinDate, Today) and maximum (MaxDate, NextYear) date policies. |
| Decimal | Numeric Entry | Accepts numeric input with configurable decimal places. |
| String | Free-Text Field | Accepts standard text entries. |