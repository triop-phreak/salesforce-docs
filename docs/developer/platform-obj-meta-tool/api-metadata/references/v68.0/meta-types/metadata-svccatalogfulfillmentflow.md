---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2990f1533ccf09396b3ddcec53e8f968625e0de573d5a5380deb0c69fdc1bb2d
title: SvcCatalogFulfillmentFlow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-svccatalogfulfillmentflow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-svccatalogfulfillmentflow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0346b1c072c53de3498fc8fac683a3ff9a2bf03a9ae245cf45729b0781ac77f3
products:
  - Salesforce Platform
---
# SvcCatalogFulfillmentFlow

Represents the flow associated with a specific catalog item in the Service Catalog.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`SvcCatalogFulfillmentFlow` components have the suffix `fulfillmentFlow` and are stored in the `svcCatalogFulfillmentFlows` folder.

## Version

SvcCatalogFulfillmentFlows components are available in API version 53.0 and later.

## Fields

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. Free-text description of the fulfillment flow.

### flow

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the flow represented by this SvcCatalogFulfillmentFlow.

### icon

- **Type:** string
- **Required:** No
- **Description:** Represents the details of an icon.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value. This value currently has no impact.

### items

- **Type:** [SvcCatalogFulfillFlowItem[]](#svccatalogfulfillflowitem-type)
- **Required:** No
- **Description:** The list of variables in the flow that can accept a value as input.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for the fulfillment flow record.

## SvcCatalogFulfillFlowItem Type

Represents a variable in a fulfillment flow that can accept input. Describes what type of value it accepts.

### Fields

#### catalogInputVariable

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The FlowVariable the fulfillment flow property represents.

#### displayType

- **Type:** PropertyDisplayType (enumeration of type string)
- **Required:** No
- **Description:** The display options available.

Values are:
- **Possible values:**
  - **Checkbox**
  - **Date** — (available in API version 59.0 and later)
  - **DateTime** — (available in API version 59.0 and later)
  - **Lookup**
  - **Number**
  - **Picklist**
  - **Queue** — (available in API version 57.0 and later)
  - **Text**

#### fieldDefinition

- **Type:** string
- **Required:** No
- **Description:** The name of a field in the object provided in `objectLookupDomain` that specifies the value for this variable. If `displayType` is `Picklist`, this value must be the name of a picklist field. If `displayType` is `Lookup` and `fieldLookupDomain` is `FieldDefinition`, this value must be the name of a relationship field.

#### fieldLookupDomain

- **Type:** string
- **Required:** No
- **Description:** The name of a standard or custom object that specifies the domain of that lookup or picklist. This value is relevant only if `displayType` is `Lookup` or `Picklist`.

#### isAdditionalQuestionsInputVariable

- **Type:** boolean
- **Required:** No
- **Description:** Determines if this variable accepts input for all additional questions that were asked to a user. This value can only be `true` if the `displayType` for this item is `Text`. Only one item per SvcCatalogFulfillmentFlow component can set this attribute to `true`.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Determines if the field is required for the related fulfillment flow to be executed.

#### lookupDomainFieldType

- **Type:** string
- **Required:** No
- **Description:** This value specifies the fields for the object specified by `objectLookupDomain` that are displayed in the Catalog Builder by type. This value is only relevant if `displayType` is `Lookup` and `fieldLookupDomain` is `FieldDefinition`.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The primary label for the fulfillment flow record.

#### objectLookupDomain

- **Type:** string
- **Required:** No
- **Description:** The name of a custom or standard object. If `displayType` is `Lookup` or `Picklist`, this value filters the available options to a specific object.

## Declarative Metadata Sample Definition

The following is an example of a SvcCatalogFulfillmentFlow component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SvcCatalogFulfillmentFlow xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Creates a Case record related to the Contact belonging to the current User. If this will be used by Users without related Contacts, provide an Account Id below. This Account Id will be used instead of a Contact.</description>
    <flow>Create_Case_by_Record_Type</flow>
    <isProtected>false</isProtected>
    <items>
        <catalogInputVariable>Input_RecordTypeApiName</catalogInputVariable>
        <displayType>Text</displayType>
        <isAdditionalQuestionsInputVariable>false</isAdditionalQuestionsInputVariable>
        <isRequired>true</isRequired>
        <masterLabel>Record Type Developer Name</masterLabel>
    </items>
    <items>
        <catalogInputVariable>Input_AccountId</catalogInputVariable>
        <displayType>Lookup</displayType>
        <fieldDefinition>AccountId</fieldDefinition>
        <fieldLookupDomain>Account</fieldLookupDomain>
        <isAdditionalQuestionsInputVariable>false</isAdditionalQuestionsInputVariable>
        <isRequired>false</isRequired>
        <masterLabel>(Optional) Related Account</masterLabel>
        <objectLookupDomain>Contact</objectLookupDomain>
    </items>
    <items>
        <catalogInputVariable>Input_Origin</catalogInputVariable>
        <displayType>Picklist</displayType>
        <fieldDefinition>Origin</fieldDefinition>
        <isAdditionalQuestionsInputVariable>false</isAdditionalQuestionsInputVariable>
        <isRequired>true</isRequired>
        <masterLabel>Case Origin</masterLabel>
        <objectLookupDomain>Case</objectLookupDomain>
    </items>
    <items>
        <catalogInputVariable>Input_Priority</catalogInputVariable>
        <displayType>Picklist</displayType>
        <fieldDefinition>Priority</fieldDefinition>
        <isAdditionalQuestionsInputVariable>false</isAdditionalQuestionsInputVariable>
        <isRequired>false</isRequired>
        <masterLabel>Case Priority</masterLabel>
        <objectLookupDomain>Case</objectLookupDomain>
    </items>
    <items>
        <catalogInputVariable>Input_Status</catalogInputVariable>
        <displayType>Picklist</displayType>
        <fieldDefinition>Status</fieldDefinition>
        <isAdditionalQuestionsInputVariable>false</isAdditionalQuestionsInputVariable>
        <isRequired>true</isRequired>
        <masterLabel>Case Status</masterLabel>
        <objectLookupDomain>Case</objectLookupDomain>
    </items>
    <items>
        <catalogInputVariable>Input_Subject</catalogInputVariable>
        <displayType>Text</displayType>
        <isAdditionalQuestionsInputVariable>false</isAdditionalQuestionsInputVariable>
        <isRequired>true</isRequired>
        <masterLabel>Case Subject</masterLabel>
    </items>
    <items>
        <catalogInputVariable>Input_Description</catalogInputVariable>
        <displayType>Text</displayType>
        <isAdditionalQuestionsInputVariable>true</isAdditionalQuestionsInputVariable>
        <isRequired>false</isRequired>
        <masterLabel>Case Description</masterLabel>
    </items>
    <masterLabel>Create Case by Record Type</masterLabel>
</SvcCatalogFulfillmentFlow>   
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

