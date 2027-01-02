---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28eddadb70fcb995c75f9c1e497673a2bb2d67c9d47cf328d610bb1ce6910837
title: PipelineInspMetricConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-pipelineinspmetricconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-pipelineinspmetricconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf20ab2551fe8a08b38aecc0d961885a012b07270ecc135552070e710e286167
products:
  - Salesforce Platform
---
# PipelineInspMetricConfig

Represents the settings of Pipeline Inspection forecast category metrics.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PipelineInspMetricConfig components have the suffix `.pipelineInspMetricConfig` and are stored in the `pipelineInspMetricConfigs` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

Only users with the Customize Application or Modify All Data permission can access this type.

## Fields

### isCumulative

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Read only. Indicates whether the metric is cumulative (`true`) or not (`false`). The default value is `true`.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the component is protected (`true`) or not (`false`). The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Customized label of the Pipeline Inspection metric. Limit: 50 characters.

### metric

- **Type:** PipelineInspectionMetric (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The Pipeline Inspection metric.
- **Possible values:**
  - **BestCase** — (available in API version 58.0 and later)
  - **ClosedLost** — (available in API version 58.0 and later)
  - **ClosedWon** — (available in API version 58.0 and later)
  - **Commit** — (available in API version 58.0 and later)
  - **MostLikely** — (available in API version 58.0 and later)
  - **OpenPipeline** — (available in API version 58.0 and later)
  - **TotalPipeline** — (available in API version 58.0 and later)

## Declarative Metadata Sample Definition

The following is an example of a PipelineInspMetricConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PipelineInspMetricConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <isCumulative>true</isCumulative>
    <isProtected>false</isProtected>
    <masterLabel>Lost the opportunity</masterLabel>
    <metric>ClosedLost</metric>

</PipelineInspMetricConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PipelineInspMetricConfig</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

