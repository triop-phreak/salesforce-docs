---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8d6826ccaac29d87940e8c37ba2730792c0d7d12611ef6acce3be2271034e64
title: FlowTestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-flowtestresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowtestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abae242c3b39c100806fda6308a48d5222332b8b950497b1ec88c0a4e4a7a6c2
products:
  - Salesforce Platform
---
# FlowTestResult

Represents the results for a flow test associated with a flow version.

## Version

Introduced in API version 55.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- To view test run details, you must have the View All Data user permission. You can view flow tests and test results without the View All Data permission.

## Fields

### Error

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** The run-time error from the last test scenario run, if one occurred.

### FailedAssertions

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** The failed assertions from the last test scenario run.

### FlowDefinitionViewId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the flow definition associated with the flow test result.

This is a relationship field.

### FlowTestViewId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the flow test associated with the flow test result.

This is a relationship field.

### FlowVersionNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version number for the flow.

### FlowVersionViewId

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The ID of the flow version associated with the flow test result.

This is a relationship field.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the flow test result.

### Result

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies the flow test result.
- **Possible values:**
  - **Error** — Error
  - **Fail** — Fail
  - **Pass** — Pass
  - **Skip** — Skip — The test run was skipped because the test doesn’t exist for that flow version. This value appears only when you trigger tests by using Salesforce CLI. This value is available in API version 66.0 and later.

### TestEndDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the flow test ended.

### TestStartDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the flow test started.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FlowTestResultShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

