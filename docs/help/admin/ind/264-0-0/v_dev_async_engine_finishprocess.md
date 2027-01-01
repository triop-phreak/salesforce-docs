---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a94935aa8e5ae923c8918596cd5037fdb01467debcd0da180d18932296bd05c7
title: FinishProcess
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_finishprocess.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_finishprocess.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a742231665938f8fe3a6706ad19c6ad5d7c768a877a8086dc97caee63011971d
description: "This is an optional process that you can use to:"
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# FinishProcess

This is an optional process that you can use to:

- Perform final tasks such as clean-ups, sending notifications, making API calls or callbacks, or updating parent or related records, and so on.
- Create more complex solutions. For example, you can use it to decide the execution of the next Step, stop the execution, or create branches or loops. For more information, see Advanced Use of the Async Engine.
- Get or enhance by adding, modifying, or removing additional data that you can use in the next step or Async Process.

## Input Payload

The status varies depending on the execution of the process:

- Success if all ExecuteProcess completed successfully
- Failed if one or more ExecuteProcess failed.

The `currentNumberOfItemsProccessed` and `totalNumberOfItemsToBeProccessed` are always equal as the FinishProcess is only called when all ExecuteProcesses are completed. This duplications exists to ensure that it is consistent with the `getAsyncProcessStatus` API.

The `itemsProcessed` contains details about the execution of this Step. It lists the items that were executed and the ones that failed with the error code and message. These can be used to define what to do next.

```
// ------------------------ Step Finish Process Request (input into custom process) ------------------------
{
   "referenceId": "12324", // Optional - if provided in Create Async Job
   "asyncProcessName": "Bulk CPQ",
   "asyncProcessId": "9876543",
   "stepNumber": 0,
   "stepName": "Validate",
   "status": "Failed",
   "currentNumberOfItemsProccessed": 6,
   "totalNumberOfItemsToBeProccessed": 6,
   "message": "Completed with errors",
   "itemsProcessed": {
       // Mandatory - list of items processed
       "successfully": ["Id", "Value"],
       "failed": [
           { "items": [{ "key": "value" }, "AnyItem"], "statusCode": 5001, "statusMessage": "Invalid status" },
           { "items": ["NewValueAdded", { "AnotherValueAdded": "AnotherValue" }], "statusCode": 5004, "statusMessage": "Missing data" }
       ]
   },
   "additionalData": {
       // Optional - to store global data used by async jobs
       "key1": "Value1",
       "NewKey2": ["NewValue2", "NewValue3"],
       "NewData": { "NewKey4": "NewValue4" }
   }
}
```

## Output Payload

In addition to using the failed status, the FinishProcess can use custom logic to decide what to do next:

- Stop the execution by returning executeNextStep = false. The engine evaluates this as a successful execution of the step. For example, you can use this when it's not necessary to continue executing as there are no further items that require the updates that the last step is coded to do.
- Jump steps by returning nextStepNumber. For example, jump steps when there are no items that require the update that the step performs. However, to avoid infinite loops and increase the complexity of the engine, you can only use step numbers larger than the current step number. Despite this, it is possible to create infinite loops. Ensure that you design your logic in such a way to avoid infinite loops.
    
    Note that if multiple calls to the same process are required, we recommend creating a new Async process as described in Advanced Use of the Async Engine. This is similar to calling a function in a loop or recursive function rather than a goto statement. Creating a separate Async process that you call makes your code easier to understand, trace, or debug.

```
// ------------------------ Step Finish Process Response (output of custom process) ------------------------
{
   "failed": false, // Mandatory - if the process failed or not (failed will be retried if asyncJobNumberOfRetriesOnFail > 0)
   "statusCode": 200, // Mandatory - custom codes and error codes
   "statusMessage": "Completed", // Mandatory - success message or error message
   "technicalMessage": "Done", // Optional - error technical detail
   "executeNextStep": true, // Optional - the default is true, it will execute the next step if there is one - use this to stop execution
   "nextStepNumber": 1, // Optional - the default is the next step number (in sequence) - use this to jump steps
   "additionalData": {
       // Optional - to store global data used in the following async process step
       "NewKey2": ["NewValue2", "NewValue3"],
       "NewData": { "NewKey4": "NewValue4" },
       "anotherNewInfo": "newInfo"
   }
}
```