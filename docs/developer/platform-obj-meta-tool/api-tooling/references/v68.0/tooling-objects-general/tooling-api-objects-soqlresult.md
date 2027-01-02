---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f401650c307e75d9edc8b137acd532c9226133c66c2c2e41f7717eeb3420345c
title: SOQLResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-soqlresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-soqlresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c05721b3996a9293f485a77905a323e6ac37ba0a65f267a4be1ebb122efe33a2
products:
  - Salesforce Platform
---

# SOQLResult

A complex type that represents the result of a SOQL query in an ApexExecutionOverlayResult object. Available from API version 28.0 or later.

## Fields

### queryError

- **Type**: string
- **Description**: The error text returned if the execution was unsuccessful.

### queryMetadata

- **Type**: QueryResultMetadata
- **Description**: The structured result returned from a successful execution.

  QueryResultMetadata includes the following fields:

  - `columnMetadata`
  - `entityName`
  - `groupBy`
  - `idSelected`
  - `keyPrefix`

### queryResult

- **Type**: array of MapValue
- **Description**: MapValue contains an array of MapEntry, which contains the following fields:

  - `keyDisplayValue`
  - `value` (reference to StateValue)

## Usage

Overlay SOQL on checkpoints to capture structured debugging information. If your SOQL query may return more than one record when dealing with complex types, select only one row. For example, you can use a LIMIT=1 clause in your SOQL query, or you can list rows for the user and have them select the row to inspect.
