---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bea9c12eab2af585863b95b53434db5c5351e67eb7ba74845879f768f08cc258
title: MarketSegmentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-marketsegmentdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-marketsegmentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7934d6baab5d06fceb8427b4773a881a3d4f4969a2e2a4da5d53278fddc595f
products:
  - Salesforce Platform
---
# MarketSegmentDefinition

Represents the field values for MarketSegmentDefinition. MarketSegmentDefinition is used to store the exportable metadata of a segment, such as segment criteria and other attributes. Developers can create segment definition packages, pass segment definition in the form of data build tool (DBT), and publish it on AppExchange for subscriber organizations to install and instantiate these segments.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) type and inherits its `fullName` field.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`MarketSegmentDefinition` components have the suffix `.marketSegmentDefinition` and are stored in the `marketSegmentDefinitions` folder.

## Version

Introduced in API version 55.0.

## Fields

### additionalMetadata

- **Type:** string
- **Required:** No
- **Description:** An XML CLOB to hold name-value pairs for storing additional metadata. Not applicable for DBT type segment.

### excludeCriteria

- **Type:** string
- **Required:** No
- **Description:** Holds the JSON exclude criteria for UI based segments. Not applicable for DBT or Lookalike segments.

### includeCriteria

- **Type:** string
- **Required:** No
- **Description:** An XML wrapped in a CDATA section that captures DBT definition. Only single model DBT is supported.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the display name of the field value.

### segmentOn

- **Type:** string
- **Required:** No
- **Description:** Required when `segmentType` is `UI`. Points to relevant MktDataModelObject entity instance. A valid developerName for an MktDataModelObject instance of Profile type.

### segmentType

- **Type:** MarketSegmentType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the type of the segment to be created. Only DBT is supported via API.

Values are:
- **Possible values:**
  - **DBT**
  - **Dynamic**
  - **Lookalike**
  - **UI**
  - **EinsteinGPTSegmentsUI**

## Declarative Metadata Sample Definition

The following is an example of a MarketSegmentDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MarketSegmentDefinition>
    <segmentType>DBT</segmentType>
    <includeCriteria>
    <![CDATA[
        <DbtPipeline>
            <models>
                <model>
                    <name>m1</name>
                    <sql>select ssot__Individual__dlm.ssot__Id__c from ssot__Individual__dlm</sql>
                </model>
            </models>
        </DbtPipeline>
        ]]>
    </includeCriteria>
    <masterLabel>msd2_simple</masterLabel>
</MarketSegmentDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<ns2:Package xmlns:ns2="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MarketSegmentDefinition</name>
    </types>
    <version>55.0</version>
</ns2:Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

