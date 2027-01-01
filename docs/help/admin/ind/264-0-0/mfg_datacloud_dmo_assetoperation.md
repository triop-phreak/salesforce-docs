---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fdba67d494fafc5b0ce568919cf24800e8834bbd0e03a7955a12c5448e82966
title: Asset Operation Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_dmo_assetoperation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_dmo_assetoperation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29232e1fc6acac63436d03321ec2f7c35de1a9b57ef366757d74388e576f4bbc
description: Use the Asset Operation telematics data model object in Data 360 to store data related to the operation cycle of an asset. To bring in the data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the details of an operation cycle of the asset.
products:
  - Manufacturing
release: "264"
---
# Asset Operation Data Model Object

Use the Asset Operation telematics data model object in Data 360 to store data related to the operation cycle of an asset. To bring in the data related to assets such as generators, forklifts, or conveyor belts, use this object to represent the details of an operation cycle of the asset.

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
| Asset Operation Id | The ID of an asset operation. |
| Telematics Provider | The ID of a telematics provider. |
| Asset Unique Identifier | The unique identifier of an asset, such as the serial number or the vehicle identification number. |
| Shift Id | The ID of the shift that's related to an asset operation. |
| Shift Start Time | The start date and time of a shift for an asset operation cycle. |
| Shift End Time | The end date and time of a shift for an asset operation cycle. |
| Run Duration | The run duration of an asset operation. |
| Run Duration Unit of Measure | The unit of measure for the duration of the asset operation. |
| Idle Duration | The duration that the asset operation is idle for. |
| Idle Duration Unit of Measure | The unit of measure for the idle duration of the asset operation. |
| Internal Organization | Internal business unit related to the asset that data is generated for. |
| Operator Id | ID of the operator related to the asset that data is generated for. |
| Pause Duration | The duration that the asset operation is paused for. |
| Pause Duration Unit of Measure | The unit of measure for the pause duration of the asset operation. |
| Asset Category | The category of asset that's related to an asset operation, such as a vehicle or any other asset. |
| Asset | The ID of the asset related to an asset operation cycle. |