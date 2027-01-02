---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 121563cbf343b4d07aeee7a3a78b5ecc01c3492361a5ff0852a4444bd35a10f9
title: Batch Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/bulk/apex-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8013d4ef5f30f6104ae007060f1f8e03a8116912af95c1d132d9f6c80f352466
products:
  - Salesforce Platform
---

# Batch Apex

A developer can now employ batch Apex to build complex, long-running processes that run on thousands of records on the Lightning Platform. Batch Apex operates over small batches of records, covering your entire record set and breaking the processing down to manageable chunks. For example, a developer could build an archiving solution that runs on a nightly basis, looking for records past a certain date and adding them to an archive. Or a developer could build a data cleansing operation that goes through all Accounts and Opportunities on a nightly basis and updates them if necessary, based on custom criteria.

Batch Apex is exposed as an interface that must be implemented by the developer. Batch jobs can be programmatically invoked at runtime using Apex.

You can only have five queued or active batch jobs at one time. You can evaluate your current count by viewing the Scheduled Jobs page in Salesforce or programmatically using SOAP API to query the `AsyncApexJob` object.

**warning:** Use extreme care if you are planning to invoke a batch job from a trigger. You must be able to guarantee that the trigger does not add more batch jobs than the limit. In particular, consider API bulk updates, import wizards, mass record changes through the user interface, and all cases where more than one record can be updated at a time.

Batch jobs can also be programmatically scheduled to run at specific times using the [Apex scheduler](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-scheduler.md), or scheduled using the Schedule Apex page in the Salesforce user interface. For more information on the Schedule Apex page, see “Schedule Apex Jobs” in the Salesforce online help.

The batch Apex interface is also used for [Apex managed sharing recalculations](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing-recalc.md).

For more information on batch jobs, continue to [Using Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.md).

For more information on Apex managed sharing, see [Understanding Apex Managed Sharing](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-bulk-sharing.md).

For more information on firing platform events from batch Apex, see [Firing Platform Events from Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-platformevents.md#firing-platform-events-from-batch-apex)

- **[Use Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-interface.md)**


    To use batch Apex, write an Apex class that implements the Salesforce-provided interface `Database.Batchable` and then invoke the class programmatically. To monitor or stop the execution of the batch Apex job, from Setup, enter `Apex Jobs` in the Quick Find box and then select **Apex Jobs**.

- **[Firing Platform Events from Batch Apex](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-batch-platformevents.md)**


    Batch Apex classes can fire platform events when encountering an error or exception. Clients listening on an event can obtain actionable information, such as how often the event failed and which records were in scope at the time of failure. Events are also fired for Salesforce Platform internal errors and other uncatchable Apex exceptions such as LimitExceptions, which are caused by reaching governor limits.
