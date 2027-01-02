---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33ea7a7375d1df93b29dbf3788d838370569fde21368fe63278eeba45ea8b85b
title: ApexResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects-general/tooling-api-objects-apexresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-apexresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d245f5b35f192b8bdd5efeb29f7dec10602372ce37df67d1e5195792f8e99c34
products:
  - Salesforce Platform
---

# ApexResult

A complex type that represents the result of Apex code executed as part of an ApexExecutionOverlayAction, returned in an ApexExecutionOverlayResult. Available from API version 28.0 or later.

## Fields

### apexError

- **Type**: string
- **Description**: The error text returned if the execution was unsuccessful.

### apexExecutionResult

- **Type**: ExecuteAnonymousResult
- **Description**: The structured result returned from a successful execution.

  ExecuteAnonymousResult includes the following fields:

  - `column`
  - `compileProblem`
  - `compiled`
  - `exceptionMessage`
  - `exceptionStackTrace`
  - `line`
  - `success`

  **note:** `ExecuteAnonymousResult` is outside the current execution context and does not provide access to variables in the heap.

## Usage

Overlay Apex on checkpoints to capture structured debugging information. If your SOQL query may return more than one record when dealing with complex types, select only one row. For example, you can use a LIMIT=1 clause in your SOQL query, or you can list rows for the user and have them select the row to inspect.
