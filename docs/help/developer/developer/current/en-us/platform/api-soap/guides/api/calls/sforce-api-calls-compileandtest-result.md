---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd5846987878af2514f7c781c5c248793487c57721ad03093412fd663d54dc93
title: CompileAndTestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-compileandtest-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a575865cd8d19200bc3d8759cc1d9338661cd1f81cbf076f6f288c16b3eeae25
products:
  - Salesforce Platform
---

# CompileAndTestResult

The [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call returns information about the compile and unit test run of the specified Apex, including whether it succeeded or failed.

A CompileAndTestResult object has the following properties:

| Name             | Type                                                              | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `classes`        | [CompileClassResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)   | Information about the success or failure of the [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call if classes were being compiled.                                                                                                                                                                                                                                                                                                                                                                     |
| `deleteClasses`  | [DeleteApexResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)     | Information about the success or failure of the [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call if classes were being deleted.                                                                                                                                                                                                                                                                                                                                                                      |
| `deleteTriggers` | [DeleteApexResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)     | Information about the success or failure of the [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call if triggers were being deleted.                                                                                                                                                                                                                                                                                                                                                                     |
| `runTestsResult` | [RunTestsResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-runtests-result.md)             | Information about the success or failure of the Apex unit tests, if any were specified.                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `success`        | boolean                                                           | If `true`, all of the classes, triggers, and unit tests specified ran successfully. If any class, trigger, or unit test failed, the value is `false`, and details are reported in the corresponding result object:<ul><li>[CompileClassResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)</li><li>[CompileTriggerResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)</li><li>[DeleteApexResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md)</li><li>[RunTestsResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-runtests-result.md)</li></ul> |
| `triggers`       | [CompileTriggerResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md) | Information about the success or failure of the [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call if triggers were being compiled.                                                                                                                                                                                                                                                                                                                                                                    |

## CompileClassResult

This object is returned as part of a [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) or [`compileClasses()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileclasses.md) call. It contains information about whether or not the compile and run of the specified Apex was successful.

A CompileClassResult object has the following properties:

| Name      | Type    | Description                                                                                                                   |
| --------- | ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `bodyCrc` | int     | The CRC (cyclic redundancy check) of the class or trigger file.                                                               |
| `column`  | int     | The column number where an error occurred, if one did.                                                                        |
| `id`      | ID      | An ID is created for each compiled class. The ID is unique within an organization.                                            |
| `line`    | int     | The line number where an error occurred, if one did.                                                                          |
| `name`    | string  | The name of the class.                                                                                                        |
| `problem` | string  | The description of the problem if an error occurred.                                                                          |
| `success` | boolean | If `true`, the class or classes compiled successfully. If `false`, problems are specified in other properties of this object. |

## CompileTriggerResult

This object is returned as part of a [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) or [`compileTriggers()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compiletriggers.md) call. It contains information about whether or not the compile and run of the specified Apex was successful.

A CompileTriggerResult object has the following properties:

| Name      | Type    | Description                                                                                                                                      |
| --------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bodyCrc` | int     | The CRC (cyclic redundancy check) of the trigger file.                                                                                           |
| `column`  | int     | The column where an error occurred, if one did.                                                                                                  |
| `id`      | ID      | An ID is created for each compiled trigger. The ID is unique within an organization.                                                             |
| `line`    | int     | The line number where an error occurred, if one did.                                                                                             |
| `name`    | string  | The name of the trigger.                                                                                                                         |
| `problem` | string  | The description of the problem if an error occurred.                                                                                             |
| `success` | boolean | If `true`, all the specified triggers compiled and ran successfully. If the compilation or execution of any trigger fails, the value is `false`. |

## DeleteApexResult

This object is returned when the [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call returns information about the deletion of a class or trigger.

A DeleteApexResult object has the following properties:

| Name      | Type    | Description                                                                                                                               |
| --------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `id`      | ID      | ID of the deleted trigger or class. The ID is unique within an organization.                                                              |
| `problem` | string  | The description of the problem if an error occurred.                                                                                      |
| `success` | boolean | If `true`, all the specified classes or triggers were deleted successfully. If any class or trigger is not deleted, the value is `false`. |
