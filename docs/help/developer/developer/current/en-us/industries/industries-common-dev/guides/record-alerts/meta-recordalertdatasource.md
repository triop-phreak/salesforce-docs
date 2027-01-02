---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 695fcbfe759e41f0325042393568066796fb30e0fd9983a9f5273d6a13fb566c
title: RecordAlertDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/meta-recordalertdatasource.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-recordalertdatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e603b4d8e6f0fa20dc539d79042e34bebe5596d3aa89a90e602b13108578946
products:
  - Industry Solutions
---



# RecordAlertDataSource

Represents an internal or external source for record alert data.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

RecordAlertDataSource components have the suffix `recordAlertDataSource` and are stored in the `recordAlertDataSources` folder.

## Version

RecordAlertDataSource components are available in API version 54.0 and later.

## Fields

### apexClass

- **Field Type**: string
- **Description**: The Apex class to be used as the data source.

  **note:** This class must implement the `fscwmgen.RecordAlertProvider` interface.

### isActive

- **Field Type**: boolean
- **Description**: Indicates whether this data source is still active (`true`) or not (`false`).

  **note:** There can only be one active data source at a time.

- **Default value**: `false`

### isProtected

- **Field Type**: boolean
- **Description**: An auto-generated value that doesn’t currently impact the behavior of the metadata type.

### masterLabel

- **Field Type**: string
- **Description**: Required. The user-interface name of the record alert category.

### type

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The type of active data source used to fetch a record alert. This field is available in API version 55.0 and later.
- **Possible values**:

  - `APEX`
  - `BusinessRulesEngine`

## Declarative Metadata Sample Definition

The following is an example of a RecordAlertDataSource component.



```xml

<?xml version="1.0" encoding="UTF-8"?>
<RecordAlertDataSource xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>FeeInfo</masterLabel>
    <apexClass>SalesforceProvider</apexClass>
    <isActive>false</isActive>
</RecordAlertDataSource>
```

The following is an example `package.xml` that references the previous definition.



```xml

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <namespacePrefix>[namespacePrefix]</namespacePrefix>
    <types>
        <members>SalesforceProvider</members>
        <name>ApexClass</name>
    </types>
    <types>
        <members>*</members>
        <name>RecordAlertDataSource</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File



### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
