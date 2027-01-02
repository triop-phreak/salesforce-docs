---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28ff35808a49096341230da67e6db1a9f30b5e1aeb111d12e6ce78c9dbb43380
title: BusinessProcessGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-businessprocessgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocessgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93bacbb154f8714a04f263d12869f46913b1e8730a8b045b3354ed1791009876
products:
  - Salesforce Platform
---

# BusinessProcessGroup

Represents the surveys used to track customers’ experiences across different stages in their lifecycle.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BusinessProcessGroup components have the suffix `.businessProcessGroup` and are stored in the `businessProcessGroups` folder.

## Version

Introduced in API version 49.0.

## Special Access Rules

This metadata type is available in orgs with Surveys enabled with the Customer Lifecycle Designer license.

## Fields

### businessProcessDefinitions

- **Type:** [BusinessProcessDefinition[]](#businessprocessdefinition-type)
- **Required:** No
- **Description:** A list that defines stages in a customer lifecycle map.

### customerSatisfactionMetric

- **Type:** SurveyQuestionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Types of questions that can be associated with stages in a customer lifecycle map.
- **Possible values:**
  - **Attachment**
  - **Boolean**
  - **CSAT**
  - **Currency**
  - **Date**
  - **DateTime**
  - **FreeText**
  - **Image**
  - **NPS**
  - **Matrix**
  - **MultiChoice**
  - **MultiSelectPicklist**
  - **Number**
  - **Picklist**
  - **Rating**
  - **ShortText**
  - **Slider**
  - **StackRank**
  - **Toggle**

### description

- **Type:** string
- **Required:** No
- **Description:** A description of the customer lifecycle map.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the customer lifecycle map.

## BusinessProcessDefinition Type

### Fields

#### businessProcessFeedbacks

- **Type:** [BusinessProcessFeedback[]](#businessprocessfeedback-type)
- **Required:** No
- **Description:** A list of stages in a customer lifecycle map.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of a stage in the customer lifecycle map.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of a stage in the customer lifecycle map.

Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of a stage in the customer lifecycle map.

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. The position of a stage in the customer lifecycle map.

## BusinessProcessFeedback Type

### Fields

#### actionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the survey used to collect feedback

#### actionParam

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the survey question used to collect feedback.

#### actionType

- **Type:** ExpFeedbackCollType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The mode of feedback collection.
- **Possible values:**
  - **PHONE_CALL**
  - **SURVEY**

## Declarative Metadata Sample Definition

The following is an example of a BusinessProcessGroup component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BusinessProcessGroup xmlns="http://soap.sforce.com/2006/04/metadata">
    <businessProcessDefinitions>
        <developerName>Customer_Onboarding</developerName>
        <masterLabel>Customer Onboarding</masterLabel>
        <description>A stage in a customer's lifecycle.</description>
        <sequenceNumber>0</sequenceNumber>
        <businessProcessFeedbacks>
            <actionType>Survey</actionType>
            <actionName>New Customer CSAT</actionName>
            <actionParam>How would you rate our service?</actionParam>
        </businessProcessFeedbacks>
    </businessProcessDefinitions>
    <customerSatisfactionMetric>NPS</customerSatisfactionMetric>
    <masterLabel>Customer Lifecycle</masterLabel>
    <description>This map tracks the feedback provided by customers' at different stages during their lifecycle.</description>
</BusinessProcessGroup>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>policyholder</members>
        <name>BusinessProcessGroup</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

