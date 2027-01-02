---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a93483089d369694e27a9db6b5c5ccb618788ac7ba297b0ab1dd1f401f811907
title: Batch Errors
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.12/batch-error-concept.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.12/batch-error-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ebd27fde1b426ec748f88a87cbc7c97ff541fa51f3fef30beccb46ebaff41fa5
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.12"
latest: false
---
---
product: Mule Runtime
version: 4.12
---

# Batch Errors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When a Mule app processes records through batch steps, record-level failures result in a
`BatchError` object associated with the failed record. You can use DataWeave functions and selector
expressions to inspect error details such as description, type, and stack trace. Starting with Mule
4.11, batch record errors replace exception-based tracking and wrap [Mule error](https://docs.mulesoft.com/mule-runtime/4.12/mule-error-concept)
objects with enhanced error data.

## Accessing Batch Errors

Within a batch step, you can access record errors using these DataWeave functions:

<table><colgroup><col> <col></colgroup><thead><tr><th>DataWeave Function</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><code>#[Batch::failureErrorForStep(String)]</code></p></div></div></td><td><div><div><p>Receives the name of a step as a String argument. Returns the <code>BatchError</code> object if the current record failed on that step. Otherwise, returns <code>null</code>.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getStepErrors()]</code></p></div></div></td><td><div><div><p>Returns a <code>Map&lt;String, BatchError&gt;</code> where keys are batch step names where the current record failed, and values are the corresponding errors.<br>If the record hasn’t failed in any step, returns an empty map (never <code>null</code>). The map doesn’t contain entries for steps in which the record hasn’t failed.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getFirstError()]</code></p></div></div></td><td><div><div><p>Returns the <code>BatchError</code> object for the first step in which the current record has failed. If the record hasn’t failed in any step, returns <code>null</code>.</p></div></div></td></tr><tr><td><div><div><p><code>#[Batch::getLastError()]</code></p></div></div></td><td><div><div><p>Returns the <code>BatchError</code> object for the last step in which the current record failed. Otherwise, returns <code>null</code>.</p></div></div></td></tr></tbody></table>

## Selector Expressions for Batch Errors

Batch errors are complex data types with several fields, such as a description and type. When
logging and handling batch errors, you can select values from any of these fields. This table shows
selector expressions for the first step in which the current record failed:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Field</th><th>Description</th><th>Selector Expression</th></tr></thead><tbody><tr><td><p>Description</p></td><td><p>A description of the problem.</p></td><td><p><code>#[Batch::getFirstError().description]</code></p></td></tr><tr><td><p>Detailed Description</p></td><td><p>A description of the problem, which can be the same or more extensive than the description field.</p></td><td><p><code>#[Batch::getFirstError().detailedDescription]</code></p></td></tr><tr><td><p>Type</p></td><td><p>A type that characterizes the problem and allows for routing within an error handler.</p></td><td><p><code>#[Batch::getFirstError().errorType]</code></p></td></tr><tr><td><p>Failing Component</p></td><td><p>The component where the error is generated.</p></td><td><p><code>#[Batch::getFirstError().failingComponent]</code></p></td></tr><tr><td><p>DSL Source</p></td><td><p>The DSL source of the component where the error is generated.</p></td><td><p><code>#[Batch::getFirstError().dslSource]</code></p></td></tr><tr><td><p>Error Message</p></td><td><p>An optional Mule message with error data (for example, HTTP response content for invalid status codes).</p></td><td><p><code>#[Batch::getFirstError().errorMessage]</code></p></td></tr><tr><td><p>Child Errors</p></td><td><p>An optional collection of inner errors, used by elements like Scatter-Gather to provide aggregated route errors.</p></td><td><p><code>#[Batch::getFirstError().childErrors]</code></p></td></tr><tr><td><p>Failure During Handling</p></td><td><p>Any error that occurs while handling this error.</p></td><td><p><code>#[Batch::getFirstError().failureDuringHandling]</code></p></td></tr><tr><td><p>Stack Trace</p></td><td><p>The Java stack trace of the exception.</p></td><td><p><code>#[Batch::getFirstError().stackTrace]</code></p></td></tr></tbody></table>

## Batch Error Types

Batch errors follow the same error type hierarchy as standard Mule errors. A special `MULE:BATCH`
error type exists for errors that arise during internal batch processing (rather than chain
execution) and don’t belong to any specific type.

## See Also

- [Mule Errors](https://docs.mulesoft.com/mule-runtime/4.12/mule-error-concept)

- [Batch Processing](https://docs.mulesoft.com/mule-runtime/4.12/batch-processing-concept)
