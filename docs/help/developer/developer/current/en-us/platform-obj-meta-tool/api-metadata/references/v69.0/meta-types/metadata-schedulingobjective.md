---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2579e62369c4db98a0f4d97ea2adf1f3c5c779d0dc84b5f67c7c9fcd5db74c5
title: SchedulingObjective
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-schedulingobjective.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-schedulingobjective.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd1a5a63d2150c018b96003bc6046898fbb3eabd7176426d299befdf29919a03
products:
  - Salesforce Platform
---
# SchedulingObjective

Represents a scheduling objective in Workforce Engagement. Scheduling objectives define business goals that the scheduling tools consider when identifying agents for shifts.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`SchedulingObjective` components have the suffix `.SchedulingObjective` and are stored in the `SchedulingObjective` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

This type is available only if Workforce Engagement is enabled in your org. To view, create, edit, and delete records, the user requires the Workforce Engagement Planner permission set.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the component is protected (`true`) or not (`false`). The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the objective.

### schedulingCategory

- **Type:** SchedulingCategory (enumeration of type string)
- **Required:** Yes
- **Description:** Required. What the scheduling logic applies the objective to.
- **Possible values:**
  - **A** — Service Appointment
  - **B** — Shift

### schedulingObjectiveParameters

- **Type:** [SchedulingObjectiveParameter[]](#schedulingobjectiveparameter-type)
- **Required:** No
- **Description:** Parameters associated with a scheduling objective, such as the number of days before and after a shift that the logic considers when balancing assignments.

### schedulingObjectiveType

- **Type:** SchedulingObjectiveType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the type of objective.
- **Possible values:**
  - **AgentPreference** — In the UI, this value appears as Maximized Preferences.
  - **BalanceNonStandardShifts**
  - **BalanceShifts**

## SchedulingObjectiveParameter Type

Represents a parameter that’s associated with a scheduling objective.

### Fields

#### parameterKey

- **Type:** ObjectiveParameterKey (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The scheduling objective parameter key.
- **Possible values:**
  - **DaysAhead**
  - **DaysBack**

#### value

- **Type:** string
- **Required:** No
- **Description:** The scheduling objective parameter value.

## Declarative Metadata Sample Definition

The following is an example of a `SchedulingObjective` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SchedulingObjective xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Balance Shifts</masterLabel>
    <schedulingCategory>B</schedulingCategory>
    <schedulingObjectiveType>BalanceShifts</schedulingObjectiveType>
    <schedulingObjectiveParameters>
        <parameterKey>DaysAhead</parameterKey>
        <value>30</value>
    </schedulingObjectiveParameters>
</SchedulingObjective>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <name>SchedulingObjective</name>
	<members>Balance Shifts</members>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

