---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c21efa3d0509ef5c3b6f44b14d735d067b4c384a22b3c694864eaecb25adef0
title: Retrieve Compilation Results for Invalid Apex with the apexCompileResults Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources-recompile-invalid-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-recompile-invalid-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f96373859e57971fb3e05e2f45bc6b85779ae72a606bc89eb643b45583603f61
products:
  - Salesforce Platform
---

# Retrieve Compilation Results for Invalid Apex with the apexCompileResults Resource

Retrieve compilation results for Apex classes and triggers with validation errors. Routinely monitoring results allows you to detect and respond to compilation issues. Available in API version 68.0 and later. This resource requires the Author Apex org permission.

## Syntax

**URI**: `/services/data/vXX.X/tooling/apexCompileResults/`

**HTTPS Method**: POST

**Authentication**: `Authorization: Bearer token`

**Format**: JSON

## Request Parameters

None.

## Request Body

The request body must be an empty JSON object (`{}`). Specifying any fields returns an error.

## Response Body Properties

### status

- **Type**: String
- **Description**: The operation-level outcome of the compilation.
- **Possible values**:

  - `OK`—all invalid Apex classes and triggers compiled successfully, or no invalid classes or triggers required recompilation.
  - `PARTIAL_FAILURE`—at least one invalid Apex class or trigger failed to compile.

### results

- **Type**: Object[]
- **Description**: An array of compilation outcomes for Apex classes and triggers that failed to compile.

  Each object includes the class or trigger name, namespace, success indicator, errors, and warnings. Classes and triggers that compile successfully aren’t included. Warnings are included only when the class or trigger also has compilation errors.

  If the entire compilation succeeds without any failures, this array is empty.

### Results Arrary

Each object in the `results` array can include these properties.

#### name

- **Type**: String
- **Description**: The developer name of the Apex class or trigger.

#### namespace

- **Type**: String
- **Description**: The namespace of the Apex class or trigger. For the default namespace, the value is an empty string.

#### success

- **Type**: Boolean
- **Description**: Indicates whether the Apex class or trigger compiled successfully. The value is `true` when there are no compilation problems. The value is `false` when at least one problem is present. Warning-only outcomes are still considered successful (`true`), so these outcomes aren't returned in the `results` array. If the compilation is successful, the [`isValid`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html#isvalid) field on the corresponding Apex class or trigger object resets to `true`.

#### problems

- **Type**: Object[]
- **Description**: An array of compilation errors for the Apex class or trigger. Empty when `success` is `true`.

#### warnings

- **Type**: Object[]
- **Description**: An array of compilation warnings for the Apex class or trigger. Warnings are returned only for classes and triggers that also have compilation errors.

### Problems or Warnings Array

Each object in a `problems` or `warnings` array can include these properties.

#### line

- **Type**: Integer
- **Description**: The source line of the error or warning. The value is `0` if a line isn’t applicable.

#### column

- **Type**: Integer
- **Description**: The source column of the problem or warning. The value is `0` if a column isn’t applicable.

#### message

- **Type**: String
- **Description**: A description of the compilation error or warning.

## Usage

- Use the `apexCompileResults` resource to retrieve compilation results for invalid Apex class and triggers. To recompile invalid classes or triggers, use the “Compile only invalid classes” and “Compile only invalid triggers” buttons on the Apex Classes or Apex Triggers pages in Setup. Successful compilation via the Setup buttons or the Tooling API endpoint updates the [`isValid`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html#isvalid) field on the corresponding Apex class or trigger to `true`.
  **note:** Salesforce saves compilation results on a best-effort basis. If the save can’t be completed, you still get the compilation results, but the `IsValid` field on the corresponding Apex class or trigger remains `false`.
- The request is synchronous.

## Example

**Example Request Body**



```nolang
{}

```

**Example Response Body on Successful Compilation**: Returned if all invalid Apex classes and triggers compiled successfully, or none required recompilation.



```json
{
  "status": "OK",
  "results": []
}
```

**Example Response Body on Partial Failure**: Returned if least one invalid Apex class or trigger failed to compile.



```json
{
  "status": "PARTIAL_FAILURE",
  "results": [
    {
      "name": "MyInvalidClass",
      "namespace": "MyNamespace",
      "success": false,
      "problems": [
        {
          "line": 14,
          "column": 9,
          "message": "Variable does not exist: var1"
        }
      ],
      "warnings": [
        {
          "line": 0,
          "column": 0,
          "message": "Apex API version 18.0 is scheduled for retirement. Update to the latest API version to avoid compile failures."
        }
      ]
    }
  ]
}
```
