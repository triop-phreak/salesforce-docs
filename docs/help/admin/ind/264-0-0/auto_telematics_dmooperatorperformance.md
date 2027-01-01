---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eac018617d11cca2bd98512fff87e4232e1588aa4b31cb2cc943a5b878e345ba
title: Operator Performance Summary Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmooperatorperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmooperatorperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b50e655210bc9ab9e4d3fa24b7bcbfa3a37aa37947e2148ca6daf8a3a1f9bd1b
description: Use the Operator Performance Summary telematics data model object in Data Cloud to store data about an operator’s performance over a period. To bring in the data related to assets such as heavy machinery, charging stations, and trailers, use this object to represent the operator’s performance summary.
products:
  - Automotive
release: "264"
---
# Operator Performance Summary Data Model Object

Use the Operator Performance Summary telematics data model object in Data Cloud to store data about an operator’s performance over a period. To bring in the data related to assets such as heavy machinery, charging stations, and trailers, use this object to represent the operator’s performance summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Operator Performance Summary ID | ID of an operator's performance record. |
| Telematics Provider ID | ID of the telematics event provider that generates data for an asset operator's performance. |
| Operator ID | ID of the asset operator. |
| Internal Organization | Internal organization related to the asset that the operator’s performance data is generated for. |
| Effective Start Date | Date from when the asset operator’s performance data is generated. |
| Effective End Date | Date until when the asset operator’s performance data is generated. |
| Shift Count | Number of shifts attended by the asset operator. |
| Violation Count | Number of violations committed by the asset operator. |
| Contact ID | ID of the contact who is the asset operator. |