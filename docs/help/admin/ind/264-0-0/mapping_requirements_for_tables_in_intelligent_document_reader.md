---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15f2367f4642762223186d60f2c6445a243ffad2f438b9423241635cea53b065
title: Mapping Requirements for Tables in Intelligent Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mapping_requirements_for_tables_in_intelligent_document_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mapping_requirements_for_tables_in_intelligent_document_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60553048aa32815b1e6728a47238d3314ccbb4282ade893056fd3d6f31401d9f
description: When you use tables in Intelligent Document Reader, make sure that each table’s headers correspond accurately to the relevant object fields in Salesforce. This mapping ensures easy integration and accurate data extraction from documents.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Mapping Requirements for Tables in Intelligent Document Reader

When you use tables in Intelligent Document Reader, make sure that each table’s headers correspond accurately to the relevant object fields in Salesforce. This mapping ensures easy integration and accurate data extraction from documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

## Map Table Headers to Object Fields

Each column header in the extracted table must align with a specific field in the corresponding Salesforce object. For example, if a table extracted from a document lists Product Name, Price, and Quantity, these headers must map directly to fields such as Product Name, Price, and Quantity in the Salesforce object.

## Supported Table Types

Intelligent Document Reader supports various types of tables for data extraction.

- Simple tables with clearly defined rows and columns.
- Tables with merged cells but maintain a consistent structure.
- Tables with nested rows or columns, provided that the hierarchical structure of the rows or columns is well defined.

## Salesforce Entity Integration

Each row extracted from a table corresponds to a record within a Salesforce entity. This integration ensures that data extracted from documents is accurately mapped to fields within Salesforce records.