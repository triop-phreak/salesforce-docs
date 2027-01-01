---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a41f8dbf7203e17f0d6ad463ac6412972b36f37d1805d42c5d6a8da22cc3bc32
title: Understand Functions Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/dev-guide/limits.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c006ac5bb1821118fcbf9cd600428cc4b4533b4dd672abbad11d6560898bc8
products:
  - Salesforce Platform
---
# Understand Functions Limits

Salesforce Functions code runs "outside" of your org in an elastic compute environment and has separate limits. This article lists Salesforce Functions limits and identifies other Salesforce limits that apply to your functions.

For more information on working within Salesforce Functions limits, see [Functions Patterns and Best Practices](https://developer.salesforce.com/docs/platform/functions/guide/patterns-and-practices.md).

## Limits Per Function License

Some limits apply per Salesforce Functions license regardless of invocation type.

| Description                                                       | Limit                | Explanation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Total requests from your functions to your org per 24-hour period | 235,000 requests     | Your invoked functions can make up to 235,000 requests total (across all functions) to your org per license per 24 hours. Functions request allocations are separate from standard org core API limits: only Salesforce Functions can use these 235,000 requests, but Salesforce Functions can't access standard core API limits. After the 235,000 request limit is reached, requests will start failing. Methods called from your function with a Salesforce Functions SDK are considered requests. |
| Total function execution time per month                           | 1 million GB-seconds | Your invoked functions can only run for a total of 1 million GB-seconds per month per license. This limit is distributed across all orgs that are using Salesforce Functions. After this limit is reached, functions will continue to run and you'll be charged for any overages.                                                                                                                                                                                                                     |

## Function Invocation Limits

Functions can be invoked by Apex either synchronously or asynchronously. Some Salesforce Functions limits change depending on the invocation method.

### Asynchronously Invoked Functions

**note:** Previously, asynchronously invoked functions didn't enforce a 15-minute timeout. This limit is now enforced and functions running longer than 15 minutes return an error to Apex.

| Description                       | Limit      | Explanation                                                                  |
| --------------------------------- | ---------- | ---------------------------------------------------------------------------- |
| Function run time                 | 15 minutes | Asynchronously invoked functions run for 15 minutes before timeout.          |
| Payload size                      | 12 MB      | An asynchronously invoked function can accept a payload up to 12 MB.         |
| Response size                     | 12 MB      | An asynchronously invoked function can send a response no larger than 12 MB. |
| Simultaneous function invocations | no limit   | There's no limit on how many times a function can be invoked asynchronously. |

### Synchronously Invoked Functions

| Description                       | Limit                     | Explanation                                                                                       |
| --------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------- |
| Function run time                 | 2 minutes                 | Synchronously invoked functions run for 2 minutes before timeout.                                 |
| Payload size                      | 6 MB                      | A synchronously invoked function can accept a payload up to 6 MB.                                 |
| Response size                     | 6 MB                      | A synchronously invoked function can send a response no larger than 6 MB.                         |
| Simultaneous function invocations | 10 long-running functions | You can only invoke 10 long-running (>5 seconds) functions at a time when invoking synchronously. |

**important:** After a timeout, function code continues to run and can communicate back with the org. The timed out function can insert records, thus generating CDC events, or even send Platform Events itself. This behavior will change in the future when the timeout is enforced by providing a means to terminate long running invocations.

## Function Container Limits

Salesforce Functions uses containers to handle invocations. Salesforce Functions automatically increases or decreases the number of function containers available to handle invocations based on CPU load and memory usage. Each function container can handle multiple concurrent invocations. As a result, the total available memory in a function container is shared across all concurrent invocations. Both synchronous and asynchronous invocations have process memory for each function container.

**note:** Invocations from multiple environments and the same org run concurrently. Invocations from separate orgs run in separate containers and contribute to separate limits.

The platform shuts down the container and starts a new one when the total memory footprint exceeds the container's limit at approximately 1 GB. Concurrently running invocations and other overhead contribute to the process memory limit in the function container. When the limit is reached, currently executing invocations in that container fail and an Out of Memory message is logged in the function log stream.

## Additional Limits

The following limits aren't specific to Salesforce Functions but relevant to your functions and Apex code.

- [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm): These limits apply to all Apex code, including code that invokes Salesforce Functions. These limits prevent your code from using resources inefficiently.
- [API Request Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm): These limits include concurrent API requests, API timeout limits, and total API request allocations.
- [Composite Graph API Limits](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_graph_limits.htm): Functions use the Composite Graph API when making requests using the `UnitOfWork` class from a Salesforce Functions SDK. Functions that use `UnitOfWork` are subject to Composite Graph API limits.

See [Functions Patterns and Best Practices](https://developer.salesforce.com/docs/platform/functions/guide/patterns-and-practices.md) for guidance on working within limits.
