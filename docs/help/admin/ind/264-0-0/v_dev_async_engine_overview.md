---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 527c3aab61db20533c9d898247c27de49e1ad1604dd308b4ab8d68546e9e3ffe
title: Bulk Async Engine For Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_async_engine_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba565361f448ac56d87347deac90fda6452d35640dbfde0c696179f4a061f36d
description: Salesforce Asynchronous Apex offers multiple ways for running your Apex code asynchronously. However, creating complex processes that run efficiently on Apex can be time-consuming and difficult. The Async Engine abstracts the complexities of Apex to easily process long transactions and complex solutions. Developers can use the engine to create complex processes that are asynchronous and multi-threaded. Using the engine allows developers to increase throughput and reduce execution time. The Async Engine and its abstraction allows you to focus on business process and implementation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Bulk Async Engine For Cart APIs

Salesforce Asynchronous Apex offers multiple ways for running your Apex code asynchronously. However, creating complex processes that run efficiently on Apex can be time-consuming and difficult. The Async Engine abstracts the complexities of Apex to easily process long transactions and complex solutions. Developers can use the engine to create complex processes that are asynchronous and multi-threaded. Using the engine allows developers to increase throughput and reduce execution time. The Async Engine and its abstraction allows you to focus on business process and implementation.

The Apex runtime engine strictly enforces limits so that Apex code or processes don’t monopolize shared resources. However, these governor limits can also restrict complex processes from executing efficiently. The Async Engine allows developers to process larger volumes of data as fast as possible and create complex multi-step processes. Using the Async Engine allows you to simplify development and processing by:

- Abstracting the complexities of Asynchronous Apex features such as Future Apex, Batch Apex and, Queueable Apex.
- Providing a flexible framework that is easy to use and configure.
- Focusing on business capabilities instead of overcoming asynchronous technical challenges.
- Reducing processing time with parallel executing using multi-threading.
- Utilize an optimized engine that performs async jobs as fast as possible. This avoids multiple teams coding their developed Async Apex solutions that each need to be optimized.
- Scaling for large volumes of data by automatically splitting processes into several asynchronous Apex jobs that each allow higher governor limits.

The Async Engine uses Queueable Apex jobs to call or execute custom processes that can be VIP or Apex. The engine uses platform events to orchestrate the execution of processes. The data that is processed, that is defined in the Items to Process List, is then broken down into several independent jobs based on a configurable parameter. These jobs are executed in parallel.

![Async Engine workflow diagram with an External System as the input.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_engine_architecture.png)

For example, say you want to create 100 orders in 100 accounts and you created a solution called Create Order to handle this. However, it can only handle one account or order per transaction due to governor limits. You can instead pass the 100 accounts, order details, and your custom solution to the Apex Engine, The Async Engine processes the solution by creating 100 transactions that are Queueable Apex jobs. Each one of the 100 jobs then calls the Create Order solution with one account and order details. Each of these transactions is then executed in parallel up to a limit of 50. However, from a processing point of view, they're all executed in parallel and independently. In addition to this, since the Create Order solution is being executed asynchronously, it also has higher governor limits. Due to the higher limits, you can then choose to update your solution to instead accept a higher number of accounts. This allows each job to process a higher number of accounts allowing it to be more efficient and perform better.

zYou can also use the Async Engine to chain the execution of one custom process to another. This allows an API call to perform a series of steps asynchronously and in parallel. Therefore for the example solution Create Order, you can now add extra steps to enhance the flow. Say that you want to update account details before creating the order. In addition to this, after the order is created, you want create extra order line items. You can separate your solution into three steps. The first step called "Update Account Details" updates the account information. Once the first step is complete, it calls the next step which creates the order. Once the Create Order step is done, it calls the final step called Create Order Line Items.

![Async Engine workflow diagram with Bulk Create Orders as the input.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/async_engine__example.png)

- **[Async Engine Recommendations](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_recommendations.htm&release=264.0.0&type=5)**  
    We recommend using the Async Engine for several use cases, such as processing a large amount of data or using complex processes.
- **[Async Engine Architecture](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_architecture.htm&release=264.0.0&type=5)**  
    The Async Engine calls custom processes called async processes, which contain all the details to execute an API request. The Async Engine has important parameters, such as itemsToProcessList and additionalData.
- **[Advanced Use of the Async Engine](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_advanced_use.htm&release=264.0.0&type=5)**  
    The Async Engine is a general-purpose engine that can execute any code or process that is provided. It also allows customization in several places to allow you to create a Turin Complete solution.
- **[Async Engine APIs](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_apis.htm&release=264.0.0&type=5)**  
    You can use either REST APIs or Apex with the Async Engine APIs.
- **[Develop with the Async Engine](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_develop_overview.htm&release=264.0.0&type=5)**  
    Use the Async Engine to develop your own custom processes.
- **[Async Process Tracking and Debugging](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_process_tracking_debug.htm&release=264.0.0&type=5)**  
    To track and debug processes, add the Async\_Engine\_Develop\_and\_Manage\_Design permission set to your user. With this permission set, you can use the Async Process tab. Before adding permission sets to users, ensure that you're aware of the security implications.
- **[Security of the Async Engine](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_security.htm&release=264.0.0&type=5)**  
    This section provides an overview of the security design of the Async Engine and how to create solutions that are secure by design.
- **[Limitations with the Async Engine](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_limitations.htm&release=264.0.0&type=5)**  
    The Asynch Engine has some restrictions, such as API payload, processing, and maximum thread limits.
- **[Best Practices for the Async Engine](https://help.salesforce.com/s/articleView?id=ind.v_dev_async_engine_best_practices.htm&release=264.0.0&type=5)**  
    Return user-friendly message to display to an end-user and technical message to debug - Make sure your custom process return messages that can be shown to end-users (normally business error messages) and technical messages with the stack trace to help with debugging. If you don’t catch the error the Async Engine will and will log it.