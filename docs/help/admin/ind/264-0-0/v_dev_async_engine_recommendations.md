---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc267ca4bb755ed545903c2273bbde411312a46b2d96edbb0ffb9f9e20aa91b0
title: Async Engine Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d61e81b82ccb351bcbafb7c149dda18c8adac35419f848e33d60952c04dcebc2
description: We recommend using the Async Engine for several use cases, such as processing a large amount of data or using complex processes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Async Engine Recommendations

We recommend using the Async Engine for several use cases, such as processing a large amount of data or using complex processes.

- Processes that don't require immediate action from an end user. Since the processes are asynchronous, the engine cannot guarantee how long processing can take. Examples: submitting an order, creating a case, submitting feedback, and so on. In these example use cases, the user can receive an acknowledgment that the system received the request by returning the order ID, case ID, or feedback ID, while the system processes all required later asynchronously.
- Admin and internal user processes that don’t require immediate execution. Examples: cleaning up data, updating records, sending notifications, and so on.
- Large volumes of data. Examples: migrating data between orgs, bulk updates, and data preparation and processing.
- Complex or long processes. Examples: complicated migration scenarios, order enrichment and submission, multi-step processes that typically hit governor limits.

If a user is waiting for the process to complete, ensure that the user interface informs the user as the engine can't guarantee how long a process might take to complete. For example, display a message that the process will take a few minutes to complete while also displaying progress. To achieve this, the client can either poll for a status update using a periodic API call to check if the process is complete or the async process can make an API call in the last step to notify when it's completed. Examples of such use cases include:

- Use cases where the end user is waiting for a process to complete such as
    
    - Internal users bulk creating or updating records.
    - End users requesting a complex process such as migrations, complex state calculation.
- System integration that requires a response. Ideally these processes are developed using a sync API but due to limitations, they can be implemented as an Async process.
    
    - Complex updates of data.
    - Complex get calls of data where the last step makes a callback to the client system.
    - Bulk migrations.