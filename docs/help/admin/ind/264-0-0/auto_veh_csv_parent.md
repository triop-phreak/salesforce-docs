---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce1d7479b8b055340d3dd0d243606c4940e9ee715002cd931478bb14620cc324
title: Use Data Processing Engines to Create Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_veh_csv_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 335506f83db940c438f8bd40404ba28c943d2ac47078907c0647c17a54657a86
description: Upload large volumes of product, asset, and vehicle data from CSV files by using predefined Data Processing Engine (DPE) templates. Map CSV data to multiple objects simultaneously. Create vehicle records without having to create products, vehicle definitions, and assets separately as done before. Handle complex object relationships, such as connecting Vehicles to Assets or Products to Vehicle Definitions.
products:
  - Automotive
release: "264"
---
# Use Data Processing Engines to Create Records

Upload large volumes of product, asset, and vehicle data from CSV files by using predefined Data Processing Engine (DPE) templates. Map CSV data to multiple objects simultaneously. Create vehicle records without having to create products, vehicle definitions, and assets separately as done before. Handle complex object relationships, such as connecting Vehicles to Assets or Products to Vehicle Definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Explore the Data Processing Engines

The Add Products and Vehicle Definitions Data Processing Engine definition adds Product and Vehicle Definition records through CSV ingestion for Automotive business processes. It combines rows of product and vehicle definition information in CSV files to write back data into the Product and Vehicle Definition objects to facilitate the simplified creation of these records in bulk. Clone this template and activate the definition to use in your org.

Similarly, the Add Assets and Vehicles Data Processing Engine definition adds Asset and Vehicle records through CSV ingestion for Automotive business processes. It combines rows of asset and vehicle information in CSV files to write back data into the Asset and Vehicle objects to facilitate the simplified creation of these records in bulk. Clone this template and activate the definition to use in your org.

- **[Set Up Data Processing Engines to Create Records in Bulk](https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_setup.htm&release=264.0.0&type=5)**  
    Configure your org with the required licenses, assign permission sets to users and set up Data Cloud to use Data Processing Engines to create product, asset, vehicle, and vehicle definition records in bulk.
- **[CSV File Format for Importing Product and Vehicle Definition Data](https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_examples.htm&release=264.0.0&type=5)**  
    Import data from an external source to use the Add Products and Vehicle Definitions data processing engine. Create a CSV file with the following column headers for reference.
- **[CSV File Format for Importing Asset and Vehicle Data](https://help.salesforce.com/s/articleView?id=ind.auto_veh_csv_examples_asset_and_veh.htm&release=264.0.0&type=5)**  
    Import data from an external source to use the Add Assets and Vehicles data processing engine. Create a CSV file with the following column headers for reference.