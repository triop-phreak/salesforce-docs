---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9edd9d4805af2571281222b82e9bf250e0ed1058181a126945631401aa02975c
title: Index
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-index.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-index.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9ee3a851198e3fa9d1954545905fcdfaa3c3a72ea27e321ed6dddc6712c52a6
products:
  - Salesforce Platform
---

# Index

Represents an index defined within a custom [big object](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/big_object.htm). Use this metadata type to define the composite primary key (index) for a custom big object.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Indexes are user-defined and are part of the custom object definition for big objects. See [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md) for more information.

## Version

The Index type is available in API version 41.0 and later.

## Fields

### fields

- **Type:** [IndexField[]](#indexfield-type)
- **Required:** No
- **Description:** The definition of the fields in the index.

### label

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 41.0
- **Description:** Required. This name is used to refer to the big object in the user interface.

## IndexField Type

Defines which fields make up the index, their order, and sort direction. The order in which the fields are defined determines the order fields are listed in the index.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name for the field that’s part of the index. This value must match the `fullName` value for the corresponding field in the fields section and be marked as required.

It's important to note that when querying a big object record via SOQL and passing the results as arguments to the delete API, if any index field name has a leading or trailing white space, you can't delete the big object record.

#### sortDirection

- **Type:** string
- **Required:** Yes
- **Description:** Required. The sort direction of the field in the index. Valid values are `ASC` for ascending order and `DESC` for descending order.

## Declarative Metadata Sample Definition

The following is an example of an index contained within the definition of a custom big object, `Customer_Interactions__b.object`.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">

    <deploymentStatus>Deployed</deploymentStatus>

// Define the fields within the big object
    <fields>
        <fullName>Purchase__c</fullName>
        <label>Purchase</label>
        <length>16</length>
        <required>false</required>
        <type>Text</type>
        <unique>false</unique>
    </fields>
    
    <fields>
        <fullName>Order_Number__c</fullName>
        <label>Order Number</label>
        <length>16</length>
        <required>false</required>
        <type>Text</type>
        <unique>true</unique>
    </fields>
    
    <fields>
        <fullName>Platform__c</fullName>
        <label>Platform</label>
        <length>16</length>
        <required>true</required>
        <type>Text</type>
        <unique>false</unique>
    </fields>

    <fields>
        <fullName>Account__c</fullName>
        <label>User Account</label>
        <referenceTo>Account</referenceTo>
        <relationshipName>User_Account</relationshipName>
        <required>true</required>
        <type>Lookup</type>
    </fields>

    <fields>
        <fullName>Order_Date__c</fullName>
        <label>Order Date</label>
        <required>true</required>
        <type>DateTime</type>
    </fields>

// Define the index
    <indexes>
        <fullName>CustomerInteractionsIndex</fullName>
        <label>Customer Interactions Index</label>
        <fields>
            <name>Account__c</name>
            <sortDirection>DESC</sortDirection>
        </fields>
        <fields>
            <name>Platform__c</name>
            <sortDirection>ASC</sortDirection>
        </fields>
        <fields>
            <name>Order_Date__c</name>
            <sortDirection>DESC</sortDirection>
        </fields>
    </indexes>
    
    <label>Customer Interaction</label>
    <pluralLabel>Customer Interactions</pluralLabel>
</CustomObject>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

