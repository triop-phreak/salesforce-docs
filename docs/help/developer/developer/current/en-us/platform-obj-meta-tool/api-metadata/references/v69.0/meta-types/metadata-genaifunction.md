---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1b4b610b26d9e25b6dcee277d613d33f19489c241e3ca4ab4e0fa79e08e4d9f
title: GenAiFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-genaifunction.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaifunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e3bddf03cfe7ca27e5b49f323a34b1e594aa807dc7576448bfa1c9fcf9d053d
products:
  - Salesforce Platform
---

# GenAiFunction

Represents an agent action that can be added to an AI agent.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

GenAiFunction components have the suffix `.genAiFunction` and are stored in the `genAiFunctions` folder.

GenAiFunction components can contain folders for the input and output schemas. Here’s an example component, showing the schema folders.

GenAiFunction folder structure

See the Input Folder and Output Folder sections for more information.

## Version

Introduced in API version 60.0.

## Special Access Rules

GenAiFunction is available only if Agents is enabled in your org.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description explaining the general purpose and domain of the action.

### developerName

- **Type:** string
- **Required:** No
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

### invocationTarget

- **Type:** string
- **Required:** No
- **Description:** Required. Target invocation used by invocation operations.

### invocationTargetType

- **Type:** PlannerFunctionInvocableTargetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Invocable action type used by invocation operations.

Values are:
- **Possible values:**
  - **api**
  - **apex**
  - **auraEnabled**
  - **createCatalogItemRequest**
  - **executeIntegrationProcedure**
  - **externalService**
  - **flow**
  - **generatePromptResponse**
  - **mcpTool**
  - **namedQuery**
  - **quickAction**
  - **retriever**
  - **runExpressionSet**
  - **slack**
  - **standardInvocableAction**
  - **stub**

### isConfirmationRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether confirmation is required for this action.

### isIncludeInProgressIndicator

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to display the progress indicator for this action.

### language

- **Type:** string
- **Required:** No

### localDeveloperName

- **Type:** string
- **Required:** No

### mappingAttributes

