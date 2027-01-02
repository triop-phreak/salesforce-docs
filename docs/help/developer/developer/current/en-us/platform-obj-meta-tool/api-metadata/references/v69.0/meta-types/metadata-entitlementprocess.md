---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f0755be5c1e71c7d01cca29b26b0ed7f8251fab70882e89f230fcaee406e5b1
title: EntitlementProcess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-entitlementprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-entitlementprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cb5fded1fcbf5668edbf0f9959b74df87f22dd585b418a1c79770be2f0c06a3
products:
  - Salesforce Platform
---

# EntitlementProcess

Represents the settings for an entitlement process.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Entitlement process values are stored in files in the `entitlementProcesses` directory. Each file has the name of a process and the suffix `.entitlementProcess`. Each file contains one entitlement process or, if entitlement versioning is enabled, one version of an entitlement process.

The name of the file is the name of the entitlement process with the version appended to the end, if applicable (for example, an entitlement process named “gold_support” can have the file name “gold_support_v2.entitlementProcess”). This file name corresponds to the `slaProcess.NameNorm` field exposed through SOAP API. This file name is distinct from the `name` field, which represents what displays in the user interface and, if versioning is enabled, can be shared among multiple versions of the same entitlement process. The `slaProcess.NameNorm` field contains the lowercase version of the `name` field shown in the user interface.

## Version

Entitlement processes are available in API version 27.0 and later.

## Fields

### active

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the entitlement process is active (`true`) or not (`false`).

### businessHours

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The business hours that apply to the entitlement process.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the entitlement process.

### entitlementRules

- **Type:** [EntitlementRule[]](#entitlementrule-type)
- **Required:** No

### entryStartDateField

- **Type:** string
- **Required:** No
- **Description:** For milestone processes on which a case enters the process based on a custom date/time field on the case, specifies which date and time are used. Valid values are:

- SlaStartDate (entitlement process start date)
- CreatedDate (date case was opened)
- ClosedDate (date case was closed)
- LastModifiedDate (date case was last modified)
- StopStartDate (date case was stopped)

### exitCriteriaBooleanFilter

- **Type:** string
- **Required:** No
- **Description:** For milestone processes on which a case exits the process when custom criteria are met, and for which filter logic is added, specifies that logic.

### exitCriteriaFilterItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** For milestone processes on which a case exits the process when custom criteria are met, specifies those criteria.

### exitCriteriaFormula

- **Type:** string
- **Required:** No
- **Description:** For milestone processes on which a case exits the process when a custom formula evaluates to true, specifies that formula.

### isRecordTypeApplied

- **Type:** boolean
- **Required:** No

### isVersionDefault

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 28.0
- **Description:** Indicates whether the entitlement process is the default version (`true`) or not (`false`).

### milestones

- **Type:** [EntitlementProcessMilestoneItem[]](#entitlementprocessmilestoneitem-type)
- **Required:** No
- **Description:** Represents a milestone on the entitlement process.

### name

- **Type:** string
- **Required:** No
- **Description:** The name of the entitlement process as it displays in the user interface.

### recordType

- **Type:** string
- **Required:** No

### SObjectType

- **Type:** string
- **Required:** No
- **Description:** Indicates the type of record that the entitlement process can run on.

### versionMaster

- **Type:** string
- **Required:** No
- **Introduced:** API version 28.0
- **Description:** Identifies the sequence of versions to which this entitlement process belongs. This field’s contents can be any value as long as it’s identical among all versions of the entitlement process.

### versionNotes

- **Type:** string
- **Required:** No
- **Introduced:** API version 28.0
- **Description:** The description of the entitlement process version.

### versionNumber

- **Type:** int
- **Required:** No
- **Introduced:** API version 28.0
- **Description:** The version number of the entitlement process. Must be 1 or greater.

## EntitlementProcessMilestoneItem Type

Represents a milestone item on an entitlement process.

### Fields

#### agreementType

- **Type:** string
- **Required:** No

#### businessHours

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The business hours that apply to the milestone.

#### criteriaBooleanFilter

- **Type:** string
- **Required:** No
- **Description:** For milestones that apply only when criteria are met and for which filter logic is added, specifies that logic.

#### isAgentic

- **Type:** boolean
- **Required:** No

#### isDisplayedOnLinkedEntity

- **Type:** boolean
- **Required:** No

#### milestoneCompletionCriteria

- **Type:** [MilestoneCompletionCriteria](#milestonecompletioncriteria-type)
- **Required:** No
- **Description:** The criteria to be met for the milestone to be marked complete.

#### milestoneCriteriaFilterItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No
- **Description:** For milestones that apply only when criteria are met, specifies those criteria.

#### milestoneCriteriaFormula

- **Type:** string
- **Required:** No
- **Description:** For milestones that apply only when a formula evaluates to true, specifies that formula.

#### milestoneName

- **Type:** string
- **Required:** No
- **Description:** The name of the milestone.

#### milestonePauseCriteria

- **Type:** [MilestonePauseCriteria](#milestonepausecriteria-type)
- **Required:** No

#### minutesCustomClass

- **Type:** string
- **Required:** No
- **Introduced:** API version 30.0
- **Description:** The name of the Apex class that is used to calculate the trigger time.

#### minutesToComplete

- **Type:** int
- **Required:** No
- **Description:** The number of minutes from when the case enters the entitlement process that the milestone occurs.

#### successActions

- **Type:** [WorkflowActionReference[]](./metadata-workflow.md#workflowactionreference-type)
- **Required:** No
- **Description:** The actions triggered when the milestone is completed.

#### timeTriggers

- **Type:** [EntitlementProcessMilestoneTimeTrigger[]](#entitlementprocessmilestonetimetrigger-type)
- **Required:** No
- **Description:** The time triggers on an entitlement process milestone.

#### useCriteriaStartTime

- **Type:** boolean
- **Required:** No
- **Description:** When the milestone starts: when the milestone criteria are met (true) or when the case enters the entitlement process (false).

## EntitlementProcessMilestoneTimeTrigger Type

Represents the time trigger on an entitlement process milestone.

### Fields

#### actions

- **Type:** [WorkflowActionReference[]](./metadata-workflow.md#workflowactionreference-type)
- **Required:** No
- **Description:** The actions to take when the time trigger is reached, if, at that time, the milestone isn’t completed.

#### timeLength

- **Type:** int
- **Required:** No
- **Description:** The length of time between the time trigger activation and the milestone target completion date. This length of time can be a negative or positive value. Negative values indicate that the target completion date hasn’t yet arrived and correspond to warning time triggers. Positive values indicate that the target completion date has passed and correspond to violation time triggers.

#### workflowTimeTriggerUnit

- **Type:** MilestoneTimeUnits (enumeration of type string)
- **Required:** Yes
- **Description:** Specifies the type of unit used to determine when a workflow is triggered.
- **Possible values:**
  - **Minutes**
  - **Hours**
  - **Days**

## EntitlementRule Type

### Fields

#### criteriaBooleanFilter

- **Type:** string
- **Required:** No

#### criteriaFilterItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No

#### entitlementName

- **Type:** string
- **Required:** No

#### order

- **Type:** int
- **Required:** No

## MilestoneCompletionCriteria Type

### Fields

#### criteriaBooleanFilter

- **Type:** string
- **Required:** No

#### criteriaObjectName

- **Type:** string
- **Required:** No

#### criteriaObjectType

- **Type:** string
- **Required:** No

#### milestoneCriteriaFilterItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No

#### milestoneCriteriaFormula

- **Type:** string
- **Required:** No

## MilestonePauseCriteria Type

### Fields

#### criteriaBooleanFilter

- **Type:** string
- **Required:** No

#### milestoneCriteriaFilterItems

- **Type:** [FilterItem[]](./metadata-customfield.md#filteritem-type)
- **Required:** No

#### milestoneCriteriaFormula

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition

Here’s a sample entitlement process.

```
<?xml version="1.0" encoding="UTF-8"?>
<EntitlementProcess xmlns="http://soap.sforce.com/2006/04/metadata">
    <active>true</active>
    <description>eppersone</description>
    <entryStartDateField>SlaStartDate</entryStartDateField>
    <exitCriteriaBooleanFilter>1 OR 2</exitCriteriaBooleanFilter>
    <exitCriteriaFilterItems>
        <field>Case.IsClosed</field>
        <operation>equals</operation>
        <value>true</value>
    </exitCriteriaFilterItems>
    <exitCriteriaFilterItems>
        <field>Case.Description</field>
        <operation>startsWith</operation>
        <value>foo</value>
    </exitCriteriaFilterItems>
    <milestones>
        <milestoneName>m1</milestoneName>
        <minutesToComplete>1</minutesToComplete>
        <successActions>
            <name>emailBob</name>
            <type>Alert</type>
        </successActions>
        <timeTriggers>
            <actions>
                <name>emailAlice</name>
                <type>Alert</type>
            </actions>
            <actions>
                <name>setEscalateToTrue</name>
                <type>FieldUpdate</type>
            </actions>
            <timeLength>1</timeLength>
            <workflowTimeTriggerUnit>Minutes</workflowTimeTriggerUnit>
        </timeTriggers>
        <timeTriggers>
            <actions>
                <name>setStopToTrue</name>
                <type>FieldUpdate</type>
            </actions>
            <timeLength>2</timeLength>
            <workflowTimeTriggerUnit>Minutes</workflowTimeTriggerUnit>
        </timeTriggers>
        <useCriteriaStartTime>false</useCriteriaStartTime>
    </milestones>
    <milestones>
        <milestoneCriteriaFilterItems>
            <field>Case.Priority</field>
            <operation>equals</operation>
            <value>High</value>
        </milestoneCriteriaFilterItems>
        <milestoneName>m2</milestoneName>
        <minutesToComplete>120</minutesToComplete>
        <useCriteriaStartTime>true</useCriteriaStartTime>
        <successActions>
            <name>emailBob</name>
            <type>Alert</type>
        </successActions>
    </milestones>
</EntitlementProcess>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

