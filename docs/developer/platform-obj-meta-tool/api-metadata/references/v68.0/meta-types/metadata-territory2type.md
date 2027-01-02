---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41229715fe23d3cd0e73eadceb3538916d5aaec033908079530bfa9f76e2c398
title: Territory2Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-territory2type.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-territory2type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ef6422b6e52671b7e20a383cda11e53f7035552f175ff1c5da3c82e95f6ee7b
products:
  - Salesforce Platform
---
# Territory2Type

Represents the metadata for a category of territories in Sales Territories. Every Territory2 must have a Territory2Type. Available if Sales Territories has been enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Territory2Type components have the suffix `territory2Type` and are stored in the `territory2Types` folder.

## Version

Introduced in API version 32.0.

## Special Access Rules

The Manage Territories permission is required for the `deploy()` operation, but not `retrieve()`. The `retrieve()` operation retrieves all the Territory2Type components in the org.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the territory type.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The user interface label for the territory type.

### priority

- **Type:** int
- **Required:** Yes
- **Description:** Required. Used for Filter-Based Opportunity Territory Assignment (Pilot in Spring ’15 / Metadata API version 33). Lets you specify a priority for a territory type. For opportunity assignments, the filter examines all territories assigned to the account that the opportunity is assigned to. The account-assigned territory whose territory type priority is highest is then assigned to the opportunity. The `priority` field value on each territory type must be unique. Further, if there are multiple territories with the same territory type, and therefore the same priority, assigned to the account, no territory is not assigned to the opportunity.

## Declarative Metadata Sample Definition

The following example shows the definition of a Territory2Type component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Territory2Type xmlns="http://soap.sforce.com/2006/04/metadata">
    <name>Geo</name>
    <description>Geographic allocation</description>
</Territory2Type>
```

## Usage

Sales Territories components don’t support packaging or change sets and aren’t supported in CRUD calls.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

