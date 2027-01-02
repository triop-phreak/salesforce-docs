---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7573af741363853b8c444fed000b83a954f03cc4ff598901cfa6af90f15af679
title: Working with Data in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/apex-data-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-data-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab88df4fabefe4e34cc1af7790b3f2896ad521551ee824c4be5c6927746605f0
products:
  - Salesforce Platform
---

# Working with Data in Apex

You can add and interact with data in the Lightning Platform persistence layer. The sObject data type is the main data type that holds data objects. You’ll use Data Manipulation Language (DML) to work with data, and use query languages to retrieve data, such as the (), among other things.

- **[Working with sObjects](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/datatypes/langcon-apex-sobjects.md)**


    In this developer guide, the term _sObject_, when used as a placeholder value, refers to any object that can be stored in the Lightning platform database.

- **[Data Manipulation Language](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/dml/langcon-apex-dml.md)**


    Apex enables you to insert, update, delete or restore data in the database. DML operations allow you to modify records one at a time or in batches.

- **[SOQL and SOSL Queries](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/soql/langcon-apex-soql.md)**


    You can evaluate Salesforce Object Query Language (SOQL) or Salesforce Object Search Language (SOSL) statements on-the-fly in Apex by surrounding the statement in square brackets.

- **[SOQL For Loops](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/loops/langcon-apex-loops-for-soql.md)**


    SOQL `for` loops iterate over all of the sObject records returned by a SOQL query.

- **[sObject Collections](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/collections/apex-sobject-collections.md)**


    You can manage sObjects in lists, sets, and maps.

- **[Dynamic Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/dynamic/apex-dynamic.md)**

- **[Apex Security and Sharing Model](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-security-sharing-chapter.md)**


    The Apex security model includes record-level, field-level, and object-level security mechanisms. You can control record-level security modes by using the `with sharing`, `without sharing`, and `inherited sharing` keywords on classes. Apex runs in user mode by default, which means that user permissions on objects and field-level security are respected. A user cannot run code that tries to access fields or objects that are hidden from the user. Other security mechanisms include the `Security.stripInaccessible()` method, and Field and SObject describe methods.

- **[Custom Settings](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-customsettings.md)**


    Custom settings are similar to custom objects. Application developers can create custom sets of data and associate custom data for an organization, profile, or specific user. All custom settings data is exposed in the application cache, which enables efficient access without the cost of repeated queries to the database. Formula fields, validation rules, flows, Apex, and SOAP API can then use this data.
