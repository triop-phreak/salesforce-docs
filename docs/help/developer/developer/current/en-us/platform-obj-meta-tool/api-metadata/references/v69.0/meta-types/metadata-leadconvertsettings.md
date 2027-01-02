---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce84f8e9677252c93b48a2d5d3befff9a29c463b71003d276c98fea6f4399c5e
title: LeadConvertSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-leadconvertsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-leadconvertsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65b6cbf10f01808af94c990869c71f1b0a506684c29e5c42090945df14de39f2
products:
  - Salesforce Platform
---

# LeadConvertSettings

Represents an organization’s custom field mappings for lead conversion. Custom fields can be mapped from Leads to Accounts, Contacts, and Opportunities. Options for creating opportunities during lead conversion can also be specified.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LeadConvertSettings components have the suffix `LeadConvertSetting` and are stored in the `LeadConvertSettings` folder.

## Version

Introduced in API version 39.0.

## Fields

### allowOwnerChange

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to include the **Record Owner** field in the **Convert Lead** dialog box (`true`) or not (`false`).

### objectMapping

- **Type:** [ObjectMapping[]](#objectmapping-type)
- **Required:** No
- **Description:** A set of custom field mappings between objects. Up to three `objectMapping` types can be declared—one each for account, contact, and opportunity.

### opportunityCreationOptions

- **Type:** VisibleOrRequired (enumeration of type string)
- **Required:** No
- **Description:** This field determines whether the **Opportunity** field is visible or required in the **Convert Lead** dialog box.

Values are:
- **Possible values:**
  - **VisibleOptional** — The **Opportunity** field is included in the dialog box but not required. A new opportunity is created if the user enters an opportunity name. This is the default value.
  - **VisibleRequired** — The **Opportunity** field is included in the dialog box and is required. A new opportunity is created based on the name the user enters.
  - **NotVisible** — The **Opportunity** field is not included in the dialog box. No opportunity is created.

## ObjectMapping Type

Represents a custom field mapping between two objects.

### Fields

#### inputObject

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the object type containing the source fields for mapping. The value is always `Lead`.

#### mappingFields

- **Type:** [ObjectMappingField[]](#objectmappingfield-type)
- **Required:** No
- **Description:** A set of input and output field names of the custom fields to be mapped.

#### outputObject

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The object type receiving data during lead conversion.
- **Possible values:**
  - **Account**
  - **Contact**
  - **Opportunity**

## ObjectMappingField Type

Represents custom field names to be mapped between objects.

### Fields

#### inputField

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of a custom lead field supplying source data during lead conversion.

#### outputField

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of a custom account, contact, or opportunity field that will receive data from source field named in the accompanying `inputField` entry.

## Declarative Metadata Sample Definition

The following is an example of the LeadConvertSettings type:

```
<?xml version="1.0" encoding="UTF-8"?>
<LeadConvertSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <allowOwnerChange>false</allowOwnerChange>
    <objectMapping>
        <inputObject>Lead</inputObject>
        <mappingFields>
            <inputField>custom_lead_field_1</inputField>
            <outputField>custom_account_field_1</outputField>
        </mappingFields>
        <mappingFields>
            <inputField>custom_lead_field_2</inputField>
            <outputField>custom_account_field_2</outputField>
        </mappingFields>
        <mappingFields>
            <inputField>custom_lead_field_3</inputField>
            <outputField>custom_account_field_3</outputField>
        </mappingFields>
        <outputObject>Account</outputObject>
    </objectMapping>
    <objectMapping>
        <inputObject>Lead</inputObject>
        <mappingFields>
            <inputField>custom_lead_field_4</inputField>
            <outputField>custom_opportunity_field_1</outputField>
        </mappingFields>
        <outputObject>Opportunity</outputObject>
    </objectMapping>
    <opportunityCreationOptions>VisibleOptional</opportunityCreationOptions>
</LeadConvertSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

