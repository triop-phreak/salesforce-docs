---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b69c59a81a4c23ec587af83de0c2ccaef7530a1b89994c542340b789be567fa7
title: Asset Performance Summary Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_dmo_assetperformance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assetperformance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9713bf67c0db84791e1aa2aa76c5744b4faa65848fda34a37789a2d70ef3a09d
description: Use the Asset Performance telematics data model object in Data 360 to store data about an asset’s performance over a period. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the performance summary of the asset.
products:
  - Manufacturing
release: "264"
---
# Asset Performance Summary Data Model Object

Use the Asset Performance telematics data model object in Data 360 to store data about an asset’s performance over a period. To bring in data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the performance summary of the asset.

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
| Asset Performance Summary Id | The ID of an asset's performance record. |
| Telematics Provider | The ID of the telematics event provider that generates data for an asset's performance. |
| Asset Unique Identifier | The unique identifier of an asset, such as the serial number or the vehicle identification number. |
| Effective Start Date | The date from when the asset performance data is effective. |
| Effective End Date | The date till when the asset performance data is effective. |
| Shift Count | The total number of shifts related to an asset that the performance data is generated for. |
| Operator Violation Count | The total number of operator violations related to an asset that the performance data is generated for. |
| Critical Event Count | The total number of critical events related to an asset that the performance data is generated for. |
| Fault Event Count | The total number of fault events related to an asset that the performance data is generated for. |
| Internal Organization | The internal business unit related to a vehicle that the performance data is generated for. |
| Asset Category | The type of asset that's related to an asset operation, such as a vehicle or any other asset. |
| Asset | The ID of the asset related to an asset operation cycle. |