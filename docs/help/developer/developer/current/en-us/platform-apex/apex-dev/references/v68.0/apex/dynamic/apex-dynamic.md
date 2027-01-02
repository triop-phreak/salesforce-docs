---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5e147fbb7d9fdd03e0c16b2706ba185e718f4b90a39d5245291707ea6707ec7
title: Dynamic Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/dynamic/apex-dynamic.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9af2f60b425d29b57fc4af16539126e9647bc8634caa8cc463be35b62ec47fd
products:
  - Salesforce Platform
---

# Dynamic Apex

Dynamic Apex enables developers to create more flexible applications by providing them with the ability to:

- [Access sObject and field describe information](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describe-objects-understanding.md)

  _Describe information_ provides metadata information about sObject and field properties. For example, the describe information for an sObject includes whether that type of sObject supports operations like create or undelete, the sObject's name and label, the sObject's fields and child objects, and so on. The describe information for a field includes whether the field has a default value, whether it is a calculated field, the type of the field, and so on.

  Note that describe information provides information about _objects_ in an organization, not individual records.

- [Access Salesforce app information](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describetabs.md)

  You can obtain describe information for standard and custom apps available in the Salesforce user interface. Each app corresponds to a collection of tabs. Describe information for an app includes the app’s label, namespace, and tabs. Describe information for a tab includes the sObject associated with the tab, tab icons and colors.

- [Write dynamic SOQL queries](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.md), [dynamic SOSL queries](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.md) and [dynamic DML](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-dml.md)

  _Dynamic SOQL and SOSL queries_ provide the ability to execute SOQL or SOSL as a string at runtime, while _dynamic DML_ provides the ability to create a record dynamically and then insert it into the database using DML. Using dynamic SOQL, SOSL, and DML, an application can be tailored precisely to the organization as well as the user's permissions. This can be useful for applications that are installed from AppExchange.

- [Understanding Apex Describe Information](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describe-objects-understanding.md)

- [Using Field Tokens](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-field-tokens.md)

- [Understanding Describe Information Permissions](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-permissions.md)

- [Describing sObjects Using Schema Method](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describesobject.md)

- [Describing Tabs Using Schema Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describetabs.md)

- [Accessing All sObjects](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-global-describe.md)

- [Accessing All Data Categories Associated with an sObject](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-data-categories.md)

- [Dynamic SOQL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-soql.md)


    _Dynamic SOQL_ refers to the creation of a SOQL string at run time with Apex code. Dynamic SOQL enables you to create more flexible applications. For example, you can create a search based on input from an end user or update records with varying field names.

- [Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.md)

- [Dynamic DML](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-dml.md)
