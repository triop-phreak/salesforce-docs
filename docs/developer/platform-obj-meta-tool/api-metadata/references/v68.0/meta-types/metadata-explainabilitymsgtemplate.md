---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49361057c56088585385381dc8affa1b43cc1016ea3f9c1154a7c60d10387562
title: ExplainabilityMsgTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-explainabilitymsgtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-explainabilitymsgtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e75ee4b118d3a8931bdca36eae345121c932431316001347b94550a7ad94eeb2
products:
  - Salesforce Platform
---
# ExplainabilityMsgTemplate

Represents information about the template that contains the decision explanation message for a specified expression set step type.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExplainabilityMsgTemplate components have the suffix `.explainabilityMsgTemplate` and are stored in the `ExplainabilityMsgTemplates` folder.

## Version

Introduced in API version 56.0.

## Fields

### evaluationResult

- **Type:** EvaluationResult (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of result for which the message template can be used. The step type for which the result is evaluated can be a condition, conditional group, or branch.
- **Possible values:**
  - **Failed**
  - **Passed**
  - **NoResult**

### expressionSetStepType

- **Type:** ExpressionSetStepType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The step type in an expression set that uses the explainability message template.
- **Possible values:**
  - **Aggregation**
  - **Branch**
  - **BusinessElement**
  - **Calculation**
  - **Condition**
  - **DecisionTableLookup**
  - **ListEnabledGroup**
  - **ListFilter**
  - **MatrixLookup**
  - **ReferenceProcedure**

### expsSetProcessType

- **Type:** ExpsSetProcessType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of industry that’s using the expression set.
- **Possible values:**
  - **Bre**
  - **GpaCalculation**
  - **InsuranceClaimProcessing** — Available in API version 65.0 and later.
  - **ItServiceManagement** — Available in API version 65.0 and later.
  - **PlanCostCalculation**
  - **RatingDiscovery**
  - **StudentInformationSystem** — Available in API version 65.0 and later.
  - **StudentSuccess**

### isDefault

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the decision explainer template for a specified step type is default (true) or not (false).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### message

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The message associated with the template for a specific expression set step type.

## ExpressionSetStepType Type

Type of a step in an expression set.

## ExpsSetProcessType Type

Process type of an expression set. The values you can use depend on the industry solution and the permission sets in the org.

## Declarative Metadata Sample Definition

The following is an example of an ExplainabilityMsgTemplate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExplainabilityMsgTemplate
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<evaluationResult>Passed</evaluationResult>
	<expressionSetStepType>Condition</expressionSetStepType>
	<expsSetProcessType>ProductQualification</expsSetProcessType>
	<isDefault>false</isDefault>
	<masterLabel>ML EMT testDM</masterLabel>
	<message>EMT Testing</message>
</ExplainabilityMsgTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>ExplainabilityMsgTemplate</name>
	</types>
	<version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

