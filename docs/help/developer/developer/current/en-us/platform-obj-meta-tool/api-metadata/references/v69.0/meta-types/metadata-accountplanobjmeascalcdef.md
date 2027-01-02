---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb3a1f0b4ceb26e6c34aa2f277c31a3b59538f88f8137221de9c67d16d633319
title: AccountPlanObjMeasCalcDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountplanobjmeascalcdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountplanobjmeascalcdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aefc4f3b224a7621e10a9bdc1c031ce147e8e322a16f251ce32fb1938a08bac1
products:
  - Salesforce Platform
---

# AccountPlanObjMeasCalcDef

Represents the metadata associated with an account plan objective measure calculation definition. An account plan objective measure calculation definition contains a target object, rollup field, and logic for calculating the current value of a sales account plan objective measure.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountPlanObjMeasCalcDef components have the suffix `.accountPlanObjMeasCalcDef` and are stored in the `accountPlanObjMeasCalcDefs` folder.

## Version

Introduced in API version 63.0.

## Special Access Rules

To access AccountPlanObjMeasCalcDef components, enable account plans.

## Fields

### conditions

- **Type:** [AccountPlanObjMeasCalcCond[]](#accountplanobjmeascalccond-type)
- **Required:** No
- **Description:** The field and value combinations for filtering records to include in the calculation definition.

### description

- **Type:** string
- **Required:** No
- **Description:** A summary of the calculation definition that’s visible to users when they select the definition for an account plan objective measure.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### rollupType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### status

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### targetField

- **Type:** string
- **Required:** No
- **Description:** The field on `TargetObject` to use for calculating the account plan objective measure’s current value. Rollup fields on the Campaign, Case, Contact, or Opportunity object are supported.

### targetObject

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## AccountPlanObjMeasCalcCond Type

Represents a field and value combination for filtering records to include in the calculation of a sales account plan objective measure’s current value.

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### operation

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## Declarative Metadata Sample Definition

The following is an example of an AccountPlanObjMeasCalcDef component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountPlanObjMeasCalcDef xmlns="http://soap.sforce.com/2006/04/metadata">
	<conditions>
		<fieldName>StageName</fieldName>
		<operation>Equals</operation>
		<value>ClosedWon</value>
	</conditions>
	<description>Define sales revenue goals. Current Value will be 
		auto-calculated as the sum of your selected Opportunities 
		Amount with 'Closed Won' Stage.
	</description>
	<developerName>Opportunity_Revenue_Targets</developerName>
	<masterLabel>Opportunity Revenue Targets</masterLabel>
	<rollupType>Sum</rollupType>
	<status>Active</status>
	<targetField>Amount</targetField>
	<targetObject>Opportunity</targetObject>
</AccountPlanObjMeasCalcDef>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
     <types>
         <members>Opportunity_Revenue_Targets</members>
         <name>AccountPlanObjMeasCalcDef</name>
     </types>
     <version>63.0</version>
</Package>
```

