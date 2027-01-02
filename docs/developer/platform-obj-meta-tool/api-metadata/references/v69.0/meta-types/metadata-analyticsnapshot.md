---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8de04006aba2f4d54b36d952cd4958a76d62eff3b18b1348ebbf5f336409f93
title: AnalyticSnapshot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-analyticsnapshot.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-analyticsnapshot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc617342195b394f54e09ab78bcecf2443c41e1b0d6727c7bc586fd46b02adec
products:
  - Salesforce Platform
---

# AnalyticSnapshot

Represents a reporting snapshot. A reporting snapshot lets you report on historical data. Authorized users can save tabular or summary report results to fields on a custom object, then map those fields to corresponding fields on a target object. They can then schedule when to run the report to load the custom object's fields with the report's data. Reporting snapshots enable you to work with report data similarly to how you work with other records in Salesforce.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Lightning Platform AnalyticSnapshot components are stored in the `analyticSnapshots` directory of the corresponding package directory. The file name matches the unique name of the reporting snapshot, and the extension is `.snapshot`.

## Version

Lightning Platform AnalyticSnapshot components are available in API version 16.0 and later.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the reporting snapshot.

### groupColumn

- **Type:** string
- **Required:** No
- **Description:** A column that specifies which level to extract data from the source report. It’s only applicable for summary reports.

### mappings

- **Type:** [AnalyticSnapshotMapping[]](#analyticsnapshotmapping-type)
- **Required:** No
- **Description:** A list of reporting snapshot mappings. For valid values, see [AnalyticSnapshotMapping](#analyticsnapshotmapping).

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The display name of the reporting snapshot.

### runningUser

- **Type:** string
- **Required:** No

### sourceReport

- **Type:** string
- **Required:** Yes

### targetObject

- **Type:** string
- **Required:** Yes

## AnalyticSnapshotMapping Type

AnalyticSnapshotMapping defines the mapping for the reporting snapshot. Valid values are:

### Fields

#### aggregateType

- **Type:** [ReportSummaryType (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#reportsummarytype-type)
- **Required:** No
- **Description:** List that defines if and how each report field is summarized. For valid values, see [ReportSummaryType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.md#reportsummarytype-type).

#### sourceField

- **Type:** string
- **Required:** Yes

#### sourceType

- **Type:** [ReportJobSourceTypes (enumeration of type string)](#reportjobsourcetypes-type)
- **Required:** Yes

#### targetField

- **Type:** string
- **Required:** Yes

## ReportJobSourceTypes Type

An enumeration of type string that defines the report format for the reporting snapshot.

## Declarative Metadata Sample Definition

Here’s a sample XML definition of a reporting snapshot.

```
<?xml version="1.0" encoding="UTF-8"?>
<AnalyticSnapshot xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>my description</description>
    <groupColumn>INDUSTRY</groupColumn>
    <mappings>
        <aggregateType>Average</aggregateType>
        <sourceField>SALES</sourceField>
        <sourceType>summary</sourceType>
        <targetField> myObject __c.Name</targetField>
    </mappings>
    <mappings>
        <sourceField>ExecutionTime</sourceField>
        <sourceType>snapshot</sourceType>
        <targetField> myObject __c.field3__c</targetField>
    </mappings>
    <mappings>
        <sourceField>INDUSTRY</sourceField>
        <sourceType>tabular</sourceType>
        <targetField>testObject__c.Name</targetField>
    </mappings>
    <name>my snapshot</name >
    <runningUser>user@salesforce.com</runningUser>
    <sourceReport>myFolder/mytSummaryReport</sourceReport>
    <targetObject>myObject__c</targetObject>
</AnalyticSnapshot>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

