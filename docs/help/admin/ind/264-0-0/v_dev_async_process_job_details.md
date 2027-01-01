---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a18839f0b350758bd1dfd62ac14bdf098ee57f34d863febefd5330350283985
title: Async Process Job Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_process_job_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_process_job_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a978bacad1df8b2dfdf9199f43f510ca6c3e3107505ab4d9359373fef4b48f6c
description: To track and debug processes, you can review the job details for an async process, such as the status code for errors, error messages, and processed items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Async Process Job Details

To track and debug processes, you can review the job details for an async process, such as the status code for errors, error messages, and processed items.

- The Status code is either an Async Engine status code in case of errors using the engine otherwise it’s the code returned by your custom process.
- The Message is a user-friendly message so it’s either a generic error message or the message your custom process returned.
- Items Processed List are the items given to this custom process to execute. So it only has values in an ExecuteProcess.
- Items to Process List is an internal field showing the entire chain list (what this ExecuteProcess had to execute plus what was passed to the next ExecuteProcess in the chain).
- The Technical Message is the most important field as it shows a log of what happened in the execution of this custom process:
    
    - First, it logs the code and messages either;
        
        - Received from the Custom Process, or;
        - From the Async Engine in case of a serious error with a detailed explanation of why it’s an error. Read the message carefully to understand why it’s failing and how to fix it! Even if your custom process hit a governor limit there will be an error message explaining which limit was broken (see the last screenshot below). Also, check what your Custom Process returned in the “Output=”.
    - If there were retries then each set of codes and messages received in each execution are logged.
    - Then it logs the payload details for the last execution of the custom process. Since all execution had the same payload provided then only one needs to be logged.
        
        - At the top, it provides the name of the custom process called (VIP name or Apex class.action/method).
        - Input= shows the JSON payload that was provided as input when calling the custom process. You can copy this and paste it into the VIP preview for example to run it and debug. Or JSON.deserializeUntyped to pass into Apex. Notice that the itemsToProcessList and additionalData were removed (see bullet below)!
        - Output= shows the JSON payload received from the Custom Process. Notice that the itemsToProcessList and additionalData were removed (see bullet below)!
        - Notice: To reduce the size and enable storing large payloads sent to and received from the Custom Process then the itemsToProcessList and additionalData were removed. But they both contain a message explaining how to get the required payload to reconstruct the entire input and output. Read the message carefully as each Process has its own location to get the data from (can be the Step level, Job level or even Async Process level).