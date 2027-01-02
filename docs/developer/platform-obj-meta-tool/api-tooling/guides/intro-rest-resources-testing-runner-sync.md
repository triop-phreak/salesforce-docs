---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8b395a0dc8bac33099a181e315366a3ef44850c0aa196636d449b1bca6d2ce6
title: Run Unit Tests Synchronously
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources-testing-runner-sync.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-runner-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3405e31895f1279324f70f9a03c6f807dd7b84dadd38a68515c1fe00b040ead
products:
  - Salesforce Platform
---

# Run Unit Tests Synchronously

Use the Test Runner API to execute one or more Apex or flow tests synchronously. All test methods in a synchronous test run must be in the same class. Available for Apex tests in API version 30.0 and later. Available for automated flow tests in API version 65.0 and later. In API version 40.0 and later, running Apex tests synchronously using the POST method for /runTestsSynchronous/ requires the View Setup user permission.

## Syntax

**URI**: `/services/data/vXX.X/tooling/runTestsSynchronous/`

**HTTPS Method**: POST

**Authentication**: `Authorization: Bearer token`

**Format**: JSON

## Request Parameters

None.

## Request Body Properties

### tests

- **Type**: Object[]
- **Description**: Required. An array that contains a test object. The test object includes the Apex or flow test class name, the Apex test class ID, and optionally methods in that class to run. Only one test object is allowed in the array.

### maxFailedTests

- **Type**: String
- **Description**: Optional. Specifies the maximum failed Apex tests allowed to run as an integer value from `"0"` to `"1,000,000"`.

  If not specified, all Apex tests run regardless of the number of tests that have passed or failed.

  A value of `"0"` causes the test run to stop if any failure occurs. A value of `"1"` causes the test run to stop on the second failure, and so on. High values can cause slow performance. Each 1,000 tests that you add to your `maxFailedTests` value adds about three seconds to your test run, not including the time that the tests take to execute.

  `maxFailedTests` doesn’t support flow tests. Flow tests that fail during a test run aren’t included in the `maxFailedTests` count.

### skipCodeCoverage

- **Type**: String
- **Description**: Optional. Specifies whether to opt out of collecting code coverage information during the test run (`"true"`) or to collect code coverage information (`"false"`). If not specified, the default value is `"false"`.

### Tests Array

The test object in the `tests` array can include these properties.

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

  Multiple occurrences of a test method name in a testMethods array are ignored. Test methods that don’t exist are skipped.

## Response Body Properties

### apexLogId

- **Type**: String
- **Description**: The ID of the [ApexLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apexlog.htm) object that contains information about the test run if debug logging is enabled. If debug logging disabled, the `apexLogId` is `null`.

### codeCoverage

