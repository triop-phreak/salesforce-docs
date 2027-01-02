---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c042ccfee3122b3a9323736a6a31daa71a6b3cdee5162bdc41d2b07e582a349a
title: CustomMetadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-custommetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-custommetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7ec6f02c8b3a84a45514abf014df5d161cff5a16acdca22507f26fe1a889d9f
products:
  - Salesforce Platform
---

# CustomMetadata

Represents a record of a custom metadata type.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CustomMetadata components have the suffix `.md` and are stored in the `customMetadata` folder. Unlike custom metadata types, custom metadata records don’t have a double-underscore suffix. Custom metadata record names are prepended with their custom metadata type name, excluding the `__mdt` suffix but including the namespace of any types in an installed managed package.

## Version

Introduced in API version 31.0.

## Special Access Rules

To create custom metadata records, you must have the “Customize Application” permission.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the custom metadata record. This field can contain a maximum of 1,000 characters.

### label

- **Type:** string
- **Required:** No
- **Description:** A label that represents the object throughout the Salesforce Setup user interface. Custom metadata records are currently visible only through the packaging user interface.

### protected

- **Type:** boolean
- **Required:** No
- **Description:** Boolean. Indicates whether the record is protected (true) or not (false). When a custom metadata type is released in a managed package, access is limited in specific ways.

- Code that’s in the same managed package as custom metadata records can read the records.
- Code that’s in the same managed package as custom metadata types can read the records that belong to that type.
- Code that’s in a managed package that doesn’t contain either the type or the protected record can’t read the protected records.
- Code that the subscriber creates and code that’s in an unmanaged package can’t read the protected records.
- The developer can modify protected records with a package upgrade or by using the Metadata Apex classes (if the Apex code is in the same namespace as either the records or their type). The subscriber can’t read or modify protected records. The developer name of a protected record can’t be changed after release.
- The subscriber can’t create records of a protected type.

Records that are hidden by these access rules are also unavailable to REST, SOAP, SOQL, and Setup.

### values

