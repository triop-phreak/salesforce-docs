---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7b76fa8d3e1865b1c2ff87cb6b2fe15563c3a2e2e368ad66014289b53357704
title: CompileAndTestRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-compileandtest-request.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df55380c087e9fe77822c91954d25d47b71f09b93f77f78f0dd1e38f14fde42e
products:
  - Salesforce Platform
---

# CompileAndTestRequest

The [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md) call contains this object, a request with information about the Apex to be compiled.

A CompileAndTestRequest object has the following properties:

| Name              | Type                                                    | Description                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `checkOnly`       | boolean                                                 | If set to `true`, the Apex classes and triggers submitted are not saved to your organization, whether or not the code successfully compiles and unit tests pass.                           |
| `classes`         | string                                                  | Content of the class or classes to be compiled.                                                                                                                                            |
| `deleteClasses`   | string                                                  | Name of the class or classes to be deleted.                                                                                                                                                |
| `deleteTriggers`  | string                                                  | Name of the trigger or triggers to be deleted.                                                                                                                                             |
| `runTestsRequest` | [RunTestsRequest](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-runtests-request.md) | Specifies information about the Apex to be tested. If this request is sent in a production organization, this property is ignored and all unit tests are run for your entire organization. |
| `triggers`        | string                                                  | Content of the trigger or triggers to be compiled.                                                                                                                                         |

Note the following about this object:

- This object contains the [`RunTestsRequest`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-runtests-request.md) property. If the request is run in a production organization, the property is ignored and all tests are run.
- If any errors occur during compile, delete, testing, or if the goal of 75% code coverage is missed, no classes or triggers are saved to your organization. This is the same requirement as Salesforce AppExchange package testing.
- All triggers must have code coverage. If a trigger has no code coverage, no classes or triggers are saved to your organization.
