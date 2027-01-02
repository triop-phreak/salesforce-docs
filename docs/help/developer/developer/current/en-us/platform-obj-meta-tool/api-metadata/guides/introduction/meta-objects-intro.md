---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21715af87b187cafe56e11d225d66ec24833d4ddd4c2e9c7162ef009ccc83360
title: Metadata Components and Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-objects-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-objects-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3293afdde6c44b50ac48451db644dd421ab5c41c9ce51b2404934457a9472005
products:
  - Salesforce Platform
---

# Metadata Components and Types

Metadata components are not based on sObjects, like objects in the API. Instead, they are based on metadata types, such as ApexClass and CustomObject, which extend Metadata, the base class for all metadata types. A component is an instance of a metadata type.

For example, `CustomObject` is a metadata type for custom objects, and the `MyCustomObject__c` component is an instance of a custom object.

A metadata type can be identified in the metadata WSDL as any complexType that extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) complexType. A complexType that is a metadata type includes the following element in its WSDL definition:



```xml
<xsd:extension base="tns:Metadata">
```

CustomObject and BusinessProcess extend Metadata so they are metadata types; ActionOverride doesn't extend Metadata so it's not a metadata type.

You can individually deploy or retrieve a component for a metadata type. For example, you can retrieve an individual BusinessProcess component, but you can't retrieve an individual ActionOverride component. You can only retrieve an ActionOverride component by retrieving its encompassing CustomObject component.

Metadata components can be manipulated by [asynchronous Metadata API calls](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-calls-intro.html) or [declarative (or file-based) Metadata API calls](https://developer.salesforce.com/docs/platform/api-metadata/guide/file-based.html).

Most of the components can be accessed using Salesforce Extensions for Visual Studio Code. Exceptions are noted in the description of the object.

## Field Data Types

Each component field has a specific field type. These field types can correspond to other components defined in the WSDL, or primitive data types, like `string`, that are commonly used in strongly typed programming languages.

These field data types are used in the messages that are exchanged between your client application and the API. When writing your client application, follow the data typing rules defined for your programming language and development environment. Your development tool handles the mapping of typed data in your programming language with these data types.

For more information, see [Primitive Data Types in the Salesforce Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/primitive_data_types.htm).

## Enumeration Fields

Some component fields have a data type that is an enumeration. An enumeration is the API equivalent of a picklist. The valid values of the field are restricted to a strict set of possible values, all having the same data type. These values are listed in the field description column for each enumeration field. See [Dashboard: sortBy](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_dashboard.htm) for an example of an enumeration field of type string. The XML below shows a sample definition of an enumeration of type string in the WSDL.



```xml
<xsd:simpleType name="DashboardComponentFilter">
    <xsd:restriction base="xsd:string">
        <xsd:enumeration value="RowLabelAscending"/>
        <xsd:enumeration value="RowLabelDescending"/>
        <xsd:enumeration value="RowValueAscending"/>
        <xsd:enumeration value="RowValueDescending"/>
    </xsd:restriction>
</xsd:simpleType>

```

## Supported Calls

All of the metadata types are supported by the main calls, unless it is stated otherwise in the individual component sections. The main Metadata API calls are:

- [CRUD calls](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-crud-based-calls-intro.html), such as [createMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-createmetadata.html) and [deleteMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-deletemetadata.html)
- [File-based calls](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-file-based-calls-intro.html), such as [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html) and [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html)
- [Utility calls](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-utility-calls-intro.html), such as [listMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-listmetadata.html) and [describeMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-describe.html)
