---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8e790ca06000920769246e126751771f9cb827d57c89b18a8c8685d8b105c79
title: Datasource Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_datasource_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datasource_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 492e572f0bb77566ed92656595e0de153316459d556a286e65d488aa3751005c
description: Use datasource contracts to access and manipulate data from an existing database.
products:
  - Consumer Goods
release: "264"
---
# Datasource Contracts

Use datasource contracts to access and manipulate data from an existing database.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

- The data source files use the `backendSystem` value `sfc` for the platform and `sf` for the Managed Package (MP).

The datasource contract represents an abstraction between the data layer (the SQLite database) and the business object layer. The framework uses datasource contracts to construct SQL queries, which are run on the local SQLite database to fetch the entries or data from the database, to update existing records, or to insert new records. Datasource contracts reside in the DS folder of a module in your Modeler workspace.

![Modeler architecture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_modeler_architecture.png)

Use datasource contracts to map the simple properties from a business object to the database table attributes. Every business object in Modeler, including BOs, list objects, and lookup objects, references a specific type of data source. You can model all these data sources by using the datasource contract:

- Business object data sources for business objects.
- List object data sources for list objects in business objects.
- Object lookup data sources for object lookups in business objects.

## Datasource Naming Convention

The name and file name of the datasource is a combination of the prefix Ds and the name of the assigned business object specified in camel case.

Datasource contract file name: Ds + (value of businessObjectClass) + \_sf.datasource.xml.

For example, if the businessObjectClass name is BoOrder and the backendSystem value is Salesforce, the contract file name is DsBoOrder\_sf.datasource.xml.

- **[Datasource Contract Definition](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datasource_contract_definition.htm&release=264.0.0&type=5)**  
    Use the various elements that constitute a datasource contract to define a datasource.
- **[Generate a Datasource Preview](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datasource_preview.htm&release=264.0.0&type=5)**  
    To verify that you correctly defined the datasource contract, review the SQL statement generated from the datasource contract.
- **[External and Standard Datasource Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_external_standard_datasource_contract.htm&release=264.0.0&type=5)**  
    The result of using either of these two formats is the same; it’s just the modeling approach that’s different. However, in the documents that describe the XML syntax in more detail, we discuss only the syntax for standard data source contracts.