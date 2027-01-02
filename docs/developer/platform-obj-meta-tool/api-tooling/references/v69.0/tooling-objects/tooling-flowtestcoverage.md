---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf8c092151b9af01c5840bab4082df0f71d14a0bc43c4a327380ef63749e7599
title: FlowTestCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-flowtestcoverage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowtestcoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1839704b203d0af8646a55cafe774ebf430d7047dd20f4ef1a5192c0dbcbaf7b
products:
  - Salesforce Platform
---

# FlowTestCoverage

Represents test coverage for a flow or process by a given Apex method.

## Version

Introduced in API version 44.0.

## Supported SOAP API Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `Query`

## Fields

### ApexTestClassId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Apex test class.
- **Relationship name:** ApexTestClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### FlowTestId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Relationship name:** FlowTest
- **Relationship type:** relationship
- **Refers to:** [FlowTest](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowtest.html)

### FlowVersionId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the flow version that was executed by the test method.
- **Relationship name:** FlowVersion
- **Relationship type:** masterdetail
- **Refers to:** InteractionDefinitionVersion

### IsStale

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### NumElementsCovered

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The number of elements that were executed by the test method.

### NumElementsNotCovered

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The number of elements that weren’t executed by the test method.

### TestMethodName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The name of the Apex method that executed the flow version.

## Usage

To deploy a process or autolaunched flow as active in production orgs, you must meet the flow test coverage requirement for your org. At least one Apex test must cover the flow test coverage percentage of the active processes and autolaunched flows. Flow test coverage requirements don’t apply to flows that have screens. FlowTestCoverage records are deleted when changes are saved to the associated flow version.

A flow version corresponds to a process built in Process Builder or a flow built in Flow Builder. For a process, Apex tests execute only the active version. For a flow, Apex tests execute the active version. When a flow has no active version, Apex tests execute the latest version.

**tip:** Make sure that **Deploy processes and flows as active** is enabled in your org’s process automation settings. Otherwise, when you deploy active flows and processes via change sets or Metadata API, they’re deployed as inactive.

To calculate your org’s flow test coverage, Salesforce divides the number of covered flows and processes by the sum of the number of active processes and active autolaunched flows.

## Sample Query

Get the names of all flows and processes that have test coverage.

```
SELECT FlowVersion.Definition.DeveloperName
FROM FlowTestCoverage
GROUP BY FlowVersion.Definition.DeveloperName
```

Get the names of all active autolaunched flows and processes that don’t have test coverage.

```
SELECT Definition.DeveloperName
FROM Flow
WHERE Status = 'Active'
      AND (ProcessType = 'AutolaunchedFlow' OR ProcessType = 'Workflow' OR ProcessType = 'CustomEvent' OR ProcessType = 'InvocableProcess')
      AND Id NOT IN (SELECT FlowVersionId FROM FlowTestCoverage)
```

Get overall test coverage for a flow version.

```
SELECT Id, ApexTestClassId, TestMethodName, FlowVersionId, NumElementsCovered, NumElementsNotCovered 
FROM FlowTestCoverage 
WHERE flowversionid='301RM0000004GiK'
```

