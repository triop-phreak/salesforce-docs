---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c19c3c4fbd691bb111f23ac2b0219779b4694fbeb0fdbff9f59d3081d81fc76
title: FieldSecurityClassification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fieldsecurityclassification.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fieldsecurityclassification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd272f13864eda4bb292b884dbb793f19cf9bb39c17f4dc17bcc37eacb658c69
products:
  - Salesforce Platform
---
# FieldSecurityClassification

Represents a field’s data sensitivity value selected from the SecurityClassification picklist.

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To view this object, you need the Customize Application or Modify Data Classification permission.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The API name of the data sensitivity picklist value. Default values:

- Public
- Internal
- Confidential
- Restricted
- MissionCritical

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the data sensitivity picklist value.

### IsHighRiskLevel

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that fields with this picklist value contain data highly sensitive to your company.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The data sensitivity picklist value. Default values:

- Public
- Internal
- Confidential
- Restricted
- MissionCritical

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value’s position in the picklist.

## Usage

Use this object to return information about data sensitivity values in the SecurityClassification picklist. This object is read-only, but you can update the SecurityClassification picklist using the [StandardValueSet](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_standardvalueset.htm) Metadata API type.

