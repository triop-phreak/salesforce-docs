---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 228978b3fc705eefe49af4f352d9d6b5dad7164752391c5a45b97fd3cdd4efa3
title: Run Unit Tests Asynchronously
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources-testing-runner-async.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-runner-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47e44151cb929685103184c110aaa23522f84872b48c8a4fe2ce00b53ef1131c
products:
  - Salesforce Platform
---

# Run Unit Tests Asynchronously

Use the Test Runner API to execute Apex and flow tests asynchronously. Available for Apex tests in API version 30.0 and later. Available for automated flow tests in API version 65.0 and later.

## Syntax

**URI**: `/services/data/vXX.X/tooling/runTestsAsynchronous/`

**HTTPS Method**: POST

**Authentication**: `Authorization: Bearer token`

**Format**: JSON

## Request Parameters

None.

## Request Body Properties

There are two supported JSON request body formats.

### By Test Level or Test Category

You can run asynchronous tests according to the test level or test category. For Apex tests, you can specify test classes or test suites.

#### testLevel

- **Type**: String
- **Description**: Optional. Specifies the level of tests to run.

  If you set this property to a value other than `RunSpecifiedTests`, omit the `classNames`, `classids`, `suitenames`, and `suiteids` properties.

  If not specified, the default value is `RunSpecifiedTests`.

- **Possible values**:

  - `RunLocalTests`—run all tests in your org, except the ones that originate from installed managed packages.
  - `RunAllTestsInOrg`—run all tests in your org, including tests in managed packages.
  - `RunSpecifiedTests`—run only the test suites or classes that you specify.

#### Category

- **Type**: String[]
- **Description**: Optional. Specifies the categories of tests to run.

  If not specified, tests in all categories are run.

- **Possible values**:

  - `Apex`–run Apex tests.
  - `Flow`–run flow tests.

#### maxFailedTests

- **Type**: String
- **Description**: Optional. Specifies the maximum failed Apex tests allowed to run as an integer value from `"0"` to `"1,000,000"`.

  If not specified, all Apex tests run regardless of the number of tests that have passed or failed.

  A value of `"0"` causes the test run to stop if any failure occurs. A value of `"1"` causes the test run to stop on the second failure, and so on. High values can cause slow performance. Each 1,000 tests that you add to your `maxFailedTests` value adds about three seconds to your test run, not including the time that the tests take to execute.

  `maxFailedTests` doesn’t support flow tests. Flow tests that fail during a test run aren’t included in the `maxFailedTests` count.

#### skipCodeCoverage

- **Type**: String
- **Description**: Optional. Specifies whether to opt out of collecting code coverage information during the test run ("`true`") or to collect code coverage information ("`false`").

  If not specified, the default value is `false`.

#### classNames

- **Type**: String
- **Description**: Optional. A comma-separated list of Apex and flow test classes. If not specified, all test classes in the org run, as long as they meet the criteria of the other specified property values.

  For Apex test classes, use the namespace prefix of the test class, followed by a period (.) and the name of the test class. For example, `"customNamepacePrefix.TestClassName"`. For Apex tests that don’t originate from namespaced packages or orgs, omit the namespace. For example, `"TestClassName"`.

  All flow tests are in the FlowTesting namespace, and the flow test class name is the API name of the flow. Therefore, for a flow test that doesn’t originate from a namespaced package or org, specify the `className` value as `"FlowTesting.flowName"`. For a flow test in a namespaced package or org, specify the `className` value as `"FlowTesting.customNamepacePrefix.flowName"`.

  `classNames` doesn’t support flow tests.

#### classids

- **Type**: String
- **Description**: Optional. A comma-separated list of Apex test class IDs. If not specified, all Apex test classes run, as long as they meet the criteria of the other specified property values.

  `classids` doesn’t support flow tests.

#### suiteNames

- **Type**: String
- **Description**: Optional. A comma-separated list of Apex test suite names. If not specified, all Apex test suites run, as long as they meet the criteria of the other specified property values.

  `suiteNames` doesn’t support flow tests.

#### suiteids

- **Type**: Strings
- **Description**: Optional. A comma-separated list of Apex test suite IDs. If not specified, all Apex test suites run, as long as they meet the criteria of the other specified request properties.

  `suiteids` doesn’t support flow tests.

