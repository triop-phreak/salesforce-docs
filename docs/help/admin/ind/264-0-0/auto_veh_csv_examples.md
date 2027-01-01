---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c8d37cafcf5cb8f021fc4a9958742c62bd531a95259bf739aef103b0f1939b2
title: CSV File Format for Importing Product and Vehicle Definition Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_veh_csv_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f108c2c2ae991d7c3c4098e1c688bf4ba5872684f5eaab63c58623b1bf8e2e8
description: Import data from an external source to use the Add Products and Vehicle Definitions data processing engine. Create a CSV file with the following column headers for reference.
products:
  - Automotive
release: "264"
---
# CSV File Format for Importing Product and Vehicle Definition Data

Import data from an external source to use the Add Products and Vehicle Definitions data processing engine. Create a CSV file with the following column headers for reference.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

  
| CSV Column Header | Column Value | Object |
| --- | --- | --- |
| Product\_Name | Indicates the name of the product. | Product |
| Product\_ProductCode | Indicates the product code of the product. | Product |
| Product\_ExternalId | Indicates the unique external identifier of the product. | Product |
| Product\_ModelName | Indicates the model name of the product. | Product |
| Product\_MakeName | Indicates the make name of the product. | Product |
| Product\_ModelYear | Indicates the model year of the product. | Product |
| Product\_VehicleTrimLevel | Indicates the vehicle trim level of the product. | Product |
| Product\_Description | Indicates the description of the product. | Product |
| VehicleDefinition\_Name | Indicates the name of the vehicle definition. | Vehicle Definition |
| VehicleDefinition\_VehicleClass | Indicates the vehicle class of the vehicle definition. | Vehicle Definition |
| VehicleDefinition\_FuelSource | Indicates the fuel source of the vehicle definition. | Vehicle Definition |
| VehicleDefinition\_DrivetrainSystem | Indicates the drivetrain system of the vehicle definition. | Vehicle Definition |
| VehicleDefinition\_EngineName | Indicates the engine name of the vehicle definition. | Vehicle Definition |
| VehicleDefinition\_ExternalId | Indicates the unique external identifier of the vehicle definition. | Vehicle Definition |

Here’s a sample CSV for importing product and vehicle definition data.

![CSV format example for Product and Vehicle Definition data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_csv_example_one.png)