---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c1f0701f78d5f26b498c33d03977d95cd9ffe857911a94eb9cf30aa7b7749d4
title: ActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-actionplantemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 469e9b8273ed9ed71593e88ebc89e8f4f41fe2181c150d4b93713d6d90cbe6ff
products:
  - Salesforce Platform
---

# ActionPlanTemplate

Represents the instance of an action plan template.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActionPlanTemplate components have the suffix `.apt` and are stored in the `actionPlanTemplates` folder.

## Version

Action Plan Template components are available in API version 47.0 and later.

## Special Access Rules

To create or access action plan templates, you must have the Customize Application permission and the IndustriesActionPlans license.

## Fields

### actionPlanTemplateItem

- **Type:** [ActionPlanTemplateItem[]](#actionplantemplateitem-type)
- **Required:** No
- **Description:** The instance of an item on an action plan template version.

### actionPlanTemplateItemDependencies

- **Type:** [ActionPlanTemplateItemDependency[]](#actionplantemplateitemdependency-type)
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Defines the dependencies between action plan template items.

### actionPlanType

- **Type:** ActionPlanTemplateType (enumeration of type string)
- **Required:** No
- **Description:** Type of the action plan template.

Available in API version 63.0 and later.
- **Possible values:**
  - **Industries**
  - **Retail**
  - **ITSM** — Available in API version 65.0 and later.
  - **PrvdEngmtCompliance**
  - **KAM**

### category

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Category for this action plan template.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the action plan template.

### estimatedCompletionDays

- **Type:** int
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Estimated number of days required to complete the action plan.

### fileBasedTemplatePath

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** File path for a file-based action plan template.

### isAdHocItemCreationEnabled

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 59.0
- **Description:** Required. Indicates whether ad hoc item creation is enabled for this action plan template (`true`) or not (`false`).

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the action plan template.

### sourceType

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Source type of the action plan template.

### status

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Status of the action plan template.

### subcategory

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Subcategory for this action plan template.

### targetEntityType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The parent object this action plan template relates to. Supported parent objects are Account, BusinessMilestone, Campaign, Case, Claim, Contact, Contract, InsurancePolicy, InsurancePolicyCoverage, Lead, Opportunity, PersonLifeEvent, and Visit and custom objects with activities enabled.

### uniqueName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique identifier for this action plan template record.

## ActionPlanTemplateItem Type

Represents the instance of an item on an action plan template version.

### Fields

#### actionPlanTemplateItemValue

- **Type:** [ActionPlanTemplateItemValue[]](#actionplantemplateitemvalue-type)
- **Required:** No
- **Description:** The value associated with the action plan template item.

#### displayOrder

- **Type:** int
- **Required:** No
- **Description:** The order in which this item is displayed within the action plan template version.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the task created from this template item is required.

#### itemEntityType

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 48.0
- **Description:** Required. The name of the field on the action plan template item that this value is for.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the action plan template item.

#### uniqueName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique identifier for this action plan template item record.

## ActionPlanTemplateItemDependency Type

Represents a dependency between action plan template items, defining the sequential relationship and creation timing of items.

### Version

Introduced in API version 59.0.

### Fields

#### creationType

- **Type:** string
- **Required:** Yes
- **Description:** Required. Defines how the dependent item is created in the action plan.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the dependency relationship.

#### previousTemplateItem

- **Type:** [ActionPlanTemplateItem](#actionplantemplateitem-type)
- **Required:** Yes
- **Description:** Required. Reference to the prerequisite template item that must be completed before the dependent item begins.

#### templateItem

- **Type:** [ActionPlanTemplateItem](#actionplantemplateitem-type)
- **Required:** Yes
- **Description:** Required. Reference to the dependent template item that relies on the completion of the previous item.

## ActionPlanTemplateItemValue Type

Represents the value associated with an action plan template item.

### Fields

#### itemEntityType

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 48.0
- **Description:** Required. The name of the field on the action plan template item that this value is for.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the action plan template item value.

#### valueFormula

- **Type:** string
- **Required:** No
- **Description:** The formula for this action plan template item.

#### valueLiteral

- **Type:** string
- **Required:** No
- **Description:** The value for this action plan template item.

## Declarative Metadata Sample Definition

The following is an example of an ActionPlanTemplate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ActionPlanTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionPlanTemplateItem>
        <actionPlanTemplateItemValue>
            <name>Subject</name>
            <valueLiteral>APT 01 Account Packaging APTI 01</valueLiteral>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <actionPlanTemplateItemValue>
            <name>Priority</name>
            <valueLiteral>Normal</valueLiteral>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <actionPlanTemplateItemValue>
            <name>ActivityDate</name>
            <valueFormula>StartDate + 10</valueFormula>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <displayOrder>1</displayOrder>
        <isRequired>true</isRequired>
        <itemEntityType>Task</itemEntityType>
        <name>APT 01 Account Packaging APTI 01</name>
        <uniqueName>APT_01_Account_Packaging_APTI_01_2827f387_9dbc_11e9_920a_e95716848ddd</uniqueName>
    </actionPlanTemplateItem>
    <actionPlanTemplateItem>
        <actionPlanTemplateItemValue>
            <name>Subject</name>
            <valueLiteral>APT 01 Account Packaging APTI 02</valueLiteral>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <actionPlanTemplateItemValue>
            <name>Priority</name>
            <valueLiteral>Normal</valueLiteral>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <actionPlanTemplateItemValue>
            <name>ActivityDate</name>
            <valueFormula>StartDate + 10</valueFormula>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <displayOrder>1</displayOrder>
        <isRequired>true</isRequired>
        <itemEntityType>Task</itemEntityType>
        <name>APT 01 Account Packaging APTI 02</name>
        <uniqueName>APT_01_Account_Packaging_APTI_02_3430da7b_9dbc_11e9_920a_b5d3292906c3</uniqueName>
    </actionPlanTemplateItem>
    <actionPlanTemplateItem>
        <actionPlanTemplateItemValue>
            <name>Subject</name>
            <valueLiteral>APT 01 Account Packaging APTI 03</valueLiteral>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <actionPlanTemplateItemValue>
            <name>Priority</name>
            <valueLiteral>Normal</valueLiteral>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <actionPlanTemplateItemValue>
            <name>ActivityDate</name>
            <valueFormula>StartDate + 10</valueFormula>
            <itemEntityType>Task</itemEntityType>
        </actionPlanTemplateItemValue>
        <displayOrder>1</displayOrder>
        <isRequired>true</isRequired>
        <itemEntityType>Task</itemEntityType>
        <name>APT 01 Account Packaging APTI 03</name>
        <uniqueName>APT_01_Account_Packaging_APTI_03_2d0363d9_9dbc_11e9_920a_219a003f176d</uniqueName>
    </actionPlanTemplateItem>
    <actionPlanTemplateItemDependencies>
        <name>APT Task Dependency</name>
        <creationType>OnPreviousItemCompleted</creationType>
        <previousTemplateItem>
            <actionPlanTemplateItemValue>
                <name>Subject</name>
                    <valueLiteral>APT 01 Account Packaging APTI 01</valueLiteral>
                    <itemEntityType>Task</itemEntityType>
                </actionPlanTemplateItemValue>
                <actionPlanTemplateItemValue>
                    <name>Priority</name>
                    <valueLiteral>Normal</valueLiteral>
                    <itemEntityType>Task</itemEntityType>
                </actionPlanTemplateItemValue>
                <actionPlanTemplateItemValue>
                    <name>ActivityDate</name>
                    <valueFormula>StartDate + 10</valueFormula>
                    <itemEntityType>Task</itemEntityType>
            </actionPlanTemplateItemValue>
            <displayOrder>1</displayOrder>
            <isRequired>true</isRequired>
            <itemEntityType>Task</itemEntityType>
            <name>APT 01 Account Packaging APTI 01</name>
            <uniqueName>APT_01_Account_Packaging_APTI_01_2827f387_9dbc_11e9_920a_e95716848ddd</uniqueName>
        </previousTemplateItem>
        <templateItem>
            <actionPlanTemplateItemValue>
            <name>Subject</name>
            <valueLiteral>APT 01 Account Packaging APTI 02</valueLiteral>
            <itemEntityType>Task</itemEntityType>
            </actionPlanTemplateItemValue>
            <actionPlanTemplateItemValue>
                <name>Priority</name>
                <valueLiteral>Normal</valueLiteral>
                <itemEntityType>Task</itemEntityType>
            </actionPlanTemplateItemValue>
            <actionPlanTemplateItemValue>
                <name>ActivityDate</name>
                <valueFormula>StartDate + 10</valueFormula>
                <itemEntityType>Task</itemEntityType>
            </actionPlanTemplateItemValue>
            <displayOrder>1</displayOrder>
            <isRequired>true</isRequired>
            <itemEntityType>Task</itemEntityType>
            <name>APT 01 Account Packaging APTI 02</name>
            <uniqueName>APT_01_Account_Packaging_APTI_02_3430da7b_9dbc_11e9_920a_b5d3292906c3</uniqueName>
        </templateItem>
    </actionPlanTemplateItemDependencies>
    <description>APT 01 Account Packaging Description</description>
    <name>APT 01 Account Packaging</name>
    <targetEntityType>Account</targetEntityType>
    <actionPlanType>Industries</actionPlanType>
    <uniqueName>APT_01_Account_Packaging_0c9e8b15_9dbc_11e9_920a_8d6ecf990219</uniqueName>
    <isAdHocItemCreationEnabled>false</isAdHocItemCreationEnabled>
    <category>Onboarding</category>
    <subcategory>OnBoarding Product</subcategory>
    <estimatedCompletionDays>4</estimatedCompletionDays>
    <sourceType>Migrated From SandBox</sourceType>
    <fileBasedTemplatePath>Action Plan Template</fileBasedTemplatePath>
    <status>Draft</status>
</ActionPlanTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ActionPlanTemplate</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