### By Specific Test Classes and Methods

You can also run asynchronous tests for specific test classes and methods. With this format, you can specify Apex and flow tests.

#### tests

- **Type**: Object[]
- **Description**: Required. An array of objects that represent tests to run. Each test object includes the test class name or test class ID and optionally methods in that class.

#### maxFailedTests

- **Type**: String
- **Description**: Optional. Specifies the maximum failed Apex tests allowed to run as an integer value from `"0"` to `"1,000,000"`.

  If not specified, all Apex tests run regardless of the number of tests that have passed or failed.

  A value of `"0"` causes the test run to stop if any failure occurs. A value of `"1"` causes the test run to stop on the second failure, and so on. High values can cause slow performance. Each 1,000 tests that you add to your `maxFailedTests` value adds about three seconds to your test run, not including the time that the tests take to execute.

  `maxFailedTests`doesn’t support flow tests. Flow tests that fail during a test run aren’t included in the maxFailedTests count.

#### skipCodeCoverage

- **Type**: String
- **Description**: Optional. Specifies whether to opt out of collecting code coverage information during the test run (`"true"`) or to collect code coverage information (`"false"`).

  If not specified, the default value is `"false"`.

Each test object in the `tests` array can include these properties.

#### className

- **Type**: String
- **Description**: Required if `classId` isn’t included. The namespace prefix of the test class, followed by a period (.) and the name of the test class. For example, `"customNamepacePrefix.TestClassName"`.

  For Apex tests that don’t originate from namespaced packages or orgs, omit the namespace. For example, `"TestClassName"`.

  All flow tests are in the FlowTesting namespace, and the flow test class name is the API name of the flow. Therefore, for a flow test that doesn’t originate from a namespaced package or org, specify the `className` value as `"FlowTesting.flowName"`. For a flow test in a namespaced package or org, specify the `className` value as `"FlowTesting.customNamepacePrefix.flowName"`.

#### classId

- **Type**: String
- **Description**: Required if `className` isn’t included. The Salesforce ID of the Apex test class.

  `classId` doesn’t support flow tests.

#### testMethods

- **Type**: String[]
- **Description**: Optional. The names of methods in a test class to run. If not specified, all methods in the test class are run.

  For a flow test, includes the API name of the flow followed by an underscore (\_) and the API name of the flow test. For example, `FlowName_UpdateRecordFlowTest`.

  Multiple occurrences of a test method name in a `testMethods` array are ignored. Test methods that don’t exist are skipped.

## Response Body Properties

### root

- **Type**: String
- **Description**: The [`AsyncApexJob`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_asyncapexjob.htm) ID that identifies the set of tests that were run.

## Usage

- To view the test progress and a results summary, query [`ApexTestRunResult`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestrunresult.htm) and filter by the `AsyncApexJob` ID.
- To view detailed test results after the tests are completed, query [`ApexTestResult`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestresult.htm) and filter by the `ApexTestRunResult` ID.
- If you set `skipCodeCoverage` to `false`, code coverage for each test method is stored in the [`ApexCodeCoverage`](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_apexcodecoverage.htm) Tooling API object. See [Testing and Code Coverage](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_code_coverage_intro.htm).

## Example

**Example Request Body: All Tests By Category**

Run tests according to the test level and test category.



```nolang
{
                        "testLevel": "RunAllTestsInOrg",
                        "Category": ["Flow", "Apex"],
                        "skipCodeCoverage": "true"
                        }

```

**Example Request Body: Specific Tests**

Execute specific test classes and methods.



```nolang
{
                        "tests": [
                        {
                        "className": "FlowTesting.UpdateAccountDescriptionFlow",
                        "testMethods": [
                        "UpdateAccountDescriptionFlow_TestAccountDescriptionUpdated",
                        "UpdateAccountDescriptionFlow_TestAccountDescriptionHasWords"
                        ]
                        },
                        {
                        "className": "FlowTesting.pkgNs1.UpdateContactDescriptionFlow"
                        },
                        {
                        "className": "my_namespace.BAAdditionTest"
                        },
                        {
                        "className": "SimpleApexTest"
                        }
                        ],
                        "maxFailedTests": "2",
                        "skipCodeCoverage": "false"
                        }

```

**Example Response Body**:



```json
{ "root": "707xx0000000bnbh" }
```
