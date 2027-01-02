---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 151643baf6a72b4fc93483296ad1907a35f8075e53e414d39dc19495c3476356
title: UIObjectRelationConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-uiobjectrelationconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-uiobjectrelationconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f3907252c4e249e0341a6d02f8b71d4c586a3dab69560659a6288b8ab45ea2
products:
  - Salesforce Platform
---
# UIObjectRelationConfig

Represents the admin-created configuration of the object relation UI component.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UIObjectRelationConfig components have the suffix `.uiObjectRelationConfig` and are stored in the `uiObjectRelationConfigs` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

You must be a Health Cloud or Life Sciences Cloud customer to use this metadata type

## Fields

### contextObject

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The object that provides the context for this object relation configuration.

### contextObjectRecordType

- **Type:** string
- **Required:** No
- **Description:** The record type of the context object for this configuration, if applicable.

### directRelationshipField

- **Type:** string
- **Required:** No
- **Description:** For direct relationships, the child relationship field on the related object that matches the context object.

### indirectObjectContextField

- **Type:** string
- **Required:** No
- **Description:** For indirect relationships, the field on the junction object that matches the context object.

### indirectObjectRelatedField

- **Type:** string
- **Required:** No
- **Description:** For indirect relationships, the field on the junction object that matches the related object.

### indirectRelationshipObject

- **Type:** string
- **Required:** No
- **Description:** For indirect relationships, the junction object representing the relationship between the related object and its context object.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the configuration is active (`true`) or not (`false`).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Label for the UIObjectRelationConfig. In the UI, this field is UI Object Relation Config.

### relatedObject

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The object containing the data that this object relation configuration displays.

### relatedObjectRecordType

- **Type:** string
- **Required:** No
- **Description:** The record type of the related object for this configuration.

### relationshipType

- **Type:** ObjectRelationshipType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

A string indicating the type of relationship between the related object and context object.
- **Possible values:**
  - **Direct**
  - **Indirect**
  - **InverseDirect**
  - **Self**

### UIObjectRelationFieldConfigs

- **Type:** [UIObjectRelationFieldConfig[]](#uiobjectrelationfieldconfig-type)
- **Required:** No
- **Description:** Provides a configuration for an object relation field on a specific row of content.

## UIObjectRelationFieldConfig Type

Represents a configuration for a single row of content on a specific object relation configuration.

### Fields

#### displayLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A string containing the user-defined label for this field, to be displayed on each object relation of this type.

#### queryText

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A case-insensitive template query for generating the content in this field.

#### rowOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required.

Determines the top-to-bottom display order of this field on the object relation UI.

## Declarative Metadata Sample Definition

This is an example of a UIObjectRelationConfig component.

```
 <?xml version="1.0" encoding="UTF-8"?>
 <UIObjectRelationConfig xmlns="http://soap.sforce.com/2006/04/metadata">
     <UIObjectRelationFieldConfigs>
         <displayLabel>Address:</displayLabel>
         <queryText>{
     "startNode": {
         "initialObject": "RelatedObject"
     },
     "traversalNodes": [],
     "fieldNode": {
         "fieldEnumOrId": "ShippingAddress"
     }
 }</queryText>
         <rowOrder>1</rowOrder>
     </UIObjectRelationFieldConfigs>
     <UIObjectRelationFieldConfigs>
         <displayLabel>Phone:</displayLabel>
         <queryText>{
     "startNode": {
         "initialObject": "RelatedObject"
     },
     "traversalNodes": [],
     "fieldNode": {
         "fieldEnumOrId": "Phone"
     }
 }</queryText>
         <rowOrder>2</rowOrder>
     </UIObjectRelationFieldConfigs>
     <UIObjectRelationFieldConfigs>
         <displayLabel>Fax:</displayLabel>
         <queryText>{
     "startNode": {
         "initialObject": "RelatedObject"
     },
     "traversalNodes": [],
     "fieldNode": {
         "fieldEnumOrId": "Fax"
     }
 }</queryText>
         <rowOrder>3</rowOrder>
     </UIObjectRelationFieldConfigs>
     <UIObjectRelationFieldConfigs>
         <displayLabel>Parent Organization:</displayLabel>
         <queryText>{
     "startNode": {
         "initialObject": "RelatedObject"
     },
     "traversalNodes": [
         {
             "destinationObjectEnumOrId": "Account",
             "fieldEnumOrId": "ParentId",
             "traversalDirection": "parent"
         }
     ],
     "fieldNode": {
         "fieldEnumOrId": "Name"
     }
 }</queryText>
         <rowOrder>4</rowOrder>
     </UIObjectRelationFieldConfigs>
     <contextObject>Contact</contextObject>
     <directRelationshipField>AccountId</directRelationshipField>
     <isActive>true</isActive>
     <masterLabel>Sample Primary Account Configuration</masterLabel>
     <relatedObject>Account</relatedObject>
     <relationshipType>Direct</relationshipType>
     <indirectObjectRelatedField></indirectObjectRelatedField>
     <indirectObjectContextField></indirectObjectContextField>
     <contextObjectRecordType></contextObjectRecordType>
     <indirectRelationshipObject></indirectRelationshipObject>
     <relatedObjectRecordType></relatedObjectRecordType>
 </UIObjectRelationConfig>
```

This is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
      <members>*</members>
      <name>UIObjectRelationConfig</name>
  </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

