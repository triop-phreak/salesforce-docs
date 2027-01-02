---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c043096487818ca9ae6130db4197706ad057bcfaa8ec32d3c639b1437f4b16dd
title: ExecuteAnonymousResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-executeanonymous-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executeanonymous-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a8c8cb746f9bf39b9d47fe3bd5f2c1659cb6dd6d73eed9427227ecadb30a67
products:
  - Salesforce Platform
---

# ExecuteAnonymousResult

The [`executeanonymous()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executeanonymous.md) call returns information about whether or not the compile and run of the code was successful.

An ExecuteAnonymousResult object has the following properties:

| Name                  | Type    | Description                                                                                                                  |
| --------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `column`              | int     | If `compiled` is False, this field contains the column number of the point where the compile failed.                         |
| `compileProblem`      | string  | If `compiled` is False, this field contains a description of the problem that caused the compile to fail.                    |
| `compiled`            | boolean | If True, the code was successfully compiled. If False, the `column`, `line`, and `compileProblem` fields are not null.       |
| `exceptionMessage`    | string  | If `success` is False, this field contains the exception message for the failure.                                            |
| `exceptionStackTrace` | string  | If `success` is False, this field contains the stack trace for the failure.                                                  |
| `line`                | int     | If `compiled` is False, this field contains the line number of the point where the compile failed.                           |
| `success`             | boolean | If True, the code was successfully executed. If False, the `exceptionMessage` and `exceptionStackTrace` values are not null. |
