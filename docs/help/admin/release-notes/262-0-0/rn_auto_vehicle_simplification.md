---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f696960e29262d442bcd86199efeef3f50660684a0781f6bd11e5841abe2f45
title: Import Vehicle and Product Data in Bulk By Using Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_auto_vehicle_simplification.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_vehicle_simplification.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99efd70eb292472498cfb62d0724a0ea1187961e071a0059ba656ceab7ec738a
description: Upload large volumes of product, asset, and vehicle data from CSV files by using predefined Data Processing Engine (DPE) templates. You can quickly populate your records by mapping CSV data to multiple objects simultaneously, reducing manual entry for large data sets. Create vehicle records in a more simplified way now rather than creating products, vehicle definitions, and assets separately as done before. Handle complex object relationships, such as connecting Vehicles to Assets or Products to Vehicle Definitions, and accelerate your initial setup and ensure data consistency across Automotive operations.
products:
  - Cross Cloud
release: "262"
---
# Import Vehicle and Product Data in Bulk By Using Templates

Upload large volumes of product, asset, and vehicle data from CSV files by using predefined Data Processing Engine (DPE) templates. You can quickly populate your records by mapping CSV data to multiple objects simultaneously, reducing manual entry for large data sets. Create vehicle records in a more simplified way now rather than creating products, vehicle definitions, and assets separately as done before. Handle complex object relationships, such as connecting Vehicles to Assets or Products to Vehicle Definitions, and accelerate your initial setup and ensure data consistency across Automotive operations.

**Where:** This change applies to Lightning Experience in Enterprise and Developer editions where Automotive and Data Cloud are enabled.

**Who:** To use this feature, users need the Data Cloud Admin and Advanced CSV Data Import permission sets.

**How:** An admin must first enable Data Cloud and Data Processing Engine in Setup. Use the App Launcher to navigate to **CSV Import** and select the option to import data using DPE templates. Choose the template that matches your data set:

- **Add Products and Vehicle Definitions**: Use this to add and update Product2 and Vehicle Definition records.
- **Add Assets and Vehicles**: Use this to add Asset and Vehicle records by mapping fields such as Account ID, Vehicle Definition ID, and VIN.

Upload your CSV file and run the DPE to process the bulk import.