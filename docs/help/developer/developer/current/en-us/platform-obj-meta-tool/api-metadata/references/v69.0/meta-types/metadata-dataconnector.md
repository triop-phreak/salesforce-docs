---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a42d0712e93e30764f127aa6478cde4d17e0f650338ab522079b9f8da53a8680
title: DataConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-dataconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-dataconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 319c1e7be4db8737aa4bda2be48edb29d9d08979cc1f4bce283b9db91db2b2a1
products:
  - Salesforce Platform
---

# DataConnector

Represents the white-labeled metadata configuration for an external connector in .

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DataConnector components have the suffix `.dataconnector` and are stored in the `dataconnectors` folder.

## Version

Introduced in API version 64.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### attributes

- **Type:** [DataConnectorAttribute[]](#dataconnectorattribute-type)
- **Required:** No
- **Description:** A list of configurable attributes for the data connector.

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The description of the data connector.

### errors

- **Type:** [DataConnectorError[]](#dataconnectorerror-type)
- **Required:** No
- **Description:** A list of error messages or codes related to the connector’s behavior or configuration validation.

### features

- **Type:** DataConnectorFeature (enumeration of type string)[]
- **Required:** No
- **Description:** A list of features supported by the data connector.

Values are:

`Override`

### icon

- **Type:** string
- **Required:** No
- **Description:** A static resource in SVG format with dimensions of 100x100 pixels and a file size not exceeding 100 KB.

### licenseAgreement

- **Type:** string
- **Required:** No
- **Description:** Text of the license agreement associated with the data connector.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The display label of the connector used in user interface (UI).

### ownerLocation

- **Type:** string
- **Required:** No
- **Description:** A description or URL that specifies where the connector is maintained or hosted.

### ownerLogo

- **Type:** string
- **Required:** No
- **Description:** A static resource in SVG format with dimensions of 100x100 pixels and a file size not exceeding 100 KB.

### ownerName

- **Type:** string
- **Required:** No
- **Description:** The name of the organization that owns the connector.

### parentConnector

- **Type:** string
- **Required:** No
- **Description:** The API name of the connector. For example, AwsS3, SNOWFLAKE, ICEBERG, and so on.

### releaseLevel

- **Type:** DataConnectorReleaseLevel (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Indicates the connector’s lifecycle stage.

Values are:
- **Possible values:**
  - **BETA**
  - **GA**
  - **IN_DEV**
  - **PILOT**

### supportEmail

- **Type:** string
- **Required:** No
- **Description:** The support email address users can contact for help with the connector.

### supportMessage

- **Type:** string
- **Required:** No
- **Description:** A support-related message or instruction displayed.

### supportPhone

- **Type:** string
- **Required:** No
- **Description:** The support phone number users can call for help with the connector.

### translations

- **Type:** [LocalizedValue[]](#localizedvalue-type)
- **Required:** No
- **Description:** A list of localized labels and descriptions to support multiple languages in the UI.

## DataConnectorAttribute Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### capabilities

- **Type:** DataConnectorCapability (enumeration of type string)[]
- **Required:** No
- **Description:** A list of supported capabilities for the data connector.

Values are:
- **Possible values:**
  - **DataIn**
  - **DataInDelete**
  - **DataInHeader**
  - **DataInIncremental**
  - **DataInSelector**
  - **DataInStructured**
  - **DataInUnstructured**
  - **DataOut**
  - **Hidden**
  - **UniqueGroup**
  - **ZeroCopyIn**

#### command

- **Type:** string
- **Required:** No
- **Description:** The command string executed during data operations, such as import or sync.

#### commandAttributes

- **Type:** string
- **Required:** No
- **Description:** A list of attributes passed with the command.

#### dataType

- **Type:** DataConnectorDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Specifies the type of data input expected.

Values are:
- **Possible values:**
  - **CHECKBOX**
  - **COMBOBOX**
  - **DATE**
  - **DATETIME**
  - **EMAIL**
  - **IDP**
  - **NAMED_CREDENTIAL**
  - **NUMBER**
  - **PASSWORD**
  - **PASSWORD_FILE**
  - **PRIVATE_NETWORK_ROUTE**
  - **RADIO**
  - **RADIO_BUTTONS**
  - **TEXT**
  - **TEXTAREA**
  - **TIME**
  - **TOGGLE**

#### defaultValue

- **Type:** string
- **Required:** No
- **Description:** The default value assigned to the field if no user input is provided.

#### editable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field value can be modified by the user.

#### externalName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique name used to reference the connector externally, such as in API calls.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label used for display in the UI.

#### max

- **Type:** string
- **Required:** No
- **Description:** The maximum allowable value or length for the field.

#### min

- **Type:** string
- **Required:** No
- **Description:** The minimum allowable value or length for the field.

#### options

- **Type:** [DataConnectorAttributeOpt[]](#dataconnectorattributeopt-type)
- **Required:** No
- **Description:** A list of selectable options available for the field.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required.

The display order or evaluation order of the field.

#### pattern

- **Type:** string
- **Required:** No
- **Description:** The validation pattern used to ensure input follows a defined format.

#### placeholder

- **Type:** string
- **Required:** No
- **Description:** The placeholder text displayed in the input field when empty.

#### readonly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field is read-only.

#### required

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field must have a value.

#### secure

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the field contains sensitive data and should be masked.

#### tooltip

- **Type:** string
- **Required:** No
- **Description:** The tooltip text shown to users for additional guidance.

#### translations

- **Type:** [LocalizedValue[]](#localizedvalue-type)
- **Required:** No
- **Description:** A list of localized labels and descriptions for use in different languages.

#### validationMessageError

- **Type:** string
- **Required:** No
- **Description:** The error message shown when input validation fails for this field.

## DataConnectorAttributeOpt Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### capabilities

- **Type:** DataConnectorCapability (enumeration of type string)[]
- **Required:** No
- **Description:** A list of capabilities supported by the data connector.

Values are:
- **Possible values:**
  - **DataIn**
  - **DataInDelete**
  - **DataInHeader**
  - **DataInIncremental**
  - **DataInSelector**
  - **DataInStructured**
  - **DataInUnstructured**
  - **DataOut**
  - **Hidden**
  - **UniqueGroup**
  - **ZeroCopyIn**

#### conditionAttributes

- **Type:** string
- **Required:** No
- **Description:** A list of attributes used to define conditions in the connector configuration.

#### externalName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique name used to reference the connector externally, such as in API calls.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The display label for the connector used in the UI.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required.

The order or priority of the connector in processing context.

#### translations

- **Type:** [LocalizedValue[]](#localizedvalue-type)
- **Required:** No
- **Description:** A list of localized labels and descriptions for use in different languages.

## DataConnectorError Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### externalName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique name used to reference the object externally, such as in API calls. Must be unique across the namespace.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label displayed in the UI.

#### translations

- **Type:** [LocalizedValue[]](#localizedvalue-type)
- **Required:** No
- **Description:** A list of localized labels and descriptions for use in different languages.

## LocalizedValue Type

### Fields

#### aspect

- **Type:** TranslationAspect (enumeration of type string)
- **Required:** No

#### language

- **Type:** string
- **Required:** No

#### outOfDate

- **Type:** boolean
- **Required:** No

#### value

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DataConnector component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DataConnector xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Iceberg Override</masterLabel>
    <icon>Salesforce</icon>
    <parentConnector>ICEBERG</parentConnector>
    <releaseLevel>BETA</releaseLevel>
    <description>Connect to Apache Iceberg tables</description>
    <features>Override</features>
    <ownerName>Slack</ownerName>
    <ownerLogo>Salesforce</ownerLogo>
    <ownerLocation>Settle, USA</ownerLocation>
    <supportMessage>Click download logs before reachout</supportMessage>
    <supportPhone>+15788467513</supportPhone>
    <licenseAgreement>https://www.salesforce.com/company/legal</licenseAgreement>
    <attributes>
        <fullName>IcebergOverride_storageSourceType</fullName>
        <externalName>storageSourceType</externalName>
        <masterLabel>Storage Type</masterLabel>
        <dataType>COMBOBOX</dataType>
        <defaultValue>CATALOG_PROVIDED</defaultValue>
        <capabilities>DataIn</capabilities>
        <capabilities>Hidden</capabilities>
        <order>20</order>
        <editable>true</editable>
        <required>true</required>
        <secure>true</secure>
    </attributes>
</DataConnector>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DataConnector</name>
    </types>
    <types>
        <members>*</members>
        <name>StaticResource</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

