---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10c08ea9395dc2cc953925dcc92ac74eb0747e5a7f810d498e51ed605c32f4cd
title: AssessmentQuestionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-assessmentquestionset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-assessmentquestionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed63fbaa13cb0c0389cadfabaa123db15056fc3892a18cff6f4bcc7ce66c68be
products:
  - Salesforce Platform
---

# AssessmentQuestionSet

Represents the container object for Assessment Questions.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AssessmentQuestionSet components have the suffix `.AssessmentQuestionSet` and are stored in the `AssessmentQuestionSets` folder.

## Version

Introduced in API version 55.0.

## Fields

### assessmentQuestionDeveloperNames

- **Type:** string[]
- **Required:** No
- **Description:** The developer names for the assessment question. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

The following is an example of an AssessmentQuestionSet component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AssessmentQuestionSet
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<developerName>QuestionSetDevName</developerName>
	<name>QuestionSetName</name>
	<assessmentQuestionDeveloperNames>QuestionDevName</assessmentQuestionDeveloperNames>
</AssessmentQuestionSet>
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
	<types>
		<members>*</members>
		<name>AssessmentQuestionSet</name>
	</types>
	<version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## Usage

Before you retrieve assessment question sets, we recommend that you review these considerations.

- When retrieving an assessment question set, if its fields contain values, then the XML definition must contain tags with those values.
- When retrieving an assessment question set, if that set is associated with multiple questions, then the XML definition must contain developer names of all the associated questions.

Before you deploy assessment question sets, we recommend that you review these considerations.

- When deploying an assessment question set, if an assessment question set with the same developer name doesn't exist in the target org, deploying creates one with that name.
- If an assessment question set with the same developer name exists in the target org, then deploying the question set updates the values of the other fields in the target org.
- If the questions associated with the assessment question set don't exist in the target org, deploying the assessment question set fails.
- If the questions associated with the assessment question set don’t exist in the target org but are available in the package, then deploying the assessment question sets inserts the questions in the correct order.

