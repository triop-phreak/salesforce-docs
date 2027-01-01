---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ade4b5272d17a8dcd856e2f035bff3ba95ec7525b0e8853f2e396f917c5b0c5
title: Data Coverage for Salesforce Maps and Sales Performance Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_reference_data_coverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_reference_data_coverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d404165290dccf3befe6d17627481d4e47e099a14830bd0455caf2663305b8c3
description: Access coverage for the data that's available in Salesforce Maps, Salesforce Maps Advanced, Sales Planning, and Territory Planning. For each country that matters to you, identify available data such as latitude and longitude coordinates, routes, and territory boundaries.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Data Coverage for Salesforce Maps and Sales Performance Management

Access coverage for the data that's available in Salesforce Maps, Salesforce Maps Advanced, Sales Planning, and Territory Planning. For each country that matters to you, identify available data such as latitude and longitude coordinates, routes, and territory boundaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

## Access to Data Coverage

Download the [Data Coverage by Country for Salesforce Maps Products and Sales Planning](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/salesforce_maps_data_coverage.xlsx) spreadsheet.

## Boundary Discrepancies

Salesforce Maps and Sales Planning products include boundary data sourced from numerous third-party data providers. Boundaries from these data providers can differ from your sources.

Salesforce Maps works with multiple third-party data providers that supply property, business, and other data sets. These vendors periodically update their data, and your data layers reflect those changes. Data from these providers is subject to change at any time. If a provider changes its data format, Salesforce Maps includes new data layers for you to plot on the map. Salesforce Maps can update, replace, or remove vendor-supplied data at any time.

If you use Salesforce Maps and prefer to overlay other boundaries, such as disputed or political boundaries, select from the Esri™ ArcGIS Living Atlas of the World catalogue.

If the boundaries within Salesforce Maps products and Sales Planning seem inaccurate to you, contact Salesforce Customer Support.

- Your support engineer can investigate potential data issues. If an issue originates in Salesforce Maps products or in Sales Planning, the product team can schedule its resolution.
- And Salesforce can work with the data providers to correct inaccuracies. But Salesforce can’t control whether or when providers resolve any of their inaccuracies.