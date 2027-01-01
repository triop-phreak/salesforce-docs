---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1183256c8d335a70a0c2293bb544fb73a0fe903137fee1d07c92ca8f1a88d6a8
title: ObjectHierarchyRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/rebate-objecthierarchyrelationshipsettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/rebate-objecthierarchyrelationshipsettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d30bc4408400591209001d1633c07073f6466d94d389c338114a38ae62da321
products:
  - Sales Cloud
---



# ObjectHierarchyRelationship

Represents an organization’s custom field mappings between a reference object and eligible rebate types. Fields can be mapped from Opportunity, OpportunityLineItem, Quote, QuoteLineItem, and Contract to TransactionJournal.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ObjectHierarchyRelationship components have the suffix `ObjectHierarchyRelationship.settings` and are stored in the `ObjectHierarchyRelationship` folder.

## Version

ObjectHierarchyRelationship components are available in API version 51.0 and later.

## Fields

### childObjectMapping

-   **Field Type**: [ObjectMapping](#objectmapping)
-   **Description**: Set of `inputObject`, `mappingFields`, and `outputObject` entries.

### inputObjRecordsGrpFieldName

-   **Field Type**: string
-   **Description**: The field name in the input object used to group the records. This field is available in API version 55.0 and later.

### mappingType

-   **Field Type**: ObjHierarchyMappingType (enumeration of type string)
-   **Description**: Specifies the type of relationship between two objects.

    This field is available in API version 55.0 and later.

-   **Possible values**:

    -   `ChildToChild`
    -   `ParentToChild`
    -   `ParentToParent`
    -   `Support`

### masterLabel

-   **Field Type**: string
-   **Description**: Master label name of the mapping definition.

### outputPntRelationshipFieldName

-   **Field Type**: string
-   **Description**: The field name that defines the relationship between a parent and child for the output object. This field is available in API version 55.0 and later.

### parentObjectMapping

-   **Field Type**: [ObjectMapping](#objectmapping)
-   **Description**: Required.

    Set of `inputObject`, `mappingFields`, and `outputObject` entries.


### parentRecord

-   **Field Type**: string
-   **Description**: The parent record for this object hierarchy relationship. This field is available in API version 55.0 and later.

### parentRelationshipFieldName

-   **Field Type**: string
-   **Description**: Name of the field that defines the relationship between the parent and child.

### usageType

-   **Field Type**: MappingUsageType (enumeration of type string)
-   **Description**: Required.

    Name of the usage type of an object hierarchy relationship.

-   **Possible values**:

    -   `ConvertToSalesAgreement`
    -   `CLMFieldMapping`
    -   `EligibleProgramRebateType`
    -   `MapJournalToMemberAggregate`
    -   `TransformationMapping`

## ObjectMapping

Represents a set of `inputObject`, `mappingFields`, and `outputObject` entries.

### Fields

#### inputObject

-   **Field Type**: string
-   **Description**: Required.

    Name of the input object type containing the source fields for mapping. For example, Opportunity or OpportunityLineItem.


**note:** You can also use a custom object as the input object type.

#### mappingFields

-   **Field Type**: [ObjectMappingField](#objectmappingfield)
-   **Description**: Mapping of source object input fields to target object.

#### outputObject

-   **Field Type**: string
-   **Description**: Required.

    Name of the output object type receiving data conversion. For example, TransactionJournal.


## ObjectMappingField

Represents a set of `inputField` and `outputField` entries.

### Fields

#### inputField

-   **Field Type**: string
-   **Description**: Required.

    Field in the object specified by the `inputObject` field in [ObjectMapping](#objectmapping). This field is mapped to the field in `outputField`, which is a field in the object specified by the `outputObject` field in [ObjectMapping](#objectmapping).


**note:** You can also use custom fields as the input field type.

#### outputField

-   **Field Type**: string
-   **Description**: Required.

    Field in the object specified by the `outputObject` field in [ObjectMapping](#objectmapping). This field is mapped to the field name in `inputField`, which is a field in the object specified by the `inputObject` field in [ObjectMapping](#objectmapping).


**note:** You can also use custom fields as the output field type.

## Declarative Metadata Sample Definition

The following are examples of a ObjectHierarchyRelationship component.

Example of mapping between Opportunity and Transaction Journal.

```xml

<?xml version="1.0" encoding="UTF-8"?>
<ObjectHierarchyRelationship xmlns="http://soap.sforce.com/2006/04/metadata">
   <parentObjectMapping>
      <inputObject>Opportunity</inputObject>
      <outputObject>TransactionJournal</outputObject>
      <mappingFields>
        <inputField>AccountId</inputField>
        <outputField>MemberId</outputField>
      </mappingFields>
      </mappingFields>  
   </parentObjectMapping>
   <childObjectMapping>
   <inputObject>OpportunityLineItem</inputObject>
      <outputObject>TransactionJournal</outputObject> 
      <mappingFields>
        <inputField>Product2Id</inputField>
        <outputField>ProductId</outputField>
      </mappingFields>
      <mappingFields>
        <inputField>Quantity</inputField>
        <outputField>Quantity</outputField>
      </mappingFields>
   </childObjectMapping>
   <usageType>EligibleProgramRebateType</usageType>
</ObjectHierarchyRelationship>

```

Example of mapping between Quote and Transaction Journal.

```xml

<?xml version="1.0" encoding="UTF-8"?>
<ObjectHierarchyRelationship xmlns="http://soap.sforce.com/2006/04/metadata">
   <parentObjectMapping>
      <inputObject>Quote</inputObject>
      <outputObject>TransactionJournal</outputObject>
      <mappingFields> 
        <inputField>AccountId</inputField>
        <outputField>MemberId</outputField>
      </mappingFields> 
   </parentObjectMapping>
   <childObjectMapping>
      <inputObject>QuoteLineItem</inputObject>
      <outputObject>TransactionJournal</outputObject> 
     <mappingFields>
        <inputField>Product2Id</inputField>
        <outputField>ProductId</outputField>
      </mappingFields>
      <mappingFields>
        <inputField>Quantity</inputField>
        <outputField>Quantity</outputField>
      </mappingFields>
   </childObjectMapping>
   <usageType>EligibleProgramRebateType</usageType>
</ObjectHierarchyRelationship>

```

Example of mapping between Contract and Transaction Journal.

```xml

<?xml version="1.0" encoding="UTF-8"?>
<ObjectHierarchyRelationship xmlns="http://soap.sforce.com/2006/04/metadata">
   <parentObjectMapping>
      <inputObject>Contract</inputObject>
      <outputObject>TransactionJournal</outputObject>
      <mappingFields>
        <inputField>AccountId</inputField>
        <outputField>MemberId</outputField>
      </mappingFields>
    </parentObjectMapping>
    <usageType>EligibleProgramRebateType</usageType>
</ObjectHierarchyRelationship>

```

The following is an example `package.xml` that references the previous definition.

```xml

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
      <members>*</members>
      <name>ObjectHierarchyRelationship</name>
    </types>
    <version>51.0</version>
</Package>
```

## Usage

Use the `deploy()` call to deploy metadata with a .zip file. Every .zip file contains a project manifest, a file that’s named package.xml, and a set of directories that contain the components. The manifest file defines the components that you’re trying to retrieve or deploy in the .zip file. The manifest also defines the API version that’s used for the deployment or retrieval. For more information on the .zip file, deploying, and retrieving the metadata, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm). You can also deploy and retrieve the metadata API using Postman.

## Wildcard Support in the Manifest File


### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).


