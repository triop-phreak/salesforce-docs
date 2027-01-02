---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85194644f638d555179ec5d30fe5ba6d585ac96d2279cb501cbe7c92eaf9264e
title: Vehicle Inventory BOD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/automotive/guides/vehicle-inventory-bod.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive/guide/vehicle-inventory-bod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1da840fc3cd6352809b60308ff65c7de9d624b4aa14f0fd64877eb2719e2566f
products:
  - Automotive
---
# Vehicle Inventory BOD

The Vehicle Inventory integration within the Standards for Technology in Automotive Retail (STAR) framework retrieves vehicle inventory data from external systems and syncs them with Automotive Cloud. This integration enables Salesforce to establish robust connections with external platforms, facilitating the ingestion of vehicle inventory information in the standardized STAR format. Subsequently, the integration efficiently processes this data, ensuring its integration into relevant Salesforce modules for streamlined vehicle inventory management.

For more information, see Vehicle Inventory.

Here are the Data Area details for Vehicle Inventory BOD:

- Noun: VehicleInventory
- Verbs:
  - CHANGE - RESPOND (As response verb)
  - GET - SHOW (As response verb)
  - PROCESS - ACKNOWLEDGE (As response verb)

Vehicle Inventory BOD supports these operations:

- Change vehicle inventory
- Get vehicle inventory
- Process vehicle inventory

A Vehicle Inventory BOD has this following message hierarchy:

![Vehicle Inventory BOD Message Hierarchy](https://developer.salesforce.com/docs/media/automotive/automotive_vehicleinventory.png)

## Use Vehicle Inventory Integration APIs

Download the Vehicle Inventory BOD zip file, unzip it, and import the WSDL file to the SoapUI editor to make edits and then run the application.

For details, see [Get Started with STAR Integrations](https://developer.salesforce.com/docs/industries/automotive/guide/get-started.html).
