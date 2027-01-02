---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 609914a2385c37ae1716659097e80b5a6712214cce8af41772b1aea92f63ddd7
title: SearchableObjDataSyncInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/metadata-types/meta-searchableobjdatasyncinfo.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-searchableobjdatasyncinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50f46f45d301851766aae9c7ce1e265acabb82e26d4a8b0c105ef823203e013c
products:
  - Industry Solutions
---

# SearchableObjDataSyncInfo

Retrieve, deploy, update , create, and view searchable object data sync information for criteria-based search and filter.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

SearchableObjDataSyncInfo components have the suffix `SearchableObjDataSyncInfo.settings` and are stored in the `SearchableObjDataSyncInfo` folder.

## Version

SearchableObjDataSyncInfo components are available in API version 58.0 and later.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### dataSyncActive

- **Field Type**: boolean
- **Description**: Indicates whether the data synchronization operation for the search object is active (`true`) or not (`false`). This value does not indicate the status of a Data Processing Engine (DPE) definition, but instead indicates the system job that executes that DPE definition.

### dataSyncJob

- **Field Type**: string
- **Description**: The data synchronization job that updates data in the searchable object at regular intervals.

### description

- **Field Type**: string
- **Description**: The description of a searchable object data sync information record.

  **note:** Description length should not exceed 255 characters.

### displayFieldSet

- **Field Type**: [FieldSet](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_fieldset.htm?q=FieldSet)
- **Description**: The fieldset that determines how fields are displayed in the filter panel.

### lastDataSyncRunDate

- **Field Type**: string
- **Description**: The last date and time at which the data synchronization job ran. This field does not indicate the date and time when the Data Processing Engine (DPE) last ran, but rather it indicates when the system job that executes the DPE definition last ran.

### lookupMappings

- **Field Type**: [Object Mapping](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/auto_metadata_api_objecthierarchyrelationship.htm?q=object%20mapping#objectmappingID)
- **Description**: The mappings for `inputObject` to` outputObject` for lookup type fields.

### masterLabel

- **Field Type**: string
- **Description**: Required. A user-friendly name for the use case definition, which is defined when the use case definition is created.

### parsingFieldSet

- **Field Type**: [FieldSet](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_fieldset.htm?q=FieldSet)
- **Description**: The fieldset that determines how fields are parsed for criteria-based search and filter.

### picklistMappings

- **Field Type**: [Object Mapping](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/auto_metadata_api_objecthierarchyrelationship.htm?q=object+mapping#objectmappingID)
- **Description**: The mappings for `inputObject` to `outputObject` for picklist type fields.

### scheduleFrequencyInHours

- **Field Type**: string
- **Description**: The frequency at which the data synchronization job is run to refresh data in the searchable object.

### searchableObject

- **Field Type**: string
- **Description**: Required. The object that's used for criteria-based search and filter.

### typeAheadMappings

- **Field Type**: [Object Mapping](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/auto_metadata_api_objecthierarchyrelationship.htm?q=object+mapping#objectmappingID)
- **Description**: The mappings for `inputObject` to `outputObject` for type-ahead fields. Available in API version 63.0 and later.

## Declarative Metadata Sample Definition

The following is an example of a SearchableObjDataSyncInfo component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<SearchableObjDataSyncInfo xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataSyncActive>false</dataSyncActive>
    <displayFieldSet>
        <fullName>DisplayAssetSearch</fullName>
        <availableFields>
            <alternativeDisplayFormat>Picklist</alternativeDisplayFormat>
            <field>Country</field>
            <isRequired>false</isRequired>
        </availableFields>
        <availableFields>
            <alternativeDisplayFormat>Picklist</alternativeDisplayFormat>
            <field>City</field>
            <isRequired>false</isRequired>
        </availableFields>
        <description>DisplayTypes</description>
        <displayedFields>
            <alternativeDisplayFormat>Picklist</alternativeDisplayFormat>
            <field>Country</field>
            <isRequired>false</isRequired>
        </displayedFields>
        <displayedFields>
            <alternativeDisplayFormat>Picklist</alternativeDisplayFormat>
            <field>City</field>
            <isRequired>false</isRequired>
        </displayedFields>
        <label>DisplayTypes</label>
    </displayFieldSet>
    <parsingFieldSet>
        <fullName>ParsingAssetSearch</fullName>
        <availableFields>
            <field>SerialNumber</field>
            <isRequired>false</isRequired>
        </availableFields>
        <description>ParsingTypes</description>
        <displayedFields>
            <field>SerialNumber</field>
            <isRequired>false</isRequired>
        </displayedFields>
        <label>ParsingTypes</label>
    </parsingFieldSet>
    <lookupMappings>
        <inputObject>Asset</inputObject>
        <mappingFields>
            <inputField>RootAssetId</inputField>
            <outputField>SerialNumber</outputField>
        </mappingFields>
        <outputObject>Asset</outputObject>
    </lookupMappings>
    <masterLabel>AssetSearch</masterLabel>
    <picklistMappings>
        <inputObject>Account</inputObject>
        <mappingFields>
            <inputField>AccountSource</inputField>
            <outputField>Name</outputField>
        </mappingFields>
        <outputObject>Asset</outputObject>
    </picklistMappings>
    <searchableObject>Asset</searchableObject>
    <typeAheadMappings>
        <inputObject>Product2</inputObject>
        <mappingFields>
            <inputField>ProductCode</inputField>
            <outputField>ProductCode</outputField>
        </mappingFields>
        <outputObject>Asset</outputObject>
    </typeAheadMappings>
</SearchableObjDataSyncInfo>
```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>SearchableObjDataSyncInfo</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based.htm).
