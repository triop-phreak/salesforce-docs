---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 343a50293fece51e5567fe5ddeeb02f29a1b0e8abab37b5fe9b4614abb7a2246
title: ProcessFlowMigration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-processflowmigration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-processflowmigration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca6dffbaaa24110ca4e6d7baeceb0c3666d5707008dd6d04eaabe65e193d7a4a
products:
  - Salesforce Platform
---
# ProcessFlowMigration

Represents a process's migrated criteria and the resulting migrated flow.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 58.0.

## File Suffix and Directory Location

ProcessFlowMigration components are stored in the **processflowmigrations** directory. Files use the **.processflowmigration** file extension.

## Fields

### destinationFlowDefinition

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the resulting migrated flow.

### destinationFlowVersion

- **Type:** string
- **Required:** Yes
- **Description:** Required. The version ID of the migrated flow.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the ProcessFlowMigration.

### migratedCriteriaLabel

- **Type:** string
- **Required:** No
- **Description:** The label of the criteria that was migrated.

### migratedCriteriaName

- **Type:** string
- **Required:** No
- **Description:** The name of the criteria that was migrated.

### processVersion

- **Type:** string
- **Required:** Yes
- **Description:** Required. The version ID of the originating process.

## Declarative Metadata Sample Definition

The following is an example of a ProcessFlowMigration component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ProcessFlowMigration xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <destinationFlowDefinition>Migration_1</destinationFlowDefinition>
    <destinationFlowVersion>Migration_1-1</destinationFlowVersion>
    <developerName>Migration</developerName>
    <masterLabel>Migration_1</masterLabel>
    <migratedCriteriaLabel>myCriteria_1</migratedCriteriaLabel>
    <migratedCriteriaName>myDecision</migratedCriteriaName>
    <processVersion>Migration-1</processVersion>
</ProcessFlowMigration>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ProcessFlowMigration</name>
    </types>
    <types>
        <members>*</members>
        <name>Flow</name>
    </types>
    <version>58.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

