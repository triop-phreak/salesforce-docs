---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbd754c1763df33832f048c108b108fca87ea8803dad1944c42161e28ff0a24b
title: AssessmentQuestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-assessmentquestion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-assessmentquestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c9d1ea3e03da53da8acb9dd54cd6f7fc4b8f6801f1542f92952f3dfdf864b8
products:
  - Salesforce Platform
---

# AssessmentQuestion

Represents the container object that stores the questions required for an assessment.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AssessmentQuestion components have the suffix `.AssessmentQuestion` and are stored in the `AssessmentQuestions` folder.

## Version

Introduced in API version 55.0.

## Fields

### assessmentQuestionVersion

- **Type:** [AssessmentQuestionVersion](#assessmentquestionversion-type)
- **Required:** No
- **Description:** The object that stores the question versions for the assessment questions.

### dataType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### disclosureDefinitionVer

- **Type:** string
- **Required:** No

### displayTextCategory

- **Type:** string
- **Required:** No
- **Description:** Specifies the category of the display text when the data type is Text Block.

### formulaResponseDataType

- **Type:** string
- **Required:** No
- **Description:** Specifies the data type of the question response calculated by a formula.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### questionCategory

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### relatedQuestion

- **Type:** string
- **Required:** No
- **Description:** Specifies the related question. Used to define a question hierarchy.

## AssessmentQuestionVersion Type

Stores the question versions for the assessment questions.

### Fields

#### additionalInformation

- **Type:** string
- **Required:** No
- **Description:** The additional details for a UI element, such as the disclosure text.

#### assessmentQuestionVersionChoices

- **Type:** [AssessmentQuestionVersionChoice[]](#assessmentquestionversionchoice-type)
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** The description for the assessment question. This text isn’t rendered on the assessment.

#### guidanceInformation

- **Type:** string
- **Required:** No
- **Description:** The guidance for the assessment question.

#### helpText

- **Type:** string
- **Required:** No
- **Description:** The text that's added as an info bubble in the UI element related to the assessment question.

#### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### optionSourceResponseValue

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the response value source for an assessment question is configured as custom (`true`) or sObject in the OmniStudio designer (`false`).

#### questionText

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### responseValues

- **Type:** string
- **Required:** No
- **Description:** Holds the values to be defined in the picklist, multiselect picklist, or radio buttons.

#### status

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### versionNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

## AssessmentQuestionVersionChoice Type

### Fields

#### choiceDescription

- **Type:** string
- **Required:** Yes

#### choiceScore

- **Type:** double
- **Required:** Yes

#### displayOrder

- **Type:** int
- **Required:** No

#### icon

- **Type:** string
- **Required:** No

#### key

- **Type:** string
- **Required:** Yes

#### name

- **Type:** string
- **Required:** Yes

## Declarative Metadata Sample Definition

The following is an example of an AssessmentQuestion component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AssessmentQuestion
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<assessmentQuestionVersion>
		<additionalInformation>ParentQuestionDevName AI</additionalInformation>
		<description>ParentQuestionDevName Desc</description>
		<helpText>ParentQuestionDevName HT</helpText>
		<isActive>true</isActive>
		<name>ParentQuestionDevName</name>
		<optionSourceResponseValue>true</optionSourceResponseValue>
		<questionText>ParentQuestionDevName Text</questionText>
		<status>Active</status>
		<versionNumber>1</versionNumber>
	</assessmentQuestionVersion>
	<dataType>DateTime</dataType>
	<developerName>ParentQuestionDevName</developerName>
	<name>ParentQuestionDevName</name>
	<questionCategory>Demographic</questionCategory>
</AssessmentQuestion>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>AssessmentQuestion</name>
	</types>
	<version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## Usage

Before you retrieve assessment questions, we recommend that you review these considerations.

- When you retrieve an assessment question, you also get the related assessment question version with the status Active..
 > **Note:** If an active assessment question version doesn’t exist for the assessment question, then the latest assessment question version with Status as Draft is retrieved.
- The value for the `<status>` tag in the XML definition must match the status of the related assessment question version.
- If an assessment question has a related assessment question (parent question), the XML definition must include the developer name of the related assessment question.
- If the fields of an assessment question contain values, the XML definition must contain tags with those values when retrieving it.

Before you deploy assessment questions, we recommend that you review these considerations.

- If the Related Question isn’t available in the target org, deploying the assessment question fails.
- If an assessment question with the same developer name exists in the target org, deploying the assessment question updates the values of the other fields in the target org.
- If the `<versionNumber>` tag is present in the XML definition of an assessment question, deploying creates a version for that question in the target org.
- If the Related Questions aren’t available in target org but available in the package, then deploying the questions inserts the Related Questions in the correct order.
- If the assessment questions are associated with flows of type Discovery Framework Data Capture Flow, then deploy the assessment questions first. After deploying the assessment questions, deploy the flows.

