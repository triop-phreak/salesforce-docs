---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd45a5e268438ffabad9b5a1cd6c6aa0d0a5aa1a4515341e0647c626b48b872a
title: Asynchronous Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/invokingapex/apex-async-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-async-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33c98dcae5ce9988fa962824e1ad5ff124e0f87652365e423b89c1bafa9635ff
products:
  - Salesforce Platform
---

# Asynchronous Apex

Apex offers multiple ways for running your Apex code asynchronously. Choose the asynchronous Apex feature that best suits your needs.

This table lists the asynchronous Apex features and when to use each.

| Asynchronous Apex Feature                         | When to Use                                                                                                                                                                                                                            |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-queueing-jobs.md)           | <ul><li>To start a long-running operation and get an ID for it</li><li>To pass complex types to a job</li><li>To chain jobs</li></ul>                                                                                                  |
| [Scheduled Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-scheduler.md)               | <ul><li>To schedule an Apex class to run on a specific schedule</li></ul>                                                                                                                                                              |
| [Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/bulk/apex-batch.md)               | <ul><li>For long-running jobs with large data volumes that need to be performed in batches, such as database maintenance jobs</li><li>For jobs that need larger query results than regular transactions allow</li></ul>                |
| [Future Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-invoking-future-methods.md) | <ul><li>When you have a long-running method and need to prevent delaying an Apex transaction</li><li>When you make callouts to external Web services</li><li>To segregate DML operations and bypass the mixed save DML error</li></ul> |

- **[Queueable Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-queueing-jobs.md)**


    Take control of your asynchronous Apex processes by using the `Queueable` interface. Salesforce recommends that you use Queueable Apex instead of Apex future methods. Queueables have the same use cases as future methods but offer extra benefits, including job IDs, support for non-primitive types, and job chaining.

- **[Apex Scheduler](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-scheduler.md)**


    Use the Apex Scheduler to delay execution so that you can run Apex classes at a specified time. This is ideal for daily or weekly maintenance tasks using Batch Apex.

- **[Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/bulk/apex-batch.md)**

- **[Future Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-invoking-future-methods.md)**


    A future method runs asynchronously. You can call a future method to run long-running operations, such as callouts to external web services or any operation that you want to run in its own thread. You can also use future methods to isolate Data Manipulation Language (DML) operations on different sObject types to prevent the mixed DML error. Each future method is queued and runs when system resources become available. That way, the execution of your code doesn’t wait for the completion of a long-running operation. A benefit of future methods is that some governor limits are higher, such as SOQL query limits and heap size limits.

- **[Large Data Processing with Cursors and Queueable Apex Versus Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-cursors-versus-batch.md)**


    Apex Cursors combined with chained Queueable Apex jobs are a powerful alternative to Batch Apex for processing large volumes of records. Cursors provide the record-traversal capabilities of Batch Apex, but offer greater flexibility in handling parallel jobs. With Batch Apex, only five active Batch Apex jobs are allowed at one time in your org. Jobs beyond this limit are placed in the Flex Queue, which is limited to 100 additional jobs. In orgs with high volumes of background processing, jobs can accumulate in the Flex Queue and delay critical work.
