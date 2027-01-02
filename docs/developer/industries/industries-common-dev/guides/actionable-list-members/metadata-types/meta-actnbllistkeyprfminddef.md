---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84efdfb577119c87b33b066714f632ebdddc38ee2e05fcde42fba2443622aa1e
title: ActnblListKeyPrfmIndDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/metadata-types/meta-actnbllistkeyprfminddef.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-actnbllistkeyprfminddef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfed9011cead47b9a65e3f99c846bf2bf59d342b5de05a6f55be58677ff2c88b
products:
  - Industry Solutions
---

# ActnblListKeyPrfmIndDef

Represents custom key performance indicators that're defined for a specific field on an object. This object is available in API version 64.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ActnblListKeyPrfmIndDef components have the suffix `.actnblListKeyPrfmIndDef ` and are stored in the `actnblListKeyPrfmIndDefs` folder.

## Version

ActnblListKeyPrfmIndDef components are available in API version 64.0 and later.

## Special Access Rules

This metadata type is available with the Industries Sales Excellence add-on license.

## Fields

### aggregateOperationName

- **Field Type**: ActionableListKPIAggType (enumeration of type string)
- **Description**: Required. Specifies the name of the aggregate operation associated with the custom key performance indicator.
- **Possible values**:

  - `AVG`
  - `COUNT`
  - `MAX`
  - `MIN`
  - `SUM`

### description

- **Field Type**: string
- **Description**: Description of the custom key performance indicator.

### fieldName

- **Field Type**: string
- **Description**: Required. The field on which the operation associated with the custom key performance indicator is performed.

### filterExpression

- **Field Type**: string
- **Description**: Filters associated with the field on which the operation is performed.

### masterLabel

- **Field Type**: string
- **Description**: Required. Controlling label for this actionable list key performance indicator definition.

### objectName

- **Field Type**: string
- **Description**: Required. The object associated with the custom key performance indicator.

### status

- **Field Type**: ActionableListKPIStType (enumeration of type string)
- **Description**: Required. Specifies the status of the custom key performance indicator.
- **Possible values**:

  - `ACTIVE`
  - `INACTIVE`

## Declarative Metadata Sample Definition

The following is an example of an ActnblListKeyPrfmIndDef component.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<ActnblListKeyPrfmIndDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Total Revenue</masterLabel>
    <description>Total Revenue</description>
    <objectName>ACCOUNT</objectName>
    <aggregateOperationName>SUM</aggregateOperationName>
    <fieldName>AnnualRevenue</fieldName>
    <filterExpression></filterExpression>
    <status>ACTIVE</status>
</ActnblListKeyPrfmIndDef>
```

The following is an example `package.xml` that references the previous definition.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ActnblListKeyPrfmIndDef</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
