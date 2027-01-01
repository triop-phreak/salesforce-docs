---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78685132f39b96c0c1f81769dee2683ccba97b9c50423293929ae2c993d44303
title: CSV File Format for Importing Asset and Vehicle Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_veh_csv_examples_asset_and_veh.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_examples_asset_and_veh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3bb31d6c06a091b389329f8a1dcef9691c205dd02efab7cfd1532abe9e11af2
description: Import data from an external source to use the Add Assets and Vehicles data processing engine. Create a CSV file with the following column headers for reference.
products:
  - Automotive
release: "264"
---
# CSV File Format for Importing Asset and Vehicle Data

Import data from an external source to use the Add Assets and Vehicles data processing engine. Create a CSV file with the following column headers for reference.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

  
| CSV Column Header | Column Value | Object |
| --- | --- | --- |
| Account\_Name | Indicates the name of the account. | Account |
| Account\_Phone | Indicates the phone contact of the account. | Account |
| Asset\_Name | Indicates the name of the asset. | Asset |
| Asset\_ExternalIdentifier | Indicates the unique external identifier of the asset. | Asset |
| VehicleDefinition\_Name | Indicates the name of the vehicle definition. | Vehicle Definition |
| Vehicle\_ExternalId | Indicates the external identifier of the vehicle. | Vehicle |
| Vehicle\_IdentificationNumber | Indicates the vehicle identification number of the vehicle associated with the account. | Vehicle |
| Vehicle\_Name | Indicates the name of the vehicle. | Vehicle |

Here’s a sample CSV for importing asset and vehicle data.

![CSV format example for Asset and Vehicle data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_csv_example_two.png)