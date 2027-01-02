---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36e97b7be3d3519f02692edafbec55f74332ae5a28d97bc66d4570f313659c7f
title: Relationship Fields in Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-xml-rel-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-rel-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 093d147a6de1b8fc5d38950db496125d3e63338b5eff39cde009ffbf75ab31aa
products:
  - Salesforce Platform
---

# Relationship Fields in Records

Some objects also have relationships to themselves. For example, the `ReportsTo` field for a contact is a reference to another contact.

To add a reference to a related object for a field in a JSON or XML record, use the following syntax to represent the relationship. The RelationshipName is the relationship name of the field, and IndexedFieldName is the indexed field name that identifies the parent record.

JSON:

```nolang
"RelationshipName" : { "IndexedFieldName" : "rwilliams@salesforcesample.com" }
```

XML:

```xml
<RelationshipName>
    <sObject>
        <IndexedFieldName>rwilliams@salesforcesample.com</IndexedFieldName>
    </sObject>
</RelationshipName>
```

Use the `describeSObjects()` call in the API to get the `relationshipName` property value for a field. Use an indexed field to uniquely identify the parent record for the relationship. A standard field is indexed if its `idLookup` property is set to `true`.

These samples include a contact record that includes the `ReportsTo` field, which is a reference to another contact. `ReportsTo` is the `relationshipName` property value for the `ReportsTo` field. In this case, the parent object for the `ReportsTo` field is also a contact, so we use the `Email` field to identify the parent record. The `idLookup` property value for the `Email` field is `true`. To see if there is a `idLookup` property for a field, go to the Field Properties column in the field table for each [standard object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

JSON:

```nolang
[{
  "FirstName" : "Ray",
  "LastName" : "Riordan",
  "ReportsTo" : { "Email" : "rwilliams@salesforcesample.com" }
}]
```

XML:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects xmlns="http://www.force.com/2009/06/asyncapi/dataload">
   <sObject>
      <FirstName>Ray</FirstName>
      <LastName>Riordan</LastName>
      <ReportsTo>
        <sObject>
          <Email>rwilliams@salesforcesample.com</Email>
        </sObject>
      </ReportsTo>
   </sObject>
</sObjects>

```

When using relationships in JSON or XML records:

- You can use a child-to-parent relationship, but you can't use a parent-to-child relationship.
- You can use a child-to-parent relationship, but you can't extend it to use a child-to-parent-grandparent relationship.

## Relationship Fields for Custom Objects

Custom objects use custom fields to track relationships between objects. Use the relationship name, which ends in `__r` (underscore-underscore-r), to represent a relationship between two custom objects. You can add a reference to a related object by using an indexed field. A custom field is indexed if its `External ID` field is selected.

For example, let’s say a child object has a custom field with an `API Name` of `Mother_Of_Child__c` that points to a parent custom object. Let’s assume that the parent object has a field with an `API Name` of `External_ID__c`. You can use the `Mother_Of_Child__r` `relationshipName` property to indicate that you’re referencing a relationship to the parent object. Use the parent object’s `External ID` field as a unique identifier for the `Mother Of Child` field. To use a relationship name, replace the `__c` in the child object’s custom field with `__r`. For more information about relationships, see Understanding Relationship Names in the _Salesforce SOQL and SOSL Reference Guide_ at [www.salesforce.com/us/developer/docs/soql_sosl/index.htm](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/).

The following JSON and XML files show usage of the relationship.

JSON:

```nolang
[{
  "Name" : "CustomObject1",
  "Mother_Of_Child__r" : { "External_ID__c" : "123456" }
}]
```

XML:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects xmlns="http://www.force.com/2009/06/asyncapi/dataload">
   <sObject>
      <Name>CustomObject1</Name>
      <Mother_Of_Child__r>
        <sObject>
          <External_ID__c>123456</External_ID__c>
        </sObject>
        </Mother_Of_Child__r>
   </sObject>
</sObjects>

```

## Relationships for Polymorphic Fields

A polymorphic field can refer to more than one type of object as a parent. For example, either a contact or a lead can be the parent of a task. In other words, the `WhoId` field of a task can contain the ID of either a contact or a lead. Since a polymorphic field is more flexible, the syntax for the relationship field has an extra element to define the type of the parent object. The following JSON and XML samples show the syntax, where RelationshipName is the relationship name of the field, ObjectTypeName is the object type of the parent record, and IndexedFieldName is the indexed field name that uniquely identifies the parent record.

JSON:

```nolang
"RelationshipName" : {
  "attributes" : {
    "type" : "ObjectTypeName" },
  "IndexedFieldName" : "rwilliams@salesforcesample.com"
}
```

XML:

```xml
<RelationshipName>
    <sObject>
        <type>ObjectTypeName</type>
        <IndexedFieldName>rwilliams@salesforcesample.com</IndexedFieldName>
    </sObject>
</RelationshipName>
```

These samples include two reference fields.

1.  The `WhoId` field is polymorphic and has a `relationshipName` of `Who`. It refers to a lead and the indexed `Email` field uniquely identifies the parent record.
2.  The `OwnerId` field is not polymorphic and has a `relationshipName` of `Owner`. It refers to a user and the indexed `Id` field uniquely identifies the parent record.

JSON:

```nolang
[{
  "Subject" : "Test Bulk API polymorphic reference field",
  "Priority" : "Normal",
  "Status" : "Not Started",
  "Who" : {
    "attributes" : {
      "type" : "Lead" },
      "Email" : "lead@salesforcesample.com" },
  "Owner" : { "Id" : "005D0000001AXYz" }
}]
```

XML:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects xmlns="http://www.force.com/2009/06/asyncapi/dataload">
   <sObject>
      <Subject>Test Bulk API polymorphic reference field</Subject>
      <Priority>Normal</Priority>
      <Status>Not Started</Status>
      <Who>
        <sObject>
          <type>Lead</type>
          <Email>lead@salesforcesample.com</Email>
        </sObject>
      </Who>
      <Owner>
        <sObject>
          <Id>005D0000001AXYz</Id>
        </sObject>
      </Owner>
   </sObject>
</sObjects>
```

**warning:** The `type` element is required only for a polymorphic field. If you omit this element for a polymorphic field or include it for a non-polymorphic field, you get an error.
