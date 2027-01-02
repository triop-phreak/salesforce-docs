---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7969df1735bbee4ccfe4bba4195b1be0affeba77f6b9fad192d96d3b6c272fb7
title: SchedulingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-schedulingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-schedulingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20609ed4d02844dff466ba9f9ed9e90c123e0db7c4f3bdcdbf9464b731729189
products:
  - Salesforce Platform
---
# SchedulingRule

Represents a scheduling rule in Workforce Engagement Management. Scheduling rules determine when agents are assigned to shifts.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`SchedulingRule` components have the suffix `.schedulingRule` and are stored in the `SchedulingRules` folder.

## Version

Introduced in API version 53.0.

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
- **Description:** Required. The name of the rule.

### schedulingCategory

- **Type:** SchedulingCategory (enumeration of type string)
- **Required:** Yes
- **Description:** Required. What the scheduling logic applies the rule to.
- **Possible values:**
  - **A** — Service Appointment
  - **B** — Shift

### schedulingRuleParameters

- **Type:** [SchedulingRuleParameter[]](#schedulingruleparameter-type)
- **Required:** No
- **Description:** Parameters associated with a scheduling rule, such as work limits.

### schedulingRuleType

- **Type:** SchedulingRuleType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 56.0
- **Description:** Required. Specifies the type of rule.
- **Possible values:**
  - **A** — Active Resources
  - **B** — Match Skills
  - **C** — Availability
  - **M** — Match Territory
  - **Q** — Match Queue
  - **RestTimeMinutes** — Rest Time in Minutes. Available in API version 56.0 and later.
  - **W** — Work Limit
  - **LimitNonstandardShifts** — Specifies a rule type that limits how many non-standard shifts can be assigned to each agent. Available in API version 54.0 and later.

## SchedulingRuleParameter Type

Represents a scheduling rule parameter, such as a work limit, that’s associated with a scheduling rule.

### Fields

#### schedulingParameterKey

- **Type:** SchedulingParameterKey (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 56.0
- **Description:** Required. The scheduling rule parameter key.
- **Possible values:**
  - **C** — Constraint Field Name
  - **L** — Limit Type
  - **R** — Resolution
  - **T** — Time Resolution
  - **W** — Work Unit
  - **ConsiderAbsence** — Consider resource absences when evaluating availability. Available in API version 56.0 and later.
  - **ConsiderSTM** — Consider service territory membership, which defines working hours, when evaluating availability. Available in API version 56.0 and later.

#### value

- **Type:** string
- **Required:** No
- **Description:** The scheduling rule parameter value.

## Declarative Metadata Sample Definition

The following is an example of a `SchedulingRule` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SchedulingRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>Max Shifts Per Week</masterLabel>
    <schedulingCategory>B</schedulingCategory>
    <schedulingRuleParameters>
        <schedulingParameterKey>C</schedulingParameterKey>
        <value>MaxShiftsPerWeek</value>
    </schedulingRuleParameters>
    <schedulingRuleParameters>
        <schedulingParameterKey>W</schedulingParameterKey>
        <value>Shifts</value>
    </schedulingRuleParameters>
    <schedulingRuleParameters>
        <schedulingParameterKey>R</schedulingParameterKey>
        <value>Week</value>
    </schedulingRuleParameters>
    <schedulingRuleParameters>
        <schedulingParameterKey>L</schedulingParameterKey>
        <value>Max</value>
    </schedulingRuleParameters>
    <schedulingRuleType>W</schedulingRuleType>
</SchedulingRule>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <name>SchedulingRule</name>
	<members>MaxShiftsPerWeek</members>
    </types>
    <version>53.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

