---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83c6e0e8166225dc3a2dd6fbf0e5fba60504225021c7dbd0717ec990f61eb2e4
title: StartProcess
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_startprocess.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_startprocess.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74a5fd200ef03bc0dcb58d59a70479556e202809540e9d015e0313a3a22d904e
description: "This is an optional process in the Step. Use this process to:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# StartProcess

This is an optional process in the Step. Use this process to:

- Abstract the initial API to create the Async Process by reducing the amount of information required in that API.
- Get the items to process list if not already provided or enhance the list by adding, modifying, or removing items.
- Get or enhance (add, modify, remove) the additional data that will be used by all the ExecuteProcesses. For example, provide global data to avoid every Custom Process running the same calls to get the same data.

## Input Payload

The `itemsToProcessList` contains the entire list of items. We recommend modifying it if it makes sense for the logic of your solution. This also applies to `additionalData`.

```
// ------------------------ Step Start Process Request (input into custom process) ------------------------
{
   "referenceId": "12324", // Optional - if provided in Create Async Job
   "asyncProcessName": "Bulk CPQ",
   "asyncProcessId": "9876543",
   "stepName": "Validate",
   "stepNumber": 0,
   "itemsToProcessList": [
       // Optional - if provided in Create Async Process or added by the previous Step
       "Id",
       "Value",
       { "key": "value" },
       "AnyItem"
   ],
   "additionalData": {
       // Optional - if provided in Create Async Process or added by the previous Step
       "key1": "Value1",
       "key2": ["Value2", "Value3"],
       "AnyData": { "key4": "Value4" }
   }
}
```

## Output Payload

`itemsToProcessList` is required and must contain at least one value. If there isn't anything to process, don't call this Async Process. For example, verify if there are items to process before creating the Async Process either on your custom entry point API or in the `FinishProcess`.

```
// ------------------------ Step Start Process Response (output of custom process) ------------------------
{
   "failed": false, // Mandatory - if the process failed or not (failed will be retried if asyncJobNumberOfRetriesOnFail > 0)
   "statusCode": 200, // Mandatory - custom codes and error codes
   "statusMessage": "Completed", // Mandatory - success message or error message
   "technicalMessage": "Done", // Optional - error technical detail
   "itemsToProcessList": [
       // Mandatory - this list will be broken into several separate async jobs based on the itemsToProcessPerAsyncJob
       "Id",
       "Value",
       { "key": "value" },
       "AnyItem",
       "NewValueAdded",
       { "AnotherValueAdded": "AnotherValue" }
   ],
   "additionalData": {
       // Optional - to store global data used in the next async jobs
       "key1": "Value1",
       "NewKey2": ["NewValue2", "NewValue3"],
       "NewData": { "NewKey4": "NewValue4" }
   }
}
```