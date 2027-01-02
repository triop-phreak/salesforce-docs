---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74989b8e1c17fc9d2bf21b4befd5aba053d90d24b59ada94101788380a672472
title: Valid XML and JSON Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-xml-valid-records.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-valid-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feed0fbaa33df74bb9062140d73c23df87865a85f3a4ca92a371492679102490
products:
  - Salesforce Platform
---

# Valid XML and JSON Records

A batch request in an XML or JSON file contains records for one object type. Each batch in an XML file uses this format, with each `sObject` tag representing a record.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects xmlns="http://www.force.com/2009/06/asyncapi/dataload">
   <sObject>
      <field_name>field_value</field_name>
      ...
   </sObject>
   <sObject>
      <field_name>field_value</field_name>
      ...
   </sObject>
</sObjects>
```

Each batch in a JSON file uses this format with each JSON object representing a record.

```nolang
[
   {
      "field_name" : "field_value"
      ...
   },
   {
      "field_name" : "field_value"
      ...
   }
]
```

You must include the `type` field for a polymorphic field and exclude it for non-polymorphic fields in any batch. If you don’t the batch fails. A polymorphic field can refer to more than one type of object as a parent. For example, either a contact or a lead can be the parent of a task. In other words, the `WhoId` field of a task can contain the ID of either a contact or a lead.

When generating records in XML or JSON files:

-   Fields that aren’t defined in the file for a record are ignored when you update records. To set a field value to `null` in XML, set the `xsi:nil` value for the field to `true`. For example, `<description xsi:nil="true"/>` sets the description field to `null`. Setting `xsi:nil` to `false` has no effect. If you define a field value and set `xsi:nil` to `false`, the value still gets assigned. To specify a null value in JSON, set the field value to `null`. For example, `"description" : null`.
-   Fields with a `double` data type can include fractional values. Values can be stored in scientific notation if the number is large enough (or, for negative numbers, small enough), as indicated by the[W3C XML Schema Part 2: Datatypes Second Edition specification](http://www.w3.org/TR/xmlschema-2/#double)

**See Also**  


-   [Sample XML File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-sample-file.md)
-   [Sample JSON File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-json-sample-file.md)

