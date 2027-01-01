---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adde76667493a95f816fda62284d5d7c6503b4391c804e631a3103ee644468cf
title: Asset Operation Operator Behavior Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_telematics_dmoassetoperationoperatorperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_telematics_dmoassetoperationoperatorperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac69409ae7ed119f882dc254058b8e76d7041750c93fad1d2c55be5e1de2f1f9
description: Use the Asset Operation Operator Behavior telematics data model object in Data Cloud to store the data about an operator’s performance during a single run of an asset. To bring in the data related to assets such as heavy machinery, charging stations, or trailers, use this object to represent the performance of the asset operator for each shift. If you bring in the data related to vehicles, use the Vehicle Trip Driver Performance object to store the data about the performance of a driver during a single vehicle trip.
products:
  - Automotive
release: "264"
---
# Asset Operation Operator Behavior Data Model Object

Use the Asset Operation Operator Behavior telematics data model object in Data Cloud to store the data about an operator’s performance during a single run of an asset. To bring in the data related to assets such as heavy machinery, charging stations, or trailers, use this object to represent the performance of the asset operator for each shift. If you bring in the data related to vehicles, use the Vehicle Trip Driver Performance object to store the data about the performance of a driver during a single vehicle trip.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Operation Operator Performance ID | ID of an asset operator's performance during an operation. |
| Asset Operation Operator Behavior ID | ID of a record used to uniquely identify the data. |
| Telematics Provider | ID of the telematics event provider that generates the data of the asset operator's performance for an operation. |
| Operator ID | ID of the asset's operator whose performance data is generated. |
| Operation Shift Part Count | Number of parts in a single shift of the asset operation. |
| Asset Operation Style | Operation style of the asset operator, such as aggressive, harsh, or inconsistent. |
| Using Phone | Indicates whether the asset operator was using their phone during the operation (true) or not (false). |
| Smoking | Indicates whether the asset operator was smoking during the operation (true) or not (false). |
| Idle | Indicates whether the asset operator was idle during the operation (true) or not (false). |
| Internal Organization | Internal organization unit related to the asset for which the operator’s behavior data is generated for the operation. |
| Asset Operation | ID of the asset operation for which the operator's performance data is generated. |
| Asset Participant | ID of the contact who is the asset operator. |