---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f27ed344fe7b9cc2af9f19851fa929de46271cf5a01fdbd56cd62145e17f89e0
title: FlowElementTestCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-flowelementtestcoverage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowelementtestcoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74b0f65c9cc92efeaf4947d1b355321e3ce212c13b71b3fc5fdf28a9f7913ed6
products:
  - Salesforce Platform
---

# FlowElementTestCoverage

Represents a flow element that was executed by a given Apex test method.

## Version

Introduced in API version 44.0.

## Supported SOAP API Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `Query`

## Fields

### ElementName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The unique name of the flow element that’s executed by the test method.

### ElementType

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### FlowTestCoverageId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the parent FlowTestCoverage record.
- **Relationship name:** FlowTestCoverage
- **Relationship type:** masterdetail
- **Refers to:** [FlowTestCoverage](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-flowtestcoverage.html)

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
- **Properties:** Filter, Group, Sort, Update
- **Description:** The ID of the flow version that’s executed by the test method.
- **Relationship name:** FlowVersion
- **Relationship type:** relationship
- **Refers to:** InteractionDefinitionVersion

### Path

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### Position

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

## Usage

FlowElementTestCoverage records are deleted when changes are saved to the associated flow version.

**tip:** A flow version corresponds to a process built in Process Builder or a flow built in Flow Builder. When you create a process, Salesforce names each element for you. To understand which criteria node or action corresponds with an element name, see [Troubleshoot Processes with Apex Debug Logs](https://help.salesforce.com/articleView?id=process_troubleshoot_debuglogs.htm).

## Sample Queries

Get the executed elements that were executed by any test

```
SELECT Id, Elementname, FlowTestCoverageId 
FROM FlowElementTestCoverage 
WHERE FlowVersionId='301RM0000004GiK'
```

Get the number of elements that were executed by any test

```
SELECT count_distinct(ElementName) 
FROM FlowElementTestCoverage 
WHERE FlowVersionId='301RM0000004GiK'
```

Get the names of the elements that were executed by any test

```
SELECT ElementName, count(Id) 
FROM FlowElementTestCoverage 
WHERE FlowVersionId='301RM0000004GiK' 
GROUP BY ElementName
```

