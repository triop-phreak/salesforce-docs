---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f93425c96c4016759bf9c7d41208e15227c5991ada468dea39d491bfae1e84b
title: Salesforce Object Behavior
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/object-behavior/sforce-api-concepts-object-behavior.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-concepts-object-behavior.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c645e5767671bc45b21d8f3daad72379dd6f70d6433ae1dcc689be9db6f63e6b
products:
  - Salesforce Platform
---

# Salesforce Object Behavior

Learn how objects are related and how to choose the right Salesforce object for your data and transactions. Objects are categorized by data flow, storage, and transaction type, with some requiring specific licenses or managed packages.

Prefer listening to reading? Check out our AI-generated podcast on object behavior.


Just as you pick different tools from your toolbox for different jobs, pick an object type based on the type of data you have and the kind of transactions you expect.

The type of object that you need is determined by the data you want to store in it and how you expect to interact with it.

Determine the properties of the data that you want to store:

- Structure—hierarchical, tabular, or unstructured

- Volume—high-scale or average

- Size - maximum size of data to store

- Storage—short-term or long-term storage

Determine how you want to interact with the data:

- Transaction—ACID, OLAP, OLTP

- Operation—Create, Read, Update, Delete

- Latency—How often you must process or update the data for it to be useful

## Objects by Data Flow

Data flows into Salesforce from a variety of data sources. With the addition of Data Cloud, data also flows between objects that contain the same data but are of different types. For example, let's say that the data for an account is entered into a Sales org and then ingested into Data Cloud via the CRM connector. Any object that contains data for your org, including standard, custom, or external objects, can use the CRM connector to ingest data into Data Cloud. Other systems also connect to Data Cloud and store account data or metadata inside Data Cloud in their own schemas as Data Lake Objects (DLOs). The different schemas for objects containing account data are mapped to a single Account data model object (DMO) schema and then harmonized into an Account unified data model object.

![Data Flow for Account Object](https://developer.salesforce.com/media/object-reference/DataCloudObjects_DataFlow.png)

## Objects by Data Domain

CRM objects are stored on every org as long as you have a license for the feature that uses them. These objects include standard objects, custom objects, and entity interfaces. Big Objects are available only via licenses or managed packages and are stored differently, but are accessible to any org. Data Cloud objects are stored in Data Cloud and are packaged in data kits. Additional data can be represented in your org, but stored in third-party systems using custom external objects. You can also store data in systems that participate in our zero copy program and query them like native Data Cloud objects.

Data Cloud objects are stored in Data Cloud.

External data is stored outside Salesforce.

![Objects organized by where they are stored](https://developer.salesforce.com/media/object-reference/DataCloudObjects_DataStorage.png)

## Objects by Transaction Type

For data stored outside Salesforce, the transaction type can’t be guaranteed. However, the objects are grouped according to how most data of each type is stored and integrated with Salesforce.

ACID transactions are supported for standard objects, custom objects, entity interfaces, and custom external objects.

OLTP transactions are supported for standard and custom Big Objects.

OLAP transactions are supported for Data Cloud objects.

![Objects by transaction type.](https://developer.salesforce.com/media/object-reference/DataCloudObjects_TransactionType.png)

- **[Object Groups](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-concepts-object-groups.md)**


    Objects can be grouped in any number of ways. Object groups are based on where data is stored, how it's used, and which licenses are required to access it.

- **[Salesforce Object Types](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-concepts-object-types.md)**


    In the Salesforce Platform, an object type used to refer to whether an object was standard or custom. A standard object has a schema determined by Salesforce. A custom object has a schema determined or created by you. However, as the platform has continued to evolve, there are now many more types of objects.

- **[Object Cheatsheet](https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-concepts-object-cheatsheet.md)**


    At a glance, see how objects compare to each other.
