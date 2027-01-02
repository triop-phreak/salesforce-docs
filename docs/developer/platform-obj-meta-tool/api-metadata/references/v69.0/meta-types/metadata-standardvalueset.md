---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0148da20bde8b1f92ad3519b2a568afa3d4afad5c8e4c9e836e516c6e2361d1a
title: StandardValueSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-standardvalueset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-standardvalueset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd4dc8e2ca468f6fc5909fee72aeed684701a09b95dc1ddaaed14a5eb4e9420b
products:
  - Salesforce Platform
---
# StandardValueSet

Represents the set of values in a standard picklist field.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

StandardValueSet components have the suffix `.standardValueSet` and are stored in the `standardValueSets` folder.

## Version

Introduced in API version 38.0.

## Fields

### groupingStringEnum

- **Type:** string
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** Groups picklist and enumerated values. For example, for the picklist values of the `Status` field on the Service Appointment object, `Done` and `Finished` can both have a grouping string of `Completed`.

### sorted

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether a global value set is sorted in alphabetical order. By default, this value is `false`.

### standardValue

- **Type:** [StandardValue[]](./metadata-customvalue.md#standardvalue-type)
- **Required:** No
- **Description:** Defines each value in a standard picklist’s value set. The `groupingString` value is available in API version 38.0 and later.

When you deploy a StandardValueSet, this array must contain at least one picklist value. Otherwise, you receive an error.

**note:** When setting `standardValue` on Record Types, including person account record types, new picklist values loaded into your organization through the Metadata API don’t display in the picklist UI by default. For users to see the new values, go to the Record Types list for the object containing the picklist field, click Edit , and add the new value to the Selected Fields list.

## Declarative Metadata Sample Definition

The following example shows a StandardValueSet component that’s defined as the Stage standard picklist on a customized opportunity object.

```
<?xml version="1.0" encoding="UTF-8"?>
<StandardValueSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>OpportunityStage</fullName> <!-- Enum name -->
    <standardValue>
       <fullName>Closed Abandoned</fullName>
    </standardValue>
    <standardValue>
       <fullName>Closed Won</fullName>
    </standardValue>
    <standardValue>
       <fullName>Closed Lost</fullName>
    </standardValue>
</StandardValueSet>

<CustomObject>
    <fullName>Opportunity</fullName>
    <fields>
       <fullName>StageName</fullName> <!-- field name -->
       <label>Stage</label>
       <type>Picklist</type>
    </fields>
    <label>ObjectWithValueSet</label>
    <pluralLabel>ObjectWithValueSet</pluralLabel>
    <sharingModel>ReadWrite</sharingModel>
</CustomObject>
```

For a list of standard value set names for standard picklists, see StandardValueSet Names and Standard Picklist Fields.

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