- **Type**: CodeCoverageResult[]
- **Description**: If `skipCodeCoverage` is `"true"` or the test run only contains flow tests, returns an empty array.

  If `skipCodeCoverage` is `"false"` and the test run contains Apex tests, returns an array of [CodeCoverageResult](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deployresult.htm#codecoverageresult) objects that contain the details of the code coverage for the specified unit tests.

### codeCoverageWarnings

- **Type**: CodeCoverageWarning[]
- **Description**: If `skipCodeCoverage` is `"true"` or the test run only contains flow tests, returns an empty array.

  If `skipCodeCoverage` is `"false"` and the test run contains Apex tests, returns an array of [CodeCoverageWarning](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deployresult.htm#codecoveragewarning) objects that contain both the total number of lines that could have been executed, as well as the number, line, and column positions of code that was not executed.

### failures

- **Type**: Object[]
- **Description**: An array of objects that represents test methods that failed during the test run.

### flowCoverage

- **Type**: FlowCoverageResult[]
- **Description**: If `skipCodeCoverage` is `"true"` or the test run only contains Apex tests, returns an empty array.

  If `skipCodeCoverage` is `false` and the test run contains flow tests, returns an array of [FlowCoverageResult](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deployresult.htm#flowcoverageresult) objects that contain information about the flow version and the number of elements executed by the test run.

### flowCoverageWarnings

- **Type**: FlowCoverageWarning[]
- **Description**: If `skipCodeCoverage` is `"true"` or the test run only contains Apex tests, returns an empty array.

  If `skipCodeCoverage` is `false` and the test run contains flow tests, returns an array of [FlowCoverageWarning](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deployresult.htm#flowcoveragewarning) objects that contain information about the flow version that generated warnings.

### numFailures

- **Type**: Integer
- **Description**: The number of test methods that failed during the test run.

### numTestsRun

- **Type**: Integer
- **Description**: The total number test methods that were run.

### successes

- **Type**: Object[]
- **Description**: An array of objects that represents test methods that succeeded during the test run.

### totaltime

- **Type**: Integer
- **Description**: The total duration of the test run in milliseconds.

### Test Object Properties

Each `failures` and `successes` array is comprised of objects that represent test methods. Each test object has these properties.

#### id

- **Type**: String
- **Description**: The Salesforce ID of the test method.

#### methodName

- **Type**: String
- **Description**: The name of the test method.

  For a flow test, the `methodName` value is the API name of the flow test.

#### name

- **Type**: String
- **Description**: The name of the test class.

  For a flow test, the `name` value is the API name of the flow.

#### namespace

- **Type**: String
- **Description**: The namespace prefix of the test class that contains the test method.

  For a flow test that originates from a namespaced package or org, the `namespace` value is `"FlowTesting.NAMESPACE_PREFIX"`.

  For an Apex or flow test that doesn’t originate from a namespaced package or org, the `namespace` value is `null`.

#### seeAllData

- **Type**: Boolean
- **Description**: Indicates whether the test method was allowed to access all record data in the org during the test run (`true`) or not (`false`).

  For Apex tests, the `seeAllData` value is set with the [`isTest(SeeAllData=True`) ](http://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_seealldata_using.htm)annotation on the Apex test class or method. For automated flow tests, the `seeAllData` value is always `true.`

#### time

- **Type**: Integer
- **Description**: The time it took the test method to run, in milliseconds.

### Failures Array

The `failures` array can also contain these properties.

#### message

- **Type**: String
- **Description**: The error message that the failed test returns.

#### stackTrace

- **Type**: String
- **Description**: The location of the exception in the failed test.

#### type

- **Type**: String
- **Description**: For internal use only. Possible values are: `Class`

## Example

**Example Request Body**



```nolang
{
  "tests": [
    {
      "className": "FlowTesting.pkgNs1.UpdateAccountDescriptionFlow",
      "testMethods": ["UpdateAccountDescriptionFlow_TestUpdateDescriptionDeleted",
                      "UpdateAccountDescriptionFlow_TestAccountDescriptionHasWords"]
    }
  ],
  "maxFailedTests": "2",
  "skipCodeCoverage": "true"
}

```

**Example Response Body**



```json
{
  "apexLogId": null,
  "codeCoverage": [],
  "codeCoverageWarnings": [],
  "failures": [],
  "flowCoverage": [],
  "flowCoverageWarnings": [],
  "numFailures": 0,
  "numTestsRun": 2,
  "successes": [
    {
      "id": "07Mxx00000000NuEAI",
      "methodName": "TestUpdateDescriptionDeleted",
      "name": "UpdateAccountDescriptionFlow",
      "namespace": "FlowTesting.PkgNs1",
      "seeAllData": true,
      "time": 12
    },
    {
      "id": "07Mxx00000000NtEAI",
      "methodName": "TestAccountDescriptionHasWords",
      "name": "UpdateAccountDescriptionFlow",
      "namespace": "FlowTesting.PkgNs1",
      "seeAllData": true,
      "time": 129
    }
  ],
  "totalTime": 12189
}
```
