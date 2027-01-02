---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b750c7aa20ed0cff373740756175c2e56eead967d090788e624c830c561b7a16
title: IntegrationProviderDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-integrationproviderdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-integrationproviderdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c0bc03dd374bdfad23af911f56693d4f05d8c27c78af74d4a49f95f4affd142
products:
  - Salesforce Platform
---

# IntegrationProviderDef

Represents an integration definition associated with a service process. Stores data for the Industries: Send Apex Async Request and Industries: Send External Async Request invocable actions.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IntegrationProviderDef components have the suffix `.integrationProviderDefinition` and are stored in the `.integrationProviderDefinition` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

Access to the IntegrationProviderDef type requires the AccessToServiceProcess permission.

## Fields

### active

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether this Integration Definition is active. The default is `false`.

### apexClass

- **Type:** string
- **Required:** No
- **Description:** The custom Apex class that the related Industries: Send Apex Async Request invocable action invokes. Specify either apexClass or fileBasedApexClass but not both. Applies only if the type is `Apex`.

### description

- **Type:** string
- **Required:** No
- **Description:** A meaningful explanation of the Integration Definition.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A system name for the Integration Definition.

### externalServiceOperationName

- **Type:** string
- **Required:** No
- **Description:** The external service operation that the related Industries: Send External Async Request invocable action invokes. Applies only if the type is `LowCode`.

### externalServiceRegistration

- **Type:** string
- **Required:** No
- **Description:** The external service that the related Industries: Send External Async Request invocable action invokes. Applies only if the type is `LowCode`.

### fileBasedApexClass

- **Type:** string
- **Required:** No
- **Description:** The Salesforce-provided Apex class that the related Industries: Send Apex Async Request invocable action invokes. Specify either apexClass or fileBasedApexClass but not both. Applies only if the type is `Apex`.

### fileBasedExternalService

- **Type:** string
- **Required:** No
- **Description:** The Salesforce-provided external service that the Integration Definition invokes. This field is used for packaged or system-provided external service integrations. Applies only if the type is `LowCode`.

### fileBasedInputDataProcessor

- **Type:** string
- **Required:** No
- **Description:** The Salesforce-provided Integration Procedure that processes the specified data. This field references packaged or system-provided data processors. Applies only if the type is `LowCode`.

### fileBasedOmniUiCard

- **Type:** string
- **Required:** No
- **Description:** The Salesforce-provided OmniStudio UI Card that's associated with this Integration Definition. This enables packaged UI components for integration configuration.

### fileBasedOutputDataProcessor

- **Type:** string
- **Required:** No
- **Description:** The Salesforce-provided Integration Procedure that processes the returned data. This field references packaged or system-provided output processors. Applies only if the type is `LowCode`.

### inputDataProcessor

- **Type:** string
- **Required:** No
- **Description:** The optional Integration Procedure that processes the sent data. Applies only if the type is `LowCode`.

### integrationProviderAttributes

- **Type:** [IntegrationProviderAttr[]](#integrationproviderattr-type)
- **Required:** No
- **Description:** Custom attributes that store data associated with an Integration Definition.

### javaClassName

- **Type:** string
- **Required:** No
- **Description:** Name of the Java class that the Integration Definition invokes. Applies only if the type is `Java`.

### outputDataProcessor

- **Type:** string
- **Required:** No
- **Description:** The optional Integration Procedure that processes the returned data. Applies only if the type is `LowCode`.

### providerLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A meaningful name for the Integration Definition.

### type

- **Type:** DefinitionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

What the Integration Definition calls, either an Apex class or an external service.

Values are:
- **Possible values:**
  - **Apex**
  - **Java**
  - **LowCode**

## IntegrationProviderAttr Type

A custom attribute that stores data associated with an Integration Definition.

### Fields

#### dataType

- **Type:** AttrDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The data type of the attribute.

Values are:
- **Possible values:**
  - **Date**
  - **DateTime**
  - **Double**
  - **Integer**
  - **Percentage**
  - **String**
  - **Boolean**

#### dateTimeValue

- **Type:** dateTime
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `DateTime`.

#### dateValue

- **Type:** date
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `Date`.

#### description

- **Type:** string
- **Required:** No
- **Description:** A meaningful explanation of the attribute.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A system name for the attribute.

#### doubleValue

- **Type:** double
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `Double`.

#### integerValue

- **Type:** int
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `Integer`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A meaningful name for the attribute.

#### percentageValue

- **Type:** double
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `Percentage`.

#### required

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Specifies whether the attribute is required.

#### stringValue

- **Type:** string
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `String`.

#### trueOrFalseValue

- **Type:** boolean
- **Required:** No
- **Description:** The value of the attribute if the `dataType` is `Boolean`.

## Declarative Metadata Sample Definition

The following is an example of an IntegrationProviderDef component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IntegrationProviderDef xmlns="http://soap.sforce.com/2006/04/metadata">
   <developerName>EmailUpdate</developerName>
   <providerLabel>EmailUpdate</providerLabel>
   <type>Apex</type>
   <apexClass>SendEmailUpdate</apexClass>
   <integrationProviderAttributes>
      <developerName>EmailAddress</developerName>
      <label>EmailAddress</label>
      <dataType>String</dataType>
      <stringValue>person@example.com</stringValue>
      <required>true</required>
   </integrationProviderAttributes>
</IntegrationProviderDef>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>IntegrationProviderDef</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

