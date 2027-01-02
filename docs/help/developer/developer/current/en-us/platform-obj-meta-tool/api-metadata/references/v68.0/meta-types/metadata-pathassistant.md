---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86107c8b7c69451b683b44eaafcac9b274015dbe4862348f6fe5ef61f95d72b3
title: PathAssistant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-pathassistant.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pathassistant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c25b1eebe556438411a3ca38d3d88cc8892c6aab4b7b9fa92defe2b09512c67
products:
  - Salesforce Platform
---
# PathAssistant

Represents Path records.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

Note the following when working with PathAssistant:

- Only one path can be created per record type for each object, including __Master__ record type.
- Rich text guidance information cannot be retrieved or deployed from or to translation workbench.
- The preference does not need to be on to retrieve or deploy PathAssistant.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PathAssistant components have the suffix `.pathAssistant` and are stored in the `pathAssistants` folder.

## Version

Introduced in API version 34.0.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the path is active (`true`) or not (`false`).

### entityName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The entity name. This is hard coded for Opportunity, Lead, and Quote. For a custom object, this field must be specified and should be the name of the custom object. This field is not updateable.

### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field name. This is hard coded for StageName and Status. For a custom object, this field must be specified and should be the name of the picklist field that determines the steps in the path. This field is not updateable.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the path.

### pathAssistantSteps

- **Type:** [PathAssistantStep[]](#pathassistantstep-type)
- **Required:** No
- **Description:** List of all the steps that have been configured with fields and guidance information. Note that a missing step in the .xml file means it has not been configured, not that it doesn’t exist.

### recordTypeName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the record type associated with the path. This field is not updateable.

## PathAssistantStep Type

Represents the steps or stages in a Path.

### Fields

#### fieldNames

- **Type:** string[]
- **Required:** No
- **Description:** All the fields in `entityName` that will display in this step.

#### info

- **Type:** string
- **Required:** No
- **Description:** The guidance information displayed in this step.

#### picklistValueName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The picklist value associated with the step.

## Declarative Metadata Sample Definition

The following is an example of a PathAssistant component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PathAssistant xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <entityName>Opportunity</entityName>
    <fieldName>StageName</fieldName>
    <masterLabel>Test Path</masterLabel>
    <pathAssistantSteps>
        <fieldNames>Amount</fieldNames>
        <fieldNames>CloseDate</fieldNames>
        <info>Some Text</info>
        <picklistValueName>Id. Decision Makers</picklistValueName>
    </pathAssistantSteps>
    <pathAssistantSteps>
        <fieldNames>Amount</fieldNames>
        <fieldNames>CloseDate</fieldNames>
        <info>Some Text</info>
        <picklistValueName>Proposal/Price Quote</picklistValueName>
    </pathAssistantSteps>
    <recordTypeName>Test_Record_Type</recordTypeName>
</PathAssistant>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
        <members>Opportunity.Test_Busines_Process</members>
        <name>BusinessProcess</name>
    </types>
    <types>
        <members>Opportunity.StageName</members>
        <members>Lead.LeadSource</members>
        <members>Opportunity.Type</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>Test_Path</members>
        <name>PathAssistant</name>
    </types>
    <types>
        <members>Opportunity.Test_Record_Type</members>
        <name>RecordType</name>
    </types>
    <types>
        <members>PathAssistant</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

