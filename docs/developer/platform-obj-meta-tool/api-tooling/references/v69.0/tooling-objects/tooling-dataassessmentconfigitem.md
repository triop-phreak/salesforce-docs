---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ad01a38e8cfa173926e294e2a243254492a20217382b9e3d023fb24148edf6e
title: DataAssessmentConfigItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-dataassessmentconfigitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-dataassessmentconfigitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e717fac4133c5902a78f5c5340c040bdec64c948f1aad246c4e12d8006d2ca6a
products:
  - Salesforce Platform
---
# DataAssessmentConfigItem

Represents a saved configuration for a specific vendor’s package for data assessment.

## Version

Introduced in API version 40.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DataAssessmentConfigField

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** A list of fields on the external object that a specific data package supports.

### DataAssessmentConfigValue

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The configuration value selected for a field in `DataAssessmentConfigField`.

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The object’s API name.

## Usage

The following example adds a new configuration for the configuration field on the external data source.

```
{
"SobjectType" : "01Ixx0000003S4f", //External object Id or api name
"DataAssessmentConfigField" : "00Nxx000001DRL8", //Custom field Id or api name
"DataAssessmentConfigValue" : "Salesforce" // value
}
```

