---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9092a1a3f83156df90d849d8a6dd919f6a5fe0188da0627d95baa954f2795ced
title: Salesforce SOQL Technical Vendor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_sfsoql.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_sfsoql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cd8d59e7302ad7eb53e24e2f20d97cef4ba7154406680c73874fd6e565466cc
description: The connector allows using SOQL to pull data from any Salesforce entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Salesforce SOQL Technical Vendor

The connector allows using SOQL to pull data from any Salesforce entity.

You can use [Workbench](https://workbench.developerforce.com/query.php) to build your query.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Workbench is no longer a supported tool. Contact Salesforce support if you need extra help.

Channel: Salesforce can be used for different purposes, the most common uses relate to the CRM, Buy Data and Product Data Stream Types. Be sure to check which Data Stream Type best suits your needs, if no existing Data Stream Type seems appropriate, use the Generic Data Stream Type.

Data Lagging: 1 day.

## Prerequisites

- Salesforce username and password.

## Details

- In the CRM Data Stream Type the Marketing Cloud Intelligence platform relies on the **Modified Date**, **Stage**, and **Status** fields to display the data correctly, therefore it’s important you retrieve these fields.
- Under **Retrieval Settings**, choose to exclude deleted or archived **Entities** by selecting the appropriate checkbox.

## General Settings

- From the **Data Stream Type** dropdown list, select the Data Stream Type you’re pulling data for.
- From the **Data Stream Source** dropdown list, select the source you’re pulling data for.
- From the **Default Channel Name** dropdown list, select the Channel Name you’re pulling data for.

## Advanced Settings

This section allows you to define advanced settings for your API connector and are the same for all API connectors.

## Extended Properties

None.

## Known Issues

- Marketing Cloud Intelligence doesn’t support the Sandbox connection.

## How to QA Your Data

This section describes how to make sure your Data is working in Marketing Cloud Intelligence.

- Create the desired report in the Salesforce SOQL UI for the required date range.
- Next, process the relevant Data Stream in Marketing Cloud Intelligence for the same date range.
- Create a Report/Table Widget/Pivot Table within Marketing Cloud Intelligence containing the exact same Dimensions and Measurements for the same report and date range.
- Compare the Measurement Totals and make sure they’re aligned.