---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f502136f9b860ebdeace956ebdf6276f309916522f376b2971d0c3cdc0f187a5
title: RelatedRecordAssocCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-relatedrecordassoccriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-relatedrecordassoccriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aa04bba1871c1d2cb1f5c318c69f6a6d5b0f2f53150b61d2eeed3c2e6d0ff60
products:
  - Salesforce Platform
---
# RelatedRecordAssocCriteria

Represents criteria for automatically linking records like accounts, leads, opportunities, and cases with the branches that work with them.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

RelatedRecordAssocCriteria components have the suffix `.relatedRecordAssocCriteria` and are stored in the `relatedRecordAssocCriteria` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

To use this object, you must have the Financial Services Cloud Extension permission set.

## Fields

### associationHandlerApexClass

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The name of a custom Apex class that handles the creation of association records for specific association criteria. This class must:

- Apply to an object that the Record Association Builder doesn't directly support
- Implement the fscwmgen.BranchManagement​AssociationHandler interface
- Return a list of Branch Unit Related Records
- Populate at least the minimum required fields in each Branch Unit Related Record:
- **Possible values:**
  - **BranchUnitId** — Represents the current branch unit of the user or contact
  - **BusinessUnitMemberId** — The Banker ID of the user or contact
  - **RelatedRecordId** — The ID of the custom object to be related

### associationType

- **Type:** AssociationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The association type. Values are:
- **Possible values:**
  - **BranchManagement**

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the association criteria.

### eventType

- **Type:** AssociationEventType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of reference object event that triggers creation of the association. Values are:
- **Possible values:**
  - **Create**
  - **Update**

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The master label of the association criteria. This internal label doesn’t get translated.

### preCondition

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A formula that, when true, causes a new association to be created.

### referenceObject

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The reference object for the association criteria.

### selectedOwnerField

- **Type:** string
- **Required:** No
- **Description:** A field to use instead of the default Owner ID.

### status

- **Type:** AssociationStatusType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The status of the association criteria. Values are:
- **Possible values:**
  - **Active**
  - **Draft**
  - **Inactive**

## Declarative Metadata Sample Definition

The following is an example of a RelatedRecordAssocCriteria component.

```
<?xml version="1.0" encoding="UTF-8"?>
<RelatedRecordAssocCriteria xmlns="http://soap.sforce.com/2006/04/metadata">
   <associationType>BranchManagement</associationType>
   <eventType>Create</eventType>
   <masterLabel>RevenueThreeMillion</masterLabel>
   <preCondition>[Account].AnnualRevenue > 3000000</preCondition>
   <referenceObject>Account</referenceObject>
   <status>Active</status>
</RelatedRecordAssocCriteria>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>RelatedRecordAssocCriteria</name>
    </types>
    <version>52.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

