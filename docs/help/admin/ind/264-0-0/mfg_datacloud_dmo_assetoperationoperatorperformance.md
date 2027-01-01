---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab34b1f3834a26956a1e245ba898e67d78627a0d9b21d300fdc8c142b9d7a59a
title: Asset Operation Operator Behavior Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_dmo_assetoperationoperatorperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assetoperationoperatorperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60e8b975f275c850619f0441c4c98bcfad4b7fc241c464b873ad4984258f9bf0
description: To store data about an operator’s performance during a single run of an asset, use the Asset Operation Operator Behavior telematics data model object in Data 360. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the performance of the asset operator for each shift.
products:
  - Manufacturing
release: "264"
---
# Asset Operation Operator Behavior Data Model Object

To store data about an operator’s performance during a single run of an asset, use the Asset Operation Operator Behavior telematics data model object in Data 360. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the performance of the asset operator for each shift.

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
| Operation Operator Performance ID | The ID of an asset operator's performance during an operation. |
| Asset Operation Operator Behavior Id | The ID of a record that uniquely identifies the data. |
| Telematics Provider | The ID of the telematics event provider that generates the data of an asset operator's performance for an operation. |
| Operator | The ID of an asset's operator whose performance data is generated. |
| Operation Shift Part Count | The number of parts in a single shift of an asset operation. |
| Asset Operation Style | The operation style of an asset operator, such as aggressive, harsh, or inconsistent. |
| Using Phone | Indicates whether the asset operator used a phone during an operation (true) or not (false). |
| Smoking | Indicates whether the asset operator smoked during an operation (true) or not (false). |
| Idle | Indicates whether the asset operator was idle during an operation (true) or not (false). |
| Internal Organization | The internal organization unit related to the asset for which the operator’s behavior data is generated for an operation. |
| Asset Operation | The ID of an asset operation that the operator's performance data is generated for. |
| Asset Participant | The ID of the contact who is an asset operator. |