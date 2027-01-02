---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aeb866c70b92a3e56717b7a1c43047b59f73464a63d5027ef65b3895ff90e3a
title: CleanDataService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-cleandataservice.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-cleandataservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 839d3b93115b158846e0ba6f30a9bbd958a7fe8a7014d1aead068a2c7fb07f5a
products:
  - Salesforce Platform
---

# CleanDataService

Represents a data service that adds and updates data in standard objects.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CleanDataService components have the `.cleanDataService` suffix and are stored in the `cleanDataServices` directory. The name of the component file is based on the name of the object associated with the data service. For example, the component file name `cleanDataServices/DataCloudCompanyMatch.cleanDataService` describes a data service component called DataCloudCompanyMatch that's associated with the company name in account objects.

## Version

CleanDataService components are available in API version 68.0 and later.

## Fields

### cleanRules

- **Type:** [CleanRule[]](#cleanrule-type)
- **Required:** No
- **Description:** Required. A list of data integration rules

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. A description of the data service

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for this data service. Although this value is displayed, it’s an internal label for the data service and isn’t translated.

### matchEngine

- **Type:** string
- **Required:** Yes
- **Description:** Required. A key that maps to the internal data service identifier.

## CleanRule Type

Represents information that controls how the data service adds and updates data in an org.

### Fields

#### bulkEnabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If this field is set to `true`, Salesforce applies the data integration rule to existing records whenever the rule is updated or saved.

#### bypassTriggers

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If this field is set to `true`, Salesforce bypasses triggers when it applies the rule; otherwise, it applies triggers after it applies the rule.

#### bypassWorkflow

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. If this field is set to `true`, Salesforce bypasses workflow rules when it applies the data integration rule; otherwise, it applies workflow rules after it applies the rule.

#### description

- **Type:** string
- **Required:** Yes
- **Description:** Required. User-friendly text that describes the data integration rule.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This unique name prevents conflicts with rules from other packages that have the same `masterLabel`.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### fieldMappings

- **Type:** [FieldMapping[]](#fieldmapping-type)
- **Required:** No
- **Description:** Required. A list of FieldMapping entries for the rule.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for this object. This display value is the internal label that is not translated.

#### matchRule

- **Type:** string
- **Required:** Yes
- **Description:** Required. An internal label for a matching rule in the data service that’s associated with the CleanRule.

#### sourceSobjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. A virtual object in the data service that is associated with the CleanRule. Specifying a non-existent object causes an error.

#### status

- **Type:** CleanRuleStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Status of the data integration rule. Valid values are `Active` and `Inactive`.

#### targetSobjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. A standard object that’s the target of additions and updates specified by this CleanRule. Specifying an object that the data service does not support causes an error.

## FieldMapping Type

Represents a mapping between fields in the data service and fields in an object in the org.

### Fields

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. This unique name prevents conflicts with field mappings from other packages that have the same `masterLabel`.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### fieldMappingRows

- **Type:** [FieldMappingRow[]](#fieldmappingrow-type)
- **Required:** No
- **Description:** Required. A list of FieldMappingRow entries. Each entry represents a field in a standard object that maps to a field in the data service.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for this object. This display value is the internal label that is not translated.

#### SObjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The standard object associated with this FieldMapping. Specifying an object that the data service does not support causes an error.

## FieldMappingField Type

Represents a field in a standard object. A FieldMappingField maps to a FieldMappingRow entry in a data service.

### Fields

#### dataServiceField

- **Type:** string
- **Required:** Yes
- **Description:** Required. A field in the data service that is mapped to this field.

#### dataServiceObjectName

- **Type:** string
- **Required:** Yes
- **Description:** Required. An object in the data service that contains the FieldMappingRow associated with this FieldMappingField. Specifying a non-existent object causes an error.

#### priority

- **Type:** int
- **Required:** Yes
- **Description:** Required. Represents the priority that the data service uses when it updates the field, relative to other update rules for the same field. Valid values are 1-100.

## FieldMappingRow Type

Represents the status of a CleanRule.

### Fields

#### fieldMappingFields

- **Type:** [FieldMappingField[]](#fieldmappingfield-type)
- **Required:** No
- **Description:** Required. A list of FieldMappingField entries. Each entry is a field in a standard object that maps to a field in the data service.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** The display name for the field represented by the FieldMappingRow.

#### mappingOperation

- **Type:** MappingOperation (enumeration of type string)
- **Required:** Yes
- **Description:** The comparison operation the data service applies when it compares the value of this FieldMappingRow to the mapped field in the object specified in SObjectType. The value of this field is `AutoFill`, which indicates that the data service only adds data if the object field is blank.

#### SObjectType

- **Type:** string
- **Required:** Yes
- **Description:** The standard object for the field mapped to the FieldMappingRow. Specifying an object that the data service does not support causes an error.

## Declarative Metadata Sample Definition

The following is an example of a CleanDataService component for the lead standard object.

```
<?xml version="1.0" encoding="UTF-8"?>
<CleanDataService xmlns="http://soap.sforce.com/2006/04/metadata">
    <cleanRules>
        <bulkEnabled>false</bulkEnabled>
        <bypassTriggers>false</bypassTriggers>
        <bypassWorkflow>false</bypassWorkflow>
        <description>Adds data info to leads</description>
        <developerName>DataService_Leads_Enrichment</developerName>
        <fieldMappings>
            <SObjectType>DataServiceCompanyObject</SObjectType>
            <developerName>DataService_Leads_Enrichment_InputMapping</developerName>
            <fieldMappingRows>
                <SObjectType>DataServiceCompanyObject</SObjectType>
                <fieldMappingFields>
                    <dataServiceField>Email</dataServiceField>
                    <dataServiceObjectName>Lead</dataServiceObjectName>
                    <priority>1</priority>
                </fieldMappingFields>
                <fieldName>Email</fieldName>
                <mappingOperation>Autofill</mappingOperation>
            </fieldMappingRows>
            <fieldMappingRows>
                <SObjectType>DataServiceCompanyObject</SObjectType>
                <fieldMappingFields>
                    <dataServiceField>Company</dataServiceField>
                    <dataServiceObjectName>Lead</dataServiceObjectName>
                    <priority>1</priority>
                </fieldMappingFields>
                <fieldName>Name</fieldName>
                <mappingOperation>Autofill</mappingOperation>
            </fieldMappingRows>
            <masterLabel>DataServiceInputMapping</masterLabel>
        </fieldMappings>
        <fieldMappings>
            <SObjectType>Lead</SObjectType>
            <developerName>DataService_Leads_Enrichment_OutputMapping</developerName>
            <fieldMappingRows>
                <SObjectType>Lead</SObjectType>
                <fieldMappingFields>
                    <dataServiceField>EmployeesTotal</dataServiceField>
                    <dataServiceObjectName>DataServiceCompanyObject</dataServiceObjectName>
                    <priority>1</priority>
                </fieldMappingFields>
                <fieldName>NumberOfEmployees</fieldName>
                <mappingOperation>Autofill</mappingOperation>
            </fieldMappingRows>
            <fieldMappingRows>
                <SObjectType>Lead</SObjectType>
                <fieldMappingFields>
                    <dataServiceField>Revenue</dataServiceField>
                    <dataServiceObjectName>DataServiceCompanyObject</dataServiceObjectName>
                    <priority>1</priority>
                </fieldMappingFields>
                <fieldName>AnnualRevenue</fieldName>
                <mappingOperation>Autofill</mappingOperation>
            </fieldMappingRows>
            <fieldMappingRows>
                <SObjectType>Lead</SObjectType>
                <fieldMappingFields>
                    <dataServiceField>Industry</dataServiceField>
                    <dataServiceObjectName>DataServiceCompanyObject</dataServiceObjectName>
                    <priority>1</priority>
                </fieldMappingFields>
                <fieldName>Industry</fieldName>
                <mappingOperation>Autofill</mappingOperation>
            </fieldMappingRows>
            <masterLabel>DataServiceOutputMapping</masterLabel>
        </fieldMappings>
        <masterLabel>Data Service Company Info for Leads</masterLabel>
        <matchRule>DataServiceLeadAppendMatchRule</matchRule>
        <sourceSobjectType>DataServiceCompanyObject</sourceSobjectType>
        <status>Active</status>
        <targetSobjectType>Lead</targetSobjectType>
    </cleanRules>
    <description>Data Service Companies for Leads</description>
    <masterLabel>Data Service Companies for Leads</masterLabel>
    <matchEngine>LeadEnrichmentMatchEngine</matchEngine>
</CleanDataService>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>DataService_Leads_Enrichment</members>
        <name>CleanDataService</name>
    </types>
    <version>38.0</version>
</Package>
```

## Usage

Use CleanDataService to retrieve all the metadata that describes a data enrichment service. To configure the service in a new org, deploy the metadata you retrieved. Avoid using CRUD-Based Calls with CleanDataService.

To make small modifications to the CleanDataService component, use the Tooling API.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

