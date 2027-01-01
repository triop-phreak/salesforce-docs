---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b297408a787bfe1fab44f2f3e52fa7f60d25b0a27f15e2d4e571ff64d493b4a
title: Choosing a Method for Importing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/import_which_data_import_tool.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.import_which_data_import_tool.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5891c166e9205edcc592219fcb482f0ab1a0527be6e048ef964bab52f5601af
description: Learn about your options for importing data into Salesforce.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Choosing a Method for Importing Data

Learn about your options for importing data into Salesforce.

      
| Tool | Editions supported | Number of records you can import or export | Import | Export | Internal or external to Salesforce | Additional information |
| --- | --- | --- | --- | --- | --- | --- |
| Basic Data Import | Enterprise and Performance | Up to 50,000 | Yes | No | Internal | An in-browser tool that provides a simplified approach for users who only need to import contacts and leads. For details, see [Contact and Lead Imports](https://help.salesforce.com/s/articleView?id=sales.sales_core_import_csv.htm&type=5&language=en_US) in Sales Cloud. |
| Data Import Wizard | All, except Personal and Database.com Editions | Up to 50,000 | Yes | No | Internal | An in-browser wizard that imports your org’s accounts, contacts, leads, solutions, campaign members, and custom objects. |
| Data Loader | Enterprise, Unlimited, Performance, Developer, and Database.com Editions | Between 5,000 and 5 million | Yes | Yes | External | Data Loader is an application for the bulk import or export of data. Use it to insert, update, delete, or export Salesforce records. |
| dataloader.io | All | Varies by dataloader.io plan | Yes | Yes | External | Dataloader.io is a cloud-based data import tool powered by Mulesoft. For product details, see the [pricing overview](https://dataloader.io/pricing). |

#### See Also

- [Data Import Wizard](https://help.salesforce.com/s/articleView?id=xcloud.data_import_wizard.htm&release=264.0.0&type=5 "You can use the Data Import Wizard to import accounts, contacts, leads, solutions, campaign members, person accounts, and custom objects. You can import up to 50,000 records at a time.")
- [Salesforce Data Import](https://help.salesforce.com/s/articleView?id=xcloud.importing.htm&release=264.0.0&type=5 "Salesforce offers several ways to import your data. You can import up to 50,000 records into Salesforce.")