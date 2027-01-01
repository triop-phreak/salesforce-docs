---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a36857a949a51fc1d2fdc9cef1a6b3632809d0314aba6b42becec53b6775c3c
title: Object Model Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_object_model_types_666883.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_object_model_types_666883.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f55134e58eb2982477ea36f939fd341ac8fb521f114b64ddec3c337b035b34
description: This topic explains the types of objects described in the object list for each vertical application.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Object Model Types

This topic explains the types of objects described in the object list for each vertical application.

## Data Objects

Types of data objects are:

- _Master_ data objects contain master data which serves as reference data for the transactions tracked about the business. Master objects contain business data. Customer data is the most obvious example of master data.
- _Transactional_ data objects contain the business data that tracks the transactions that occur in the course of doing business. Campaigns, opportunities, quotes, orders, activities and cases are all transactional objects.
- _Setup_ data objects contain reference or master data that defines the business of the deploying company, for example: products, prices, profile attributes, and template activities. Setup data might be shipped from Vlocity to a customer to expedite the setup process. To configure the software and data for their business, companies then customize the setup data in sandbox environments, test it, and migrate it into test and production orgs.
- _Setup/transactional_ data objects store a mix of setup and transactional data.
- _Setup/master_ data objects store a mix of setup and master data.
- _Local copy_ data objects store a copy of (typically transactional) data that is mastered in another system. The source system is considered the source of truth for this data. The copy is stored to support certain business processes without requiring continuous connectivity to the source system. These objects can be replaced by Lightning Connect External Objects, custom objects, or other means that get the data directly from the source system.

## Other Object Types

Other object types are:

- Interface objects: Objects used to stage data such as DataRaptor definitions or to bulk-import and bulk-export business object data.
- System objects: Objects used by Vlocity software for internal purposes and logging.
- Deprecated objects: Objects that were introduced in earlier versions of Vlocity software and are no longer in use.