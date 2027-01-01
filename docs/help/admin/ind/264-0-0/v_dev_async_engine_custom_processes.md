---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c99a50bf626ee21f33e35b0ce5ff4074c626ecda9a56cd0eb4977f7ea782671
title: Custom Async Engine Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_custom_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_custom_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a7bee0256723c6f416d8be183fc016cc57777f3b0414fec4030d34b0732a32d
description: "The Async Engine creates custom processes to the custom VIPs or Apexes: StartProcess, ExecuteProcess, and FinishProcess. Each custom process has a specific and required input and output payload."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Custom Async Engine Processes

The Async Engine creates custom processes to the custom VIPs or Apexes: StartProcess, ExecuteProcess, and FinishProcess. Each custom process has a specific and required input and output payload.

For information about how and when the custom processes are called, see [Async Engine Architecture](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_architecture.htm&release=264.0.0&type=5 "The Async Engine calls custom processes called async processes, which contain all the details to execute an API request. The Async Engine has important parameters, such as itemsToProcessList and additionalData.")

The custom processes require certain standard payloads:

- Input: Specifies the information about the Async Process and you can use these in the logic of your solution.
    
    - `referenceId`
    - `asyncProcessName`
    - `asyncProcessId`
    - `stepName`
    - `stepNumber`
- Output: Displays the details about the execution of the custom process. The information in the output is essential in verifying that your code ran successfully and is running as expected on the Async Engine. You can also use the information in the output payload to debug your code.
    
    - `failed`: Use this boolean parameter to identify if there was an error with your Custom Process. The error can be either technical or business error.
    - `statusCode`: Use this parameter to return codes that you can leverage in either your code or front-end to make decisions in your solution. The output can be any integer and not only HTTP codes.
    - `statusMessage`: Use this to return business error messages and user-friendly messages. For example, you can use this parameter to provide useful information in the front-end of your solution.
    - `technicalMessage`: Use this to return technical details to debug issues.

- **[Types of Custom Process](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_custom_process_types.htm&release=264.0.0&type=5)**  
    The Async Engine can call many different types of custom processes. Use any of the several available processes in your solutions that use the Async Engine.
- **[StartProcess](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_startprocess.htm&release=264.0.0&type=5)**  
    This is an optional process in the Step. Use this process to:
- **[ExecuteProcess](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_executeprocess.htm&release=264.0.0&type=5)**  
    This is the most important part of a Step. This code can be called 1000s of times, so ensure that it is extremely efficient and robust. The main business logic or process must be in this process. Use the StartProcess and FinishProcess as hooks to ensure that this process is efficient. We recommend that the ExecuteProcess be the first code, solution or process that you design or develop for your solution.
- **[FinishProcess](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_finishprocess.htm&release=264.0.0&type=5)**  
    This is an optional process that you can use to: