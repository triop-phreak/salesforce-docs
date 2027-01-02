---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a676e1fb6ea3a171ba8c65c681ce78ab18bd7a1a084d3eb1e1d6c3f21ec85016
title: Handling Errors During Batch Job
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/batch-error-handling-faq.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/batch-error-handling-faq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc0104bfa466b79b9130a0e77754adf47f34c2f2babbc0973e610523625222c3
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Handling Errors During Batch Job

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Handle record-level failures in Mule batch jobs while balancing logging detail and performance.
Learn how batch steps log errors, how failed records propagate through a job, and how to inspect
errors by using DataWeave functions.

Batch jobs capture record-level failures during batch step execution. For details about the error
representation and how to access error fields, see [Batch Errors](https://docs.mulesoft.com/mule-runtime/latest/batch-error-concept).

Mule batch processing is designed to handle large data sets and to perform almost real-time data
integration that recovers from crashes and continues processing a job from a point of failure.
However, _verbose_ logs for issues that occur in large data sets can become enormous and severely
impact performance.

To limit this impact, Mule uses INFO-level logging by default, as described in
[Logs of Failing Records Inside a Batch Step](#default_logging). For cases in which you require more
verbose log messages, you can change the mode to DEBUG. This mode is helpful for debugging and is
feasible for some cases that involve smaller data sets.

Set the logging mode with this property:

```xml
<AsyncLogger name="com.mulesoft.mule.runtime.module.batch" level="DEBUG" />
```

If you’re using CloudHub or Runtime Manager, you can add this package to the Logs tab in DEBUG
level:

```logs
com.mulesoft.mule.runtime.module.batch
```

Avoid using the DEBUG mode in a production environment when processing large data sets.

> [!NOTE] Starting with Mule 4.11, batch error handling relies on `BatchError` objects instead of
> exceptions.

## Logs of Failing Records Inside a Batch Step

When processing a batch job instance, a processor inside a batch step can fail or raise an error,
for example, because of corrupted or incomplete record data. By default, Mule uses the INFO log
level to log stack traces according to this logic when issues occur:

1.  Mule gets the exception’s full stack trace.

2.  Mule strips the stack trace from error messages in the log.

    Even if all records raise the same error, the messages being processed would probably contain
    specific information related to those records. For example, if you push leads to a Salesforce
    account and one record fails because the lead was uploaded, another repeated lead would have
    different record information, but the error is the same.

3.  Mule verifies if the stack trace was already logged in the current step.

    The first time the runtime encounters this error, Mule logs the error and produces a message
    like this one:

    ```logs
    com.mulesoft.mule.runtime.module.batch.internal.DefaultBatchStep:
    Found error processing record on step 'batchStep1'
    for job instance 'Batch Job Example' of job 'CreateLeadsBatch'.

    This is the first record to show this error on this step
    for this job instance. Subsequent records with the same failures
    will not be logged for performance and log readability reasons:
    ```

    Mule logs on a "by step" basis. If another step also raises the same error, the runtime logs it
    again for that step.

4.  When the batch job reaches the On Complete phase, Mule displays an error summary with every
    error type and the number of occurrences in each batch step.  
    The error summary for a batch job with two batch steps that raised an `APP:FAILURE` error:

    ```logs
    *******************************************************************************
    * - - + Error Type + - - * - - + Step + - - * - - + Count + - - *
    *******************************************************************************
    * APP:FAILURE * batchStep1 * 10 *
    * APP:FAILURE * batchStep2 * 9 *
    *******************************************************************************
    ```

    Here, the first step failed ten times and the second failed nine.

Mule logs batch errors using this behavior as its default configuration, which only logs INFO level
messages to get a balanced trade-off between logging efficiency for large chunks of data.  
However, your motivation to use batch processing might not be its ability to handle large datasets,
but its capacity to recover from a crash and keep processing a batch job from where it was left off
when performing "near real-time" data integration. Or you may need more verbose log levels for
debugging.

## DataWeave Functions for Error Handling

Mule 4.x includes a set of DataWeave functions that you can use in the context of a batch step.

<table><colgroup><col> <col></colgroup><thead><tr><th>DataWeave Function</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>#[Batch::isSuccessfulRecord()]</code></p></div></div></td><td><div><div><p>A boolean function that returns true if the current record hasn’t presented errors in any prior step.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::isFailedRecord()]</code></p></div></div></td><td><div><div><p>A boolean function that returns true if the current record has presented errors in any prior step.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::failureErrorForStep(String)]</code></p></div></div></td><td><div><div><p>Receives the name of a step as a String argument. If the current record presented an error on that step, it returns the <code>BatchError</code> object. Otherwise, returns <code>null</code>.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getStepErrors()]</code></p></div></div></td><td><div><div><p>Returns a <code>Map&lt;String, BatchError&gt;</code> in which the keys are the name of a batch step in which the current record has failed, and the value is the error itself.<br>If the record hasn’t failed in any step, this map is empty but never <code>null</code>. The map contains no entries for steps in which the record hasn’t failed.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getFirstError()]</code></p></div></div></td><td><div><div><p>Returns the <code>BatchError</code> for the first step in which the current record has failed. If the record hasn’t failed in any step, returns <code>null</code>.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getLastError()]</code></p></div></div></td><td><div><div><p>Returns the <code>BatchError</code> for the last step in which the current record has failed. If the record hasn’t failed in any step, returns <code>null</code>.</p></div></div></td></tr></tbody></table>

There are also bindings to work with the old batch error handling mechanism, which relied on
exceptions rather than `BatchError` objects.

<table><colgroup><col> <col></colgroup><thead><tr><th>DataWeave Function</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>#[Batch::failureExceptionForStep(String)]</code></p></div></div></td><td><div><div><p>Receives the name of a step as a String argument. If the current record throws an exception on that step, it returns the Exception object. Otherwise, returns <code>null</code>.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getStepExceptions()]</code></p></div></div></td><td><div><div><p>Returns a Java <code>Map&lt;String, Exception&gt;</code> in which the keys are the name of a batch step in which the current record has failed, and the value is the exception itself.<br>If the record hasn’t failed in any step, this map is empty but never <code>null</code>. The map contains no entries for steps in which the record hasn’t failed.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getFirstException()]</code></p></div></div></td><td><div><div><p>Returns the Exception for the first step in which the current record has failed. If the record hasn’t failed in any step, returns <code>null</code>.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getLastException()]</code></p></div></div></td><td><div><div><p>Returns the Exception for the last step in which the current record has failed. If the record hasn’t failed in any step, returns <code>null</code>.</p></div></div></td></tr></tbody></table>

### Example

Consider a batch job that polls files containing contact information:

- In the first step, the batch job aggregates the contact information and transforms it using the
  Transform Message component, then pushes the data to Salesforce.

- In the second step, the job transforms the same contacts again to match the data structure of
  another third-party contacts application (such as Google Contacts) and pushes them to this service
  using an HTTP request.

- In the third step, you write into a JMS dead-letter queue for each record that has failed. The
  message content is the error itself. Each record could have failed in both steps, meaning the same
  record translates into two JMS messages.

Such an application would look like this:

![A flow showing a batch process for lead management with detailed steps and error handling in Anypoint Studio](/mulesoft/current/en-us/mule-runtime/latest/_images/batch-error-handling-faq-f34d5.png)

Since the goal is to gather failures, it makes sense to configure the `Failures` step with an
ONLY\_FAILURES filter (see [Configuring Batch Components](https://docs.mulesoft.com/mule-runtime/latest/batch-filters-and-batch-aggregator) for
more details about batch filters). The set-payload processor in this step can be configured to use
the `Batch::getStepErrors()` function.

![A Set Payload component with a value expression related to batch errors in Anypoint Studio](/mulesoft/current/en-us/mule-runtime/latest/_images/batch-error-handling-faq-6269e.png)

This function returns a map with all errors found in all steps. To send the errors through JMS, use
a For Each scope to iterate over the map’s values (the errors) and send them through a JMS outbound
endpoint:

![A For Each component processing error in Anypoint Studio](/mulesoft/current/en-us/mule-runtime/latest/_images/batch-error-handling-faq-b822e.png)

## Batch Processing Strategies for Error Handling

Mule has three options for handling a record-level error:

1.  **Finish processing** Stop the execution of the current job instance. Finish the execution of
    the records currently in-flight, but do not pull any more records from the queues and set the
    job instance into a `FAILURE` state. The On Complete phase is invoked.

2.  **Continue processing** the batch regardless of any failed records, using the `acceptExpression`
    and `acceptPolicy` attributes to instruct subsequent batch steps how to handle failed records.

3.  **Continue processing** the batch regardless of any failed records (using the `acceptExpression`
    and `acceptPolicy` attributes to instruct subsequent batch steps how to handle failed records),
    until the batch job accumulates a **maximum number of failed records** at which point the
    execution will halt just like in option 1.

By default, Mule batch jobs follow the first error handling strategy, which halts the batch instance
execution. This behavior is controlled through the `maxFailedRecords` attribute.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Failed Record Handling Option</th><th>Batch Job Attribute</th><th>Value</th></tr></thead><tbody><tr><td><div><div><p>Stops processing when a failed record is found</p></div></div></td><td><div><div><p><code>maxFailedRecords</code></p></div></div></td><td><div><div><p><code>0</code></p></div></div></td></tr><tr><td><div><div><p>Continues processing indefinitely, regardless of the number of failed records</p></div></div></td><td><div><div><p><code>maxFailedRecords</code></p></div></div></td><td><div><div><p><code>-1</code></p></div></div></td></tr><tr><td><div><div><p>Continues processing until reaching the maximum number of failed records</p></div></div></td><td><div><div><p><code>maxFailedRecords</code></p></div></div></td><td><div><div><p><code>integer</code></p></div></div></td></tr></tbody></table>

```xml
<batch:job jobName="Batch1" maxFailedRecords="0">
```

### Crossing the Max Failed Threshold

When a batch job accumulates enough failed records to cross the `maxFailedRecords` threshold, Mule
aborts processing for any remaining batch steps, skipping directly to the On Complete phase.

For example, if you set the value of `maxFailedRecords` to "10" and a batch job accumulates ten
failed records in the first of three batch steps, Mule does not attempt to process the batch through
the remaining two batch steps. Instead, it aborts further processing and skips directly to On
Complete to report on the batch job failure.

If a batch job _does not_ accumulate enough failed records to cross the `maxFailedRecords`
threshold, _all_ records – successes and failures – continue to flow from batch step to batch step;
use filters to control which records each batch step processes.

## See Also

- [Configuring Batch Components](https://docs.mulesoft.com/mule-runtime/latest/batch-filters-and-batch-aggregator)
