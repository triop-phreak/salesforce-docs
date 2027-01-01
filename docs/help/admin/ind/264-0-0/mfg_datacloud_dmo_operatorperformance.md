---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eadcb0cad1bacd5c8f1e972cf70420b168b9a463d7e96d6f4cc5bd845820ade1
title: Operator Performance Summary Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_dmo_operatorperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_operatorperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9ba8d42f769925cb8b4857e18ba01512d4ec972a02aa02b993bad7d368f609f
description: Use the Operator Performance Summary telematics data model object in Data 360 to store data about an operator’s performance over a period. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the operator’s performance summary.
products:
  - Manufacturing
release: "264"
---
# Operator Performance Summary Data Model Object

Use the Operator Performance Summary telematics data model object in Data 360 to store data about an operator’s performance over a period. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the operator’s performance summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Fields in the Data Model Object

 
| Field | Description |
| --- | --- |
| Operator Performance Summary Id | The ID of an operator's performance record. |
| Telematics Provider | The ID of the telematics event provider that generates data for an asset operator's performance. |
| Operator | The ID of an asset operator. |
| Internal Organization | The internal organization related to the asset that the operator’s performance data is generated for. |
| Effective Start Date | The date from when the asset operator’s performance data is generated. |
| Effective End Date | The date till when the asset operator’s performance data is generated. |
| Shift Count | The number of shifts attended by an asset operator. |
| Violation Count | The number of violations committed by an asset operator. |
| Contact | The ID of the contact who is the asset operator. |