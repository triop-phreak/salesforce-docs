---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85831b48399747fe820430adc6ce13966d25e1cfba34cd9069cc4fc39848ff32
title: ExecuteProcess
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_executeprocess.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_executeprocess.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd8418fb55615c65a672b2bb52b617537c49c74e705fdb47dcfacbbe9bc4263d
description: This is the most important part of a Step. This code can be called 1000s of times, so ensure that it is extremely efficient and robust. The main business logic or process must be in this process. Use the StartProcess and FinishProcess as hooks to ensure that this process is efficient. We recommend that the ExecuteProcess be the first code, solution or process that you design or develop for your solution.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ExecuteProcess

This is the most important part of a Step. This code can be called 1000s of times, so ensure that it is extremely efficient and robust. The main business logic or process must be in this process. Use the StartProcess and FinishProcess as hooks to ensure that this process is efficient. We recommend that the ExecuteProcess be the first code, solution or process that you design or develop for your solution.

- Create a solution that performs the required functionality or task for as many items as possible in one transaction. Ensure that you design as close to the limits mentioned in Limitations. This ensures that your code is efficient while also being capable of handling edge cases.
- Design the process using the input and output format defined here. This ensures that it can be used with the Async Engine. The `itemsToProcessSubsetList` and `additionalData` allow for any structure. This allows you to design any payload that your solution requires.
- The solution can be complex and reusable as well. See Advanced Use of the Async Engine.
- We recommend testing and optimizing this process. For example, are there data calls that only need to be executed once and then used. If so, consider moving these parts of the process to the StartProcess. Alternatively, are there calls that only needed after the main process is completed? If so, move this logic to the FinishProcess. Another example is writing the logic in Apex Callable.
- Analyze how to make the API to call this process simple for the client (calling system). Use the Custom API with the StartProcess to help and abstract complexity.

## Input Payload

The `itemsToProcessSubsetList` are the items your custom process is expected to process. Note that it is an array that can contain any value. This means you can use it to perform different actions or processes in each item by having the required information in the value (object). Alternatively, it can also use `additionalData` to drive behavior. For more information, see Best Practices.

```
// ------------------------ Step Execute Process Request (input into custom process) ------------------------
{
   "referenceId": "12324", // Optional - if provided in Create Async Process
   "asyncProcessName": "Bulk CPQ", // Mandatory - a name for this async process
   "asyncProcessId": "9876543", // Mandatory - Async Process ID
   "stepName": "Validate", // Mandatory - Name of the step (for your reference)
   "stepNumber": 0, // Mandatory - number/index of the step (0..n)
   "itemsToProcessSubsetList": [
       // Mandatory - items that this custom process will execute
       "Id",
       "Value"
   ],
   "additionalData": {
       // Optional - if provided in Create Async Process or by Step Start/Finish Process
       "key1": "Value1",
       "NewKey2": ["NewValue2", "NewValue3"],
       "NewData": { "NewKey4": "NewValue4" }
   }
}
```

## Output Payload

The output only displays success or failure. The ExecuteProcess can’t alter the `itemsToProcessList` or `additionalData` and they can’t communicate directly with the `FinishProcess`. They are similar to methods that return void and received all the inputs by value much like a procedure.

```
// ------------------------ Step Execute Process Response (output of custom process) ------------------------
{
   "failed": false, // Mandatory - if the process failed or not (failed will be retried if asyncJobNumberOfRetriesOnFail > 0)
   "statusCode": 200, // Mandatory - custom codes and error codes
   "statusMessage": "Completed", // Mandatory - success message or error message
   "technicalMessage": "Done" // Optional - error technical detail
}
```