---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 31c359b3587d61dfd9617bf7d6a304c5355d4dbd55de36417157dd3364761f48
title: Asynchronous Processing on the Lightning Platform Decision Guide
collection: architect
version: next
locale: en-us
portal_url: https://docs.salesforce.com/architect/next/en-us/decision-guides/guides/async-processing.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/async-processing.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 65aac8d591fb3f00ec413b06eab1651cd31749054d190b1caccedd1b4d584a73
products:
  - Decision Guides
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Asynchronous Processing

Use this guide to choose the right Salesforce asynchronous processing approach for each use case.

## Guide Overview

This guide will help you evaluate the right approach for your asynchronous processing requirements on the Salesforce platform. It explains each approach, detailing the strengths and limitations of each. Most approaches are aligned with a product feature, but some approaches use multiple features in coordination. The guide includes use cases to highlight when to use each approach.

Asynchronous processing provides two major benefits for your architecture. First, it increases scalability because asynchronous processes have higher governor limits. Second, asynchronous requests execute in their own threads so users can do other work while the asynchronous tasks execute in the background.

Note that this guide focuses exclusively on choosing an asynchronous processing technology within the Salesforce Platform. Other resources to help your decision process are listed in the [Resources section](#resources).

## Products in Scope for this Guide

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/salesforce.svg" alt="Salesforce Platform"></td>
      <td>The <a href="https://www.salesforce.com/platform/agentforce-platform">Salesforce Lightning Platform</a> is a comprehensive, AI-driven platform that unifies employees, autonomous AI agents, company data, and applications into a single, trusted system to enhance productivity and customer experience. It enables the creation of an "agentic enterprise" by connecting Customer 360 apps, Data Cloud, and Slack for end-to-end automation.</td>
    </tr>
  </tbody>
</table>

This document does not cover technologies in other ecosystems such as MuleSoft, Informatica, Commerce Cloud, Tableau, and Marketing Cloud.

## Takeaways

- **Before using asynchronous processing, make sure that your use cases fit the pattern.** Asynchronous patterns have no SLA, are subject to multiple governor mechanisms, can have capacity limits defined based on licensing, and can cause processing delays due to the finite nature of the resources allocated to asynchronous infrastructure within the Salesforce Platform. Consider these limitations when using asynchronous processing in scenarios where a user requires a response from the system before they can continue with their work.
- **Asynchronous processing with Salesforce isn’t a solution for boundless scaling needs.** The Salesforce Platform doesn’t scale infinitely, and asynchronous patterns are subject to limitations. Asynchronous processing uses threads, which contain the contextual information that a CPU needs to execute a stream of instructions. Threads can run in parallel. The number of available threads in any CPU is limited, so the platform has mechanisms in place to use its available threads as efficiently as possible. The platform’s [flow control mechanism](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals#flow-control) prevents orgs from consuming too many threads and negatively affecting other orgs. The platform’s [fair usage algorithm](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals#fair-usage) also controls the number of threads that an org has available for each particular message type.
- **Account for events that can cause extreme loads.** When you design asynchronous processes, make sure they can predictably manage workload spikes and lulls. Consider how your implementation handles unexpected events, such as power outages, and design safeguards that mitigate data loss or loss of functionality.

## Product Comparison

This table outlines the tools that are available for asynchronous processing with Salesforce. Refer to this table to review each tool’s major characteristics during your decision-making process. See [Use Cases](#use-cases) and [Decision Points](#decision-points) for help choosing the right tools for your architecture.

<table style="border-color:white;overflow-x:scroll;">
  <thead>
    <tr>
      <th>Approach</th>
      <th>Description</th>
      <th>Skills Required</th>
      <th>Licenses and Limits</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Queueable Apex</b></td>
      <td>Use for processes that involve long-running database operations or external web service callouts. Queueable Apex offers features such as job IDs, support for non-primitive types, and job chaining.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">The number of licenses can increase the limits.</a></td>
    </tr>
    <tr>
      <td><b>Batch Apex</b></td>
      <td>Build complex, long-running processes that involve millions of records by dividing your record set and processing it in manageable chunks.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">The number of licenses can increase the limits.</a></td>
    </tr>
    <tr>
      <td><b>Scheduled Apex</b></td>
      <td>Execute Apex at a scheduled time defined by a cron expression. Although the act of scheduling Apex via the cron expression is an asynchronous process, the underlying code executes synchronously when the job starts.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm">The number of licenses can increase the limits.</a></td>
    </tr>
    <tr>
      <td><b>Apex Continuation Callouts</b></td>
      <td>Execute callouts from Apex methods running in a synchronous transaction context.</td>
      <td>Pro-code</td>
      <td>No</td>
    </tr>
    <tr>
      <td><b>Asynchronous Path (Record-Triggered Flows)</b></td>
      <td>Execute an operation that you want to run on its own time. Avoid mixed DML errors that occur when you update a value on a related record that isn’t part of the record that triggered a flow.</td>
      <td>Low-code</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">The number and type of licenses can increase the limits.</a></td>
    </tr>
    <tr>
      <td><b>Scheduled Path (After Commit Flows)</b></td>
      <td>Execute at a dynamically scheduled time after a triggering event, such as when a record is created, updated, or deleted.</td>
      <td>Low-code</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">The number and type of licenses can increase the limits.</a></td>
    </tr>
    <tr>
      <td><b>Scheduled Flows</b></td>
      <td>Execute a flow in the background at a specified time and at a repeated frequency (daily, weekly, or once) to perform actions on a batch of records.</td>
      <td>Low-code</td>
      <td><a href="https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&type=5">The number and type of licenses can increase the limits.</a></td>
    </tr>
    <tr>
      <td><b>Platform Event Triggers</b></td>
      <td>Loosely couple Salesforce with external systems and communicate between asynchronous components within the Salesforce Platform.</td>
      <td>Low-code + Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm">An add-on license is required for high-volume platform event use cases</a></td>
    </tr>
    <tr>
      <td><b>Change Data Capture</b></td>
      <td>Capture and process change events asynchronously after the database transaction is committed.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_allocations.htm">An add-on license is required to scale above baseline allocation.</a></td>
    </tr>
    <tr>
      <td><b>Bulk API</b></td>
      <td>Insert, update, upsert, query, or delete many records asynchronously and process the results later.</td>
      <td>Pro-code</td>
      <td><a href="https://developer.salesforce.com/docs/atlas.en-us.260.0.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm">There are limits.</a></td>
    </tr>
    <tr>
      <td><b>Lightning Actions</b></td>
      <td>Allow Lightning pages to interact with the server without forcing users to fully refresh the page.</td>
      <td>Low-code</td>
      <td>No</td>
    </tr>
  </tbody>
</table>

## Decision Points

This table contains an overview of points to consider as you decide which asynchronous tool to use.

<table>
  <tbody>
    <tr>
      <td><b>Skills Required</b></td>
      <td>Some of the tools outlined in this guide require code, while others can be configured declaratively. As you consider your options, think about the skillsets that your team members have. Keep in mind that even if developers are available for your initial implementation (through an implementation partner, for example), you may need to modify your solutions in the future. If your maintenance team lacks developers, a low-code option can be a better fit.</td>
    </tr>
    <tr>
      <td><b>Type of Platform Limits Enforced</b></td>
      <td>Determine the type of <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm">limits</a> that apply to the execution. As you design your solutions, think carefully about how the volume and frequency of transactions will count toward the governor limits for the chosen approach each day. Calculate the number of executions that will occur each day. Make sure that the calculated values fall within the limits associated with your selected tools.</td>
    </tr>
    <tr>
      <td><b>Latency</b></td>
      <td>Determine how quickly the results of processing will be available in the platform. For some approaches, the changes will be nearly immediate, whereas for others it may be minutes or hours.</td>
    </tr>
  </tbody>
</table>

## Use Cases

When you select a tool for asynchronous processing, first evaluate your organization’s requirements and available resources. Your goal is to select the tool or tools that minimize implementation and maintenance costs, but still ensure scalability and minimize your likelihood of limit violations. This goal is dependent on the technical considerations outlined previously, as well as the makeup of your team.

Consider an asynchronous ordering process in Salesforce. When an order is saved, it triggers a message to an external warehouse management system with special instructions for how to pack and ship an item. The user who places the order doesn’t need an immediate response from the warehouse management system, so the request can be sent asynchronously. The asynchronous processing allows the user to continue their work without waiting for a response.

For this use case, you might consider implementing with Apex. This approach will only work if you have Apex developers on your team who can maintain your pro-code solution. Otherwise, a declarative approach makes more sense. Also, keep in mind that different sets of [limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) apply to different tools.

This table lists common use cases in the left-most column, followed by a description. The _First Choice_ column provides the most typical approach used to satisfy such a use case, along with the rationale for the First Choice approach. Use this as a starting point in your analysis—the First Choice approach may have limitations that will not work for your use case.

<table>
  <thead>
    <tr>
      <th>Use Case</th>
      <th>Description</th>
      <th>First Choice Approach</th>
      <th>Rationale</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><b>High-performance batch processing</b></td>
      <td>Any automation that must process thousands or millions of records efficiently</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex provides rich APIs for interfacing with the platform and for raw speed.</td>
    </tr>
    <tr>
      <td><b>Data Cleansing Job</b></td>
      <td>A job that runs routinely, or on demand, that cleans data. Examples include de-duplication, address verification, or data consolidation.</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex provides rich APIs for interfacing with the platform and for raw speed.</td>
    </tr>
    <tr>
      <td><b>Nightly Rollup Job</b></td>
      <td>Job that computes rollup data at the end of a business day.</td>
      <td>Batch <b>Apex</b></td>
      <td>Batch Apex provides rich APIs for interfacing with the platform and for raw speed.</td>
    </tr>
    <tr>
      <td><b>Record-Triggered Logic</b></td>
      <td>Execute logic in response to a record update.</td>
      <td><i>Varies</i></td>
      <td>See our companion decision guide, <a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/record-triggered">Record Triggered Events Automation</a>. It includes a decision tree for asynchronous use cases, including Queueable Apex, Batch Apex, Scheduled Apex, Scheduled Flow, Async Path Flows, and Change Data Capture.</td>
    </tr>
    <tr>
      <td><b>Cascading Updates Through an Object Graph</b></td>
      <td>Allows a user’s save action to complete quickly, deferring cascading updates to other objects to run asynchronously.</td>
      <td>Queueable <b>Apex</b></td>
      <td>Queueable Apex has powerful chaining features that enable logic to divide a chain of updates into a series of asynchronous transactions.</td>
    </tr>
    <tr>
      <td><b>Record-Specific Scheduled Processing</b></td>
      <td>Automation at a future, dynamic date specific to the record (for example, 3 days before a close date).</td>
      <td><b>Flow</b> with a Scheduled Path</td>
      <td>Scheduled paths provide a unique strength to Flow, as the platform automatically handles the scheduling, cancellation, and rescheduling of these paths if the record's data changes.</td>
    </tr>
    <tr>
      <td><b>Invoking Multiple Slow External Services in Parallel</b></td>
      <td>During a synchronous execution, multiple external services are invoked in parallel to optimize overall execution time.</td>
      <td><b>Apex</b> Continuation Callouts</td>
      <td>Allowing multiple slow-running callouts to run in parallel minimizes the overall time to complete the work.</td>
    </tr>
    <tr>
      <td><b>Data Migration of Records from an External System</b></td>
      <td>Move large amounts of records into the Salesforce Platform from an external system. Either a one-time or regularly scheduled process.</td>
      <td><b>Bulk</b> <b>API</b></td>
      <td>This is the most efficient and limit-friendly approach for data migration.</td>
    </tr>
    <tr>
      <td><b>Execute Additional Logic on an External System</b></td>
      <td>Fire-and-forget pattern of notifying an external system of an event on the platform, then allowing that system to asynchronously process the event.</td>
      <td><b>Platform Events</b> or <b>Change Data Capture</b></td>
      <td>A pub-sub model works best here, and allows the external system to process the event when it is ready. See <a href="https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/event-driven">Event-Driven Architecture</a> for more details on this pattern.</td>
    </tr>
  </tbody>
</table>

The Use Cases table is a guide toward the best-fit approach for each use case. However, you’ll need to validate how well the First Choice technology fits the specific needs of your use case. In particular, determine whether the chosen approach can adhere to the governor limits for your org.

Once you have identified a candidate approach for your use case, the [Asynchronous Processing Fundamentals Guide](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals) can assist in fully vetting the solution.

## Resources

These additional resources can help with your decision process:

- Deep dive into each of the platform asynchronous technologies: [Asynchronous Processing Fundamentals](https://staging.architect.salesforce.com/docs/architect/fundamentals/guide/async-fundamentals)
- Choosing between Apex and Flow for record triggers: [Record-Triggered Events Automation](https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/record-triggered)
- Information about asynchronous integration patterns: [Event-Driven Architecture](https://staging.architect.salesforce.com/docs/architect/decision-guides/guide/event-driven)