- **Type:** [GenAiPlannerAttr[]](#genaiplannerattr-type)
- **Required:** No
- **Description:** List of attributes for the planner.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The master label for the generative AI action.

### pluginField

- **Type:** string
- **Required:** No
- **Description:** Represents the action’s parent topic.

### progressIndicatorMessage

- **Type:** string
- **Required:** No
- **Description:** The progress message.

### source

- **Type:** string
- **Required:** No

## GenAiPlannerAttr Type

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the planner attribute.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label for the planner attribute.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the planner attribute.

#### parameterName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The parameter name.

#### parameterType

- **Type:** PlannerAttrMappingType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The parameter type. Values are:
- **Possible values:**
  - **input**
  - **output**

## Declarative Metadata Sample Definition

The following is an example of a GenAiFunction component.

```
<?xml version="1.0" encoding="UTF-8"?>
<GenAiFunction xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>get tracking information</description>
    <invocationTarget>TrackShipment</invocationTarget>
    <invocationTargetType>apex</invocationTargetType>
    <isConfirmationRequired>false</isConfirmationRequired>
    <masterLabel>get_tracking_info</masterLabel>
</GenAiFunction>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>GenAiFunction</name>
   </types>
   <version>60.0</version>
</Package>
```

## Input Folder

The `input` folder contains a `schema.json` file with the action inputs. Here’s a sample input schema file.

```
{
 "required" : ["OwnerId", "Status"],
 "properties" : {
 "OwnerId" : {
 "title" : "Owner Id",
 "description" : "ID of the Salesforce record that owns the request.",
 "lightning:type" : "lightning__textType",
 "lightning:isPII" : false,
 "copilotAction:isUserInput" : true
 },
 "Status" : {
 "title" : "Request Status",
 "description" : "The status of the contact request.",
 "lightning:type" : "lightning__textType",
 "lightning:isPII" : false,
 "copilotAction:isUserInput" : true
 }
 },
 "lightning:type" : "lightning__objectType"
}
```

This table describes the properties that you can specify in this JSON file.

| Field Name | Description |
| --- | --- |
| `required` | - **Field Type**: array of strings - **Description**: A list of all the required properties in the input list. |
| `properties` | - **Field Type**: object - **Description**: The parent object for all the properties associated with the input. |
| `{PROPERTY_NAME}`<br>(child of properties field) | - **Field Type**: object - **Description**: Required. Each property in the `properties` object must contain the API value corresponding to the input parameter. |
| `title`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: string - **Description**: Required. The label for the property. |
| `description`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: string - **Description**: The description for the property. |
| `lightning:type`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: string - **Description**: Required. Describes the type of property. Some of the possible values include: <ul><li>`lightning__booleanType`—Boolean type.</li><li>`lightning__dateType`—Date type.</li><li>`lightning__dateTimeType`—Date and time type. When using this value, you must provide a `dateTime` string. This field is specified in the format `yyyy-MM-dd'T'HH:mm:ss.SSSZ`. You can also provide a `timeZone` string. Use the timezone attribute to specify a time zone in the IANA time zone database format.</li><li>`lightning__integerType`—Integer type. When using this value, you can also provide `maximum` and `minimum` numbers for this property.</li><li>`lightning__listType`—List type.</li><li>`lightning__multilineTextType`—Multi-line text type. When using this value, you can also provide `maxLength` and `minLength` numbers for this property.</li><li>`lightning__numberType`—Number type. When using this value, you can also provide `maximum` and `minimum` numbers for this property.</li><li>`lightning__objectType`—Object type. When using this value, you must also provide a `properties` object that contains the list of subproperties within it.</li><li>`lightning__recordIdType`—Record ID type.</li><li>`lightning__richTextType`—Rich text type. When using this value, you can also provide `maxLength` and `minLength` numbers for this property.</li><li>`lightning__textType`—Text type. When using this value, you can also provide `maxLength` and `minLength` numbers for this property. The maximum text type length is 250 characters.</li><li>`lightning__urlType`—URL type. When using this value, you can also provide an array of strings in a `lightning:allowedUrlSchemes` field to specify the list of allowed URL schemes.</li></ul> |
| `lightning:isPII`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: boolean - **Description**: Indicates whether the property contains personally identifiable information. |
| `copilotAction:isUserInput`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: boolean - **Description**: Indicates whether the property is presented as user input. |
| `lightning:type` | - **Field Type**: string - **Description**: Required. Describes the type of input. This value should always be `lightning__objectType`. |

## Output Folder

The `output` folder contains a `schema.json` file with the action output. Here’s a sample output schema file.

```
{
 "properties" : {
 "Id" : {
 "title" : "Contact Request Id",
 "description" : "ID of the Salesforce contact request record.",
 "lightning:type" : "lightning__recordIdType",
 "lightning:isPII" : false,
 "copilotAction:isDisplayable" : true,
 "copilotAction:isUsedByPlanner" : true
 }
 },
 "lightning:type" : "lightning__objectType"
 }
```

This table describes the properties that you can specify in this JSON file.

| Field Name | Description |
| --- | --- |
| `properties` | - **Field Type**: object - **Description**: The parent object for all the properties associated with the output. |
| `{PROPERTY_NAME}`<br>(child of properties field) | - **Field Type**: object - **Description**: Required. Each property in the `properties` object must contain the API value corresponding to the output parameter. |
| `title`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: string - **Description**: Required. The label for the property. |
| `description`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: string - **Description**: The description for the property. |
| `lightning:type`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: string - **Description**: Required. Describes the type of output. Some of the possible values include: <ul><li>`lightning__booleanType`—Boolean type.</li><li>`lightning__dateType`—Date type.</li><li>`lightning__dateTimeType`—Date and time type. When using this value, you must provide a `dateTime` string. This field is specified in the format `yyyy-MM-dd'T'HH:mm:ss.SSSZ`. You can also provide a `timeZone` string. Use the timezone attribute to specify a time zone in the IANA time zone database format.</li><li>`lightning__integerType`—Integer type. When using this value, you can also provide `maximum` and `minimum` numbers for this property.</li><li>`lightning__listType`—List type.</li><li>`lightning__multilineTextType`—Multi-line text type. When using this value, you can also provide `maxLength` and `minLength` numbers for this property.</li><li>`lightning__numberType`—Number type. When using this value, you can also provide `maximum` and `minimum` numbers for this property.</li><li>`lightning__objectType`—Object type. When using this value, you must also provide a `properties` object that contains the list of subproperties within it.</li><li>`lightning__recordIdType`—Record ID type.</li><li>`lightning__richTextType`—Rich text type. When using this value, you can also provide `maxLength` and `minLength` numbers for this property.</li><li>`lightning__textType`—Text type. When using this value, you can also provide `maxLength` and `minLength` numbers for this property. The maximum text type length is 250 characters.</li><li>`lightning__urlType`—URL type. When using this value, you can also provide an array of strings in a `lightning:allowedUrlSchemes` field to specify the list of allowed URL schemes.</li></ul> |
| `lightning:isPII`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: boolean - **Description**: Indicates whether the property contains personally identifiable information. |
| `copilotAction:isDisplayable`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: boolean - **Description**: Indicates whether the property is displayable as output. |
| `copilotAction:isUsedByPlanner`<br>(child of properties.PROPERTY_NAME field) | - **Field Type**: boolean - **Description**: Indicates whether the property is used by the agent planner. At least one output property must have this value as true or else the planner returns random responses. |
| `lightning:type` | - **Field Type**: string - **Description**: Required. Describes the type of output. This value should always be `lightning__objectType`. |

## Usage

In Winter '26 orgs and later, use [GenAiPlannerBundle](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-genaiplannerbundle.md) to retrieve actions that are created within a particular agent. To retrieve actions in the asset library, use GenAiFunction.

When deploying topic or action metadata to a Summer '25 (version 64.0) org, retrieve the metadata using Metadata API version 64.0, even if your source org is Winter '26 or later (version 65.0). For Winter `26 and later, use Metadata API version 65.0 and later.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