- **Type:** [CustomMetadataValue[]](#custommetadatavalue-type)
- **Required:** No
- **Description:** Represents one or more values for custom fields on the custom metadata record.

## CustomMetadataValue Type

Represents a value for a custom field on the custom metadata record.

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The non-object-qualified name of a custom field in the custom metadata type. This value corresponds to the name of a field on the custom metadata record’s custom metadata type. Include the namespace (if the type is from a managed package) and the `__c` suffix. The name of the custom metadata type isn’t required. For example, `picklist1234__AlphaSort__c`.

#### value

- **Type:** anyType
- **Required:** Yes
- **Description:** The value on a custom metadata record. Where fields are EntityDefinition and FieldDefinition, the qualified API names of the entity and the field it points to. This value can be null.

## Declarative Metadata Sample Definitions

The following is an example of a CustomMetadata component. In this example, the sample app TravelApp deploys a Planets picklist, specifies its sort order, and adds picklist items to it.

Assuming Picklists R Us’s namespace is `picklist1234`, to define the `Planets` picklist, TravelApp deploys a file in the `customMetadata` folder, named `picklist1234__ReusablePicklist.Planets.md`, with these contents. The `xsi:type` attribute specifies the type for the value of the `AlphaSort__c` checkbox field.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" 
                   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
                   xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <description>All the planets in the solar system. Does not 
                 include asteroids.</description>
    <label>Planets</label>
    <values>
        <field>picklist1234__AlphaSort__c</field>
        <value xsi:type="xsd:boolean">false</value>
    </values>
</CustomMetadata>
```

Picklists R Us creates its Reusable Picklist Option custom metadata type by deploying a file in the objects folder, named `ReusablePicklist__mdt.object`, with these contents.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <fields>
        <fullName>Picklist__c</fullName>
        <externalId>false</externalId>
        <label>Picklist</label>
        <length>40</length>
        <required>true</required>
        <type>Text</type>
        <unique>false</unique>
    </fields>
    <fields>
        <fullName>SortOrder__c</fullName>
        <externalId>false</externalId>
        <label>Non-Alphabetical Sort Order</label>
        <precision>3</precision>
        <scale>0</scale>
        <required>false</required>
        <type>Number</type>
        <unique>false</unique>
    </fields>
    <label>Reusable Picklist Option</label>
    <pluralLabel>Reusable Picklist Options</pluralLabel>
</CustomObject>
```

To define the `Mars` picklist item, TravelApp deploys a file, named `picklist1234__ReusablePicklistOption.Mars.md`, with these contents. This component file specifies types that apply to the `ReusablePicklistOption__mdt` custom fields.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" 
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"  
  xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <label>Mars</label>
    <values>
        <field>picklist1234__Picklist__c</field>
        <value xsi:type="xsd:string">Planets</value>
    </values>
    <values>
        <field>picklist1234__SortOrder__c</field>
        <value xsi:type="xsd:int">4</value>
    </values>
</CustomMetadata>
```

To define the `Motel6` picklist item, TravelApp deploys a file, named `picklist1234__ReusablePicklistOption.Motel6.md`, with these contents.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" 
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
  xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <label>Motel 6</label>
    <values>
        <field>picklist1234__Picklist__c</field>
        <value xsi:type="xsd:string">Hotels</value>
    </values>
</CustomMetadata>
```

Because the `SortOrder__c` field isn’t required, this file doesn’t require a value for `SortOrder__c`. Alternatively, the file could have explicitly specified a value with `xsi:nil` to ensure that `SortOrder__c` was cleared of any previous value.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <label>Motel 6</label>
    <values>
        <field>picklist1234__Picklist__c</field>
        <value xsi:type="xsd:string">Hotels</value>
    </values>
    <values>
        <field>picklist1234__SortOrder__c</field>
        <value xsi:nil="true" />
    </values>
</CustomMetadata>
```

This excerpt from a `package.xml` file illustrates the inclusion of custom metadata types and their namespaces in custom metadata records’ names. Assume that Picklists R Us’s namespace is `picklist1234`.

```
<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://soap.sforce.com/2006/04/metadata">
…
   <types>
      <members>picklist1234__ReusablePicklist.Hotels</members>
      <members>picklist1234__ReusablePicklist.Planets</members>
      <members>picklist1234__ReusablePicklistOption.Bellagio</members>
      <members>picklist1234__ReusablePicklistOption.Motel6</members>
      <members>picklist1234__ReusablePicklistOption.Mercury</members>
      <members>picklist1234__ReusablePicklistOption.Venus</members>
      <members>picklist1234__ReusablePicklistOption.Earth</members>
      <members>picklist1234__PicklistUsage.BookedHotel</members>
      <members>
         picklist1234__PicklistUsage.DestinationPlanetPL
      </members>
      <members>picklist1234__PicklistUsage.PlanetVisitedPl</members>
      <name>CustomMetadata</name>
   </types>
… 
</package>
```

TravelApp, Inc.’s `package.xml` file uses a wildcard to install custom metadata, as is shown in this excerpt from their `package.xml` file. Unless you want to deploy or retrieve specific records, using a wildcard is easier than listing all of your custom metadata records in your `package.xml` file.

```
<types>
   <members>*</​members>
   <name>Custom​Metadata</name>
</types>
```

If the custom metadata is from a managed package, the name after the dot in the `package.xml` file—between the two dots in the file name—is qualified by the managed package’s namespace. For example, assuming TravelApp uses the namespace `travelApp1234`, the first member element in the TravelApp `package.xml` file appears to Galactic Tours as:

```
<members>picklist1234__ReusablePicklist.travelApp1234__Hotels</members>
```

Here’s another example. In this case, we have an instance of custom metadata record, whose EntityDefinition field points to a custom object named `SalesAgreement__c`. The FieldDefinition field points to the custom field `CustomerReference__c` on `SalesAgreement__c`. You can deploy new custom metadata records and retrieve existing ones with EntityDefinition and FieldDefinition fields using qualified API names of custom and standard entities and their fields.

```
<?xml version="1.0" encoding="UTF-8"?><values>
<field>EntityDefintionField__c</field>
<value xsi:type="xsd:string">v1__SalesAgreement__c</value>
</values>
<values>
<field>FieldDefinitionField__c</field>
<value xsi:type="xsd:string">v1__CustomerReference__c</value>
</values>
```

## Usage

When specifying the `value` field in the CustomMetadataValue subtype, specify an appropriately typed object that’s based on your field type definition. In declarative metadata definitions for CustomMetadataValue, use the `xsi:type` attribute of the value element. For example, to specify a boolean value: `<value xsi:type="xsd:boolean">true</value>`. Valid `xsi:type` attributes are:

| Custom metadata value | Custom field definition |
| --- | --- |
| `xsi:type="xsd:boolean"` | Checkbox |
| `xsi:type="xsd:date"` | Date |
| `xsi:type="xsd:dateTime"` | Date/Time |
| `xsi:type="xsd:picklist"` | Picklist |
| `xsi:type="xsd:string"` | Text |
| `xsi:type="xsd:string"` | Phone |
| `xsi:type="xsd:string"` | TextArea |
| `xsi:type="xsd:string"` | URL |
| `xsi:type="xsd:string"` | Email |
| `xsi:type="xsd:int"` | Number/Percent, with scale equal to 0 |
| `xsi:type="xsd:double"` | Number/Percent, with scale not equal to 0 |

You can also omit the `xsi:type` attribute. For example, `<value>true</value>`.

Although this attribute must be specified for any CustomMetadataValue, you can use an element with the `xsi:nil` attribute set to `true` to explicitly set the field’s value to `null`. For example, `<value xsi:nil="true"/>`.

Using `null` field values differs from leaving out the for a particular field entirely. If you leave out the , the value of the field doesn’t change. The field’s value is `null` for newly deployed custom metadata records and left at its previous value for updated custom metadata records.

When you retrieve CustomMetadataValue objects, the `value` field of the returned object holds a value of the correct type, specified by `xsi:type` in the case of declarative metadata definitions.

Custom number fields are stored as double values. When you retrieve a value from a Number type field with a scale 0, you will see a decimal number. For example, if the value in UI is 1234567, a query through the API returns 1234567.0.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

