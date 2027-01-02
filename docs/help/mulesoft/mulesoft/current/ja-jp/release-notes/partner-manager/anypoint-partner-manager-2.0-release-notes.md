---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d71bf4e2ee893c17d620afa14051009780aa5d44710ad26a33135b625f118b08
title: Anypoint Partner Manager Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/partner-manager/anypoint-partner-manager-2.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/partner-manager/anypoint-partner-manager-2.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f550546a90f114ea1a22a8914ace0e805cdf9e0957fdf906bff0bb0de986a43b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Anypoint Partner Manager Release Notes

## [](#2-28-0)2.28.0

**November 17, 2026**

This version requires a runtime template update.

### What’s New

- You can now organize and deploy endpoint configurations into modular, independently scalable runtime applications called partitions. Use custom partitions to isolate high-volume or critical partner traffic from standard exchanges, allocate dedicated compute capacity per partition, and prevent connection bottlenecks. Custom partitions are supported for inbound SFTP and FTP endpoints, and for outbound AS2, SFTP, FTP, HTTP, and HTTPS endpoints.
- You can now inject dynamic, context-aware headers into outbound HTTP requests sent to external partner APIs or internal host applications. Partner Manager evaluates headers against the source message or transaction metadata, so you can meet partner-specific routing, authentication, and tracking requirements without custom code.
- You can now define custom business-level failure conditions to validate responses from outbound HTTP endpoints. If an external endpoint returns a success status code but the response contains an application or business error, Partner Manager marks the transmission as failed and shows the error reason in Activity Monitoring.
- Outbound HTTP and HTTPS send endpoints can now capture and store response bodies and status codes for successful and failed transmissions. You can view and download the returned responses from the transaction and message tracking views in Activity Monitoring.
- You can now define custom identifier qualifiers for X12 and EDIFACT to support proprietary partner identification schemes.
- You can now configure custom EDI standard versions and industry implementation code suffixes to support specialized interchange envelopes.
- You can now set up custom transaction types and upload user-defined schema files to parse, validate, and route custom EDI documents.
- You can now upload an SSH configuration override file to SFTP receive and send endpoints. Use the file to restrict or enforce specific key exchange algorithms, ciphers, host key algorithms, and message authentication codes (MACs) to match your partner’s security requirements on Java 17 runtimes.
- Partner Manager now decouples content storage from core processing and automatically recovers transaction payloads when the content storage service is temporarily unavailable. Partner Manager places payloads that fail to store in recovery queues and retries them in the background until storage recovers, so temporary outages no longer cause lost payloads. A built-in circuit breaker detects unhealthy storage and throttles retries to avoid overwhelming the recovering service. After storage is healthy, processing resumes and the backlog drains automatically.
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">If storage stays unavailable beyond the full retry window, Partner Manager routes the affected messages to a dead-letter queue (DLQ) instead of discarding them. After you resolve the issue, review and replay the messages in the DLQ. During prolonged outages, monitor the DLQ so that you can reprocess the queued messages.</td></tr></tbody></table>
- You can now specify a custom interchange control version number (ISA12) for outbound X12 interchange envelopes.
- You can exclude schema definitions from deployment responses in the Document Processing and Tracking services by using the `excludeSchemaInDeployments` parameter, which reduces response size.
- The environment upgrade process is more resilient when deployments have a missing template sequence.
- CloudHub 2.0 and Runtime Fabric deployments are more reliable. Partner Manager adjusts deployment watchdog timeouts and connector configurations, and retries to prevent deployment timeouts.
- Host-partner lookups skip unnecessary identifier scans during authorization.
- Counter and identifier lookups now have a query timeout.
- Partial database indexes on identifiers and active document flows speed up lookup queries.
- Partner Manager uses less memory because size-limited least recently used (LRU) caches store user profiles and authorization permissions.
- Notification banners reflect the Mule 4.6 end-of-support timeline.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.20.100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.29.200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.20.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.2
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.11.3
- Anypoint Connector for JMS (JMS Connector) 1.10.3
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.7.4 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.19.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Searching on the Activity page by transmission ID or message ID now succeeds when leading or trailing whitespace is present.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23099754</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you select a custom date range longer than 7 days on the Activity page, a warning now appears that the search is limited to 7 days, and the page shows 7 days of results. The maximum search window is still 7 days.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23920124</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A database deadlock no longer occurs on transmission and message update triggers during concurrent high-volume transactions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23458054</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A failed validation no longer leaves an orphaned document flow.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24148462</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The API no longer permits deleting a map that an active document flow uses.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24219440</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth token requests during message retrieval now use URL encoding to prevent authorization failures.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24125314</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound endpoint applications are no longer marked as updated in Runtime Manager if template publishing encounters an error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22919753</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The document processing service retries the object store refresh, which prevents intermittent failures when the first message arrives.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-24697339</p></td>
</tr>
</tbody>
</table>

## [](#2-27-1)2.27.1

**August 12, 2026**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.18.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.27.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.18.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-2)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.2
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.11.1
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.14
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.7.2 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgrades to CloudHub 2.0 applications no longer fail due to naming collisions across environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23687405</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP Java 17 endpoint templates now use SFTP Connector version 2.7.2 to prevent stale heartbeat connections from accumulating on servers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23744879</p></td>
</tr>
</tbody>
</table>

## [](#2-27-0)2.27.0

**June 26, 2026**

This version requires a runtime template update.

### What’s New

- You can now configure lookup tables to standardize how B2B message payloads are mapped between partner and internal data models. You can create composite key and cross-reference lookup tables, with integrity definitions, including key and mandatory, for business users to manage, and access the lookup data entries from your B2B data mappings in the runtime.
    
    For more information about configuring and managing lookup tables, see [partner-manager::lookup-tables-overview.adoc](#partner-manager::lookup-tables-overview.adoc).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.18.7</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.27.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.18.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-3)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.2
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.11.1
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.14
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.6.5 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">PDF generation quality for AI summaries of B2B data payloads is improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21744792</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AI summaries of B2B data payloads are improved to prevent text from being cut off.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21684725</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AI summaries of B2B data payloads now generate correctly regardless of the user’s organization permissions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22969312</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message flow links are now uniquely labeled per partner for screen readers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15464206</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Activity page now prevents pagination inconsistencies by ensuring new messages and transmissions aren’t loaded unless you explicitly refresh the results.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21320963</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Custom message attributes are now shown correctly for transmission scenarios that end in a failed state.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22242884</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RTFs clusters associated with all environments are now listed in the selection dropdown.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21614334</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Tracking updates are now reported correctly after a failure to sign an MDN response in certain compression scenarios.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21615522</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Repetition Separator</strong> option is now available when configuring EDI versions later than 4010.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21357023</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Creating an EDI configuration with an ID that already exists now returns a <code>409 Conflict</code> response instead of a <code>500 Internal Server Error</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22043583</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound message mapping errors are now displayed correctly even when the mapping doesn’t output the expected content type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20984628</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Adaptive compression now works correctly for CloudHub 2.0 inbound endpoints under certain conditions that previously caused failures.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22819794</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Adaptive compression now compresses messages correctly when the message sent to the queue is large.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-23018476</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Manage Deployments process now detects failures and reports issues correctly in migration rollback scenarios.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21525836</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Large replay batches no longer trigger Anypoint MQ rate limits.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21764442</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connected app names for Anypoint MQ now include the environment ID, preventing naming collisions across environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21782746</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Internal transmission reporting tasks are now recovered correctly in scenarios that previously caused them to hang.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20834743</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">New features that require a Mule runtime engine upgrade are now grayed out rather than hidden, so you can see what requires an upgrade.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-22863183</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users with only the <strong>View Activity</strong> permission can now successfully navigate the Activity page.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21723489</p></td>
</tr>
</tbody>
</table>

## [](#2-26-0)2.26.0

**March 17, 2026**

This version requires a runtime template update.

### What’s New

- You can now use AI to generate a summary of the message payload. Enable Einstein in your CloudHub or Runtime Fabric deployment settings to use this feature.
    
    For more information on using the AI summary feature, see [個別メッセージの追跡](https://docs.mulesoft.com/jp/partner-manager/latest/activity-message-tracking).
    
    For more information on enabling Einstein, see [CloudHub 1.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings), [CloudHub 2.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings), and [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.17.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.26.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.17.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-4)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Document Processing Service (DPS) runtime application is no longer deleted during specific migration scenarios, ensuring the service remains active if a deployment fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21139063</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The search filter on the <strong>Maps</strong> page now correctly shows all matching results.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21105459</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The AS2 inbound application no longer redeploys unnecessarily during map changes, target endpoint updates, or when redeploying an outbound message flow whose expected acknowledgment uses an AS2 endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21195421</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updating environment settings no longer resets a remapped MQ region, preventing subsequent deployment failures.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21042258</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>View Payload</strong> button in outbound transmission details now correctly opens the payload content when a Payload view URL is configured.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21313286</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Audit log payloads are now reduced when creating entities.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21077016</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target payloads are no longer saved as compressed to content storage in CloudHub 2.0 environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21448452</p></td>
</tr>
</tbody>
</table>

## [](#2-25-0)2.25.0

**January 29, 2026**

This version requires a runtime template update.

### What’s New

- Partner Manager now features a centralized Maps page where you can import, manage, and version DataWeave (.dwl) translation maps. This update allows you to apply mapping changes across deployed message flows by setting new versions as active without needing to upload the updated file to each message flow and redeploy. For more information, see [partner-manager::maps-overview.adoc](#partner-manager::maps-overview.adoc).
- You can now adaptively compress message payloads before they’re sent to Anypoint MQ to prevent processing failures. This optimization addresses scenarios where large XML files (near the 10 MB limit) expand due to encoding. For more information, see [CloudHub 1.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings), [CloudHub 2.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings), and [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings).
- You can now configure FTP and SFTP receive endpoints to skip empty files during processing. For more information, see [FTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive) and [SFTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.25.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.16.5</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-5)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Updating an X12 configuration in the UI no longer causes an error when the configuration was originally created via an API without a partner ID.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19135979</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Renaming an inbound message flow using a third-party AS2 connection no longer causes an invalid flow configuration error during deployment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20231427</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The application ingress URL displayed on HTTP and AS2 endpoints in CloudHub 2.0 now matches the deployment URL in Runtime Manager.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19639638</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Accessing a new environment without deployment settings in Partner Manager or Access Management no longer causes an internal server error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20219817</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deploying a new inbound message flow using an existing third-party AS2 connection no longer causes the AS2 inbound application to redeploy unnecessarily.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20231483</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configuring an HTTPS endpoint with the default port 443 no longer results in an incorrect base path or a missing URL in the UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19768952</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Messages with outbound delivery errors are now successfully stored in payload storage.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19639785</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A mismatch between the content type and payload in outbound messages no longer causes the message to get stuck in a processing loop.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20091731</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Detailed logs are now generated when custom EDI schema validation fails and the file is not written to disk.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19630808</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound templates for AS2, FTP, and SFTP now display specific failure reasons instead of generic error messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19581703</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now preserves custom URL path rewrites configured in Runtime Manager when the <strong>Preserve Public URL</strong> option is selected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20838447</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users with the appropriate role can now create endpoints that contain certificates.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20896207</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint settings are now applied correctly and applications are recreated for all deployments, even when obsolete templates are present during upgrades or migrations.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20812761</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound message attributes are now shown when mapping errors occur.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19812476</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When an SFTP server issues frequent connection resets, the CloudHub 2.0 outbound SFTP runtime application now reliably processes messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-21077401</p></td>
</tr>
</tbody>
</table>

## [](#2-24-5)2.24.5

**January 15, 2026**

This version doesn’t require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-6)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2 endpoints configured with the HTTP protocol now deploy correctly after CloudHub 1.0 to CloudHub 2.0 migration.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20391091</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Navigating to messages related to a transmission now works as expected and no longer results in an <code>Unable to load the content</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20684714</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Host</strong> field for CloudHub 2.0 environment settings no longer includes options for CloudHub 1.0 domains.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19812847</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message flow deployments no longer fail when a large number of applications are present in CloudHub 2.0 environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20833834</p></td>
</tr>
</tbody>
</table>

## [](#2-24-4)2.24.4

**December 18, 2025**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-7)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now preserves user-defined public URLs for AS2 or HTTP inbound endpoints in CloudHub 2.0 via an endpoint option.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20017417</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Custom message attributes for inbound transactions are now visible even when there is a mapping error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19812476</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The default search window for the Activity page is now set to the past three hours.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20517517</p></td>
</tr>
</tbody>
</table>

## [](#2-24-3)2.24.3

**November 11, 2025**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-8)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0 inbound templates are now working correctly with API Manager in Mule runtime 4.9.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20159059</p></td>
</tr>
</tbody>
</table>

## [](#2-24-2)2.24.2

**November 11, 2025**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-9)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager no longer generates duplicate ISA and GS Control Numbers in CloudHub 2.0 deployments using multiple replicas.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-20091679</p></td>
</tr>
</tbody>
</table>

## [](#2-24-1)2.24.1

**October 28, 2025**

This version doesn’t require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-10)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.1
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">FTP Connector is updated to version 2.0.1 and now ignores blank folder names for more stable processing.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19774360, W-19774360</p></td>
</tr>
</tbody>
</table>

## [](#2-24-0)2.24.0

**October 1, 2025**

This version requires a runtime template update.

### What’s New

- You can now select the domain when configuring Runtime Fabric deployment settings in Access Management. For more information, see [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings).
- You can now set a specific deployment path by selecting the app name substitution for AS2, HTTP, and HTTPS receive endpoints when deploying to Runtime Fabric. For more information, see [AS2 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-receive) and [HTTP および HTTPS 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-https-receive).
- EDIFACT global control numbers now support up to 14 characters. For more information, see [Global Control Numbers](https://docs.mulesoft.com/jp/partner-manager/latest/edifact-send-settings#global-control-numbers).
- You can now configure the base path for inbound AS2 endpoints when deploying to Runtime Fabric. As part of this feature, existing AS2 inbound endpoints are automatically migrated to the default `receive-as2` base path. For more information, see [AS2 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-receive).

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">To avoid conflicts, make sure you don’t have multiple HTTP inbound endpoints with the same base path and the <strong>Use base path as the ingress path</strong> checkbox enabled.</td></tr></tbody></table>

- CloudHub 1.0 to CloudHub 2.0 migration is now supported.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.24.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.15.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-11)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.1
- Anypoint Connector for FTP Connector (FTP Connector) 2.0.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.7
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.3 with Java 8 and 2.4.3 with Java 17
- Anypoint Connector for X12 (X12 Connector) 2.17.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message flows now show as expected in the message flows popup.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19484400</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now see the payload for failed transmission steps, which simplifies debugging and helps you pinpoint the exact cause of an error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17487158</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound HTTP messages now show the failure reason at the message level.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19250288</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Error messages are now clearer for payload storage configuration issues and other errors across Partner Manager.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19455311</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Failed payloads are now logged and persisted when XML or JSON schema validation fails.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19438092</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transmission statuses now accurately update to Error and no longer get stuck in the Processing state after multiple inbound X12 or EDIFACT validation failures.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-19312257</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The trash can icon in the <strong>Schema</strong> field no longer hides the first character of the schema file name when configuring a JSON or XML Target at Host message.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18895852</p></td>
</tr>
</tbody>
</table>

## [](#2-23-0)2.23.0

**August 19, 2025**

This version requires a runtime template update.

### What’s New

- Support for Mule runtime 4.9
    
    Partner Manager now supports Mule runtime 4.9, which uses Java 17 only. Proactive testing of your existing environments is needed to make sure they work as expected with Java 17.
    
    - Test your component versions to make sure they exhibit the same behavior with Java 17.
    - Test your existing SFTP connections that rely on insecure ciphers to make sure they work as expected with Java 17. The SFTP connector now supports a different list of ciphers compared to its Java 8 counterpart.
    
    Mule runtime 4.6 remains available, and Mule 4.6 templates continue to use SFTP Connector 1.x, providing a rollback option if needed. By testing your applications on Mule 4.9 now, you can identify and resolve potential issues ahead of the end of standard support.  
    See [CloudHub 1.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings), [CloudHub 2.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings), and [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings).
- CloudHub 2.0 deployments now support multiple replicas per Mule Application.
- You can now specify the scope for OAuth 2.0 authentication in HTTP send endpoints and the Payload Storage API. See [HTTP および HTTPS 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-https-send) and [ペイロードストレージ API の設定](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API).
- You can now use a URL as the query parameter value for HTTP send endpoints. See [HTTP および HTTPS 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-https-send).
- You can now configure the retry count and interval for SFTP and FTP send endpoints. See [SFTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target) and [FTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive).
- Partner Manager now allows you to use a hyphen as the secondary file name delimiter for AS2, SFTP, and FTP receive endpoints.
- Several libraries and connectors are updated across applications in the Mule runtime engine (Mule).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8, 4.9 with Java 17</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.14.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.23.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.14.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-12)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Paths can now be reused across HTTP inbound endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18722293</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now change the deployment target from CloudHub 1.0 to CloudHub 2.0 for organizations created before Partner Manager version 2.18.0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18715090</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 1.0 entitlements are no longer required for CloudHub 2.0 in Runtime Fabric settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18572633</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 vCore validation now works as expected during deployments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18395858</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>HTTPS</strong> option is now hidden in Partner Manager when creating AS2 Receive from Partners endpoints with CloudHub 2.0 because the option is now configured directly in CloudHub 2.0 instead of in Partner Manager.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18169399</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager no longer attempts to send data to the VM for recovery when Anypoint MQ returns a <code>413 - Payload Too Large</code> error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16895010</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>AccessGrant</code> is no longer removed when editing an inbound SFTP endpoint that uses Basic or Identity key authentication.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18811033</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployments no longer time out under certain circumstances.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18507276</p></td>
</tr>
</tbody>
</table>

## [](#2-22-3)2.22.3

**July 15, 2025**

This version doesn’t require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.22.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.5</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-13)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now allows you to create message flows with different custom schemas of the same EDI message type even if the message flows are configured with different third-party partners.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18892873</p></td>
</tr>
</tbody>
</table>

## [](#2-22-2)2.22.2

**June 5, 2025**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.22.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.5</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-14)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">All supported X12 version 4030 message types now show in the <strong>Message type</strong> dropdown.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18347930</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound AS2 messages with signatures that contain a non-standard carriage return no longer fail.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18489908</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Apply settings now work correctly for CloudHub 2.0 environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18438558</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Environment upgrades no longer fail in the first attempt due to Anypoint MQ queues.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18367471</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The replay and acknowledgment reconciliation task performance is improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18559313</p></td>
</tr>
</tbody>
</table>

## [](#2-22-1)2.22.1

**May 12, 2025**

This version doesn’t require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.22.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-15)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Issues preventing deployments to some CloudHub 2.0 regions are now resolved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18380406</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Payload view now works as expected in EU control plane environments for newly created payload storage configurations.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18382545</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The issue with creating AS2 and HTTPS send endpoints with port numbers from the partner profile page since the 2.22.0 release is now resolved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18403689</p></td>
</tr>
</tbody>
</table>

## [](#2-22-0)2.22.0

**April 25, 2025**

This version requires a runtime template update.

### What’s New

- CloudHub 2.0 support
    
    You can now select a CloudHub 2.0 private or a shared space as a deployment target type for Partner Manager runtime services. See [CloudHub 2.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings).
- Minimum Mule version
    
    You can now process cXML messages by setting the **Min Mule Version override** to 4.5.0 when configuring Partner Manager deployment settings in Access Management. The new option also unlocks runtime and DataWeave features in newer runtime versions via a feature flagging mechanism. See [CloudHub 1.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings), [CloudHub 2.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings), and [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings).
- Manage deployments
    
    You can now apply changes to your Partner Manager environment settings, like Mule runtime version, minimum Mule version, and Application capacity allocation, to all of your runtime applications by using **Manage deployments** on the Message Flows page.
    
    See [メッセージフローランタイムテンプレートのアップグレード](https://docs.mulesoft.com/jp/partner-manager/latest/upgrade-message-flows).
- Optionally skip source file deletion for FTP and SFTP inbound endpoints
    
    You can now skip source file deletion from FTP and SFTP endpoints when you connect with external servers that mark files as `read` after the first successful read and don’t allow clients to explicitly delete files. See [FTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive) and [SFTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target).
- Archive file deletion after three attempts
    
    To prevent duplicate file processing, the inbound FTP and SFTP runtime application now skips the archival steps after three failed attempts. Partner Manager logs the issue in the runtime application. See [FTP 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive) and [SFTP 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target).
- You can now include static query parameters in the URL of AS2 and HTTP send endpoints.
- Additional X12 message validation rules
    
    You can now configure these X12 receive validation settings on partner profiles:
    
    - Report non-fatal errors in acknowledgments
    - Report segment details
    - Truncate values exceeding the length limits
    - Include trailer segment details
    - Include ignored segments
    
    See [インバウンド X12 メッセージの受信設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/x12-receive-read-settings).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0 with Java 8</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.22.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.13.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-16)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for Anypoint MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now navigate to the messages list as expected when viewing transmission details for 997 acknowledgments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17709667</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Nonsearchable custom message attributes are no longer included in the <strong>Message attribute</strong> dropdown.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16799143</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound AS2 messages now deploy as expected for message flows with acknowledgments enabled.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17065605</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Date Range</strong> filter no longer fails to display all transmissions in the selected date range in some scenarios.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17395944</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Custom message attributes</strong> section no longer indicates there are no attributes when the section is collapsed, and attribute values are no longer truncated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17654456</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Messages no longer fail with message flow routing errors when associated message flows involving third-party connections are created via the Partner Manager platform API.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17114370</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The API response performance for deployments is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17067909</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound flows for CSV Target at Host message types no longer add extra columns for items in a list that use non-comma separators.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-18191895</p></td>
</tr>
</tbody>
</table>

## [](#2-21-1)2.21.1

**February 25, 2025**

This version requires a runtime template update.

### What’s New

- Anypoint MQ Connector is upgraded to version 4.0.12.
- The regular expression pattern for FTP and SFTP source paths now supports additional characters. See [FTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive) and [SFTP Receive Endpoint Settings](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target) for more information.
- UI improvements are made to the **Custom message attributes** section of the message details page. See [Tracking Individual Messages](https://docs.mulesoft.com/jp/partner-manager/latest/activity-message-tracking) for more information.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.12.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.21.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.12.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-17)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for MQ (MQ Connector) 4.0.12
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

## [](#2-21-0)2.21.0

**January 30, 2025**

This version requires a runtime template update.

### What’s New

- Identifier-based inbound routing
    
    You can now configure inbound message flows to route messages based on partner identifiers. See [Configure the Source Message Type](https://docs.mulesoft.com/jp/partner-manager/latest/create-inbound-message-flow#source-message-type) on the Creating Inbound Message Flows page for more information.
- API management for AS2 receive endpoints
    
    You can now use API Manager to manage AS2 receive endpoints and apply security, rate limiting, and policies to AS2 messages received from partners. See [AS2 送信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-send) for more information.
- AS2 send endpoint transfer mode
    
    You can now configure the transfer mode in AS2 send endpoint settings. See [Transfer Mode](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-as2-send#transfer-mode) on the AS2 Send Endpoint Settings page for more information.
- Support for additional EDI X12 versions
    
    You can now configure X12 message types with versions 2001, 2002, 2003, 2040, 8050.
- Support for EDIFACT syntax version 1
    
    You can now configure inbound and outbound EDIFACT messages with syntax **VERSION1**.
- Collapse custom attributes in outbound message details
    
    Custom message attributes that contain multiple values are now collapsed when viewing outbound message details. Click **Show attributes** to view the values. See [トランスミッションの追跡](https://docs.mulesoft.com/jp/partner-manager/latest/activity-tracking) for more information.
- UI improvements
    
    The Partner Manager UI is updated with improved accessibility features.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.12.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.21.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.12.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-18)Dependent Components Used

Partner Manager uses these dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.10.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.17.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If validation fails for an incoming X12 payload, the AK4-04 or IK4-04 Copy of Data Element is now truncated in the acknowledgment when the element exceeds the length limit.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17015642</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Technical contact details in partner profiles now appear correctly when expanded.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16916534</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Temporary files created while processing inbound AS2 messages are now deleted in all scenarios.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17216717</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound EDIFACT transmissions are now updated to an Overdue acknowledgement status when a <code>CONTRL</code> acknowledgement isn’t received in the configured timeframe.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15805308</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer create more than one message flow with different custom schemas of the same EDI message type for the same partner and receive endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16910795</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">To prevent inconsistencies in runtime application deployment, you can no longer deploy new message flows while another message flow is being deployed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16225937</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <a href="https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/partner-manager-v2-partners-api/minor/1.0/pages/home/">Partner Manager v2 Partners API</a> now validates the message type’s usage type when creating or updating message flows.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16222975</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer delete a Send to Partners endpoint that’s referenced in partner-level acknowledgement settings but isn’t used in a message flow.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12151754</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message flow change history and audit logs now show changes that have been made to a map in a message flow.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16904850</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment issues caused by service name collisions are now resolved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16686850</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound FTP and SFTP applications are no longer duplicated under certain circumstances.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16217615</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Partner Manager Tracking API now returns the correct response code when request payload or query parameter values are malformed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17322625</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Changes made to the <code>retry count</code> and <code>retry interval</code> settings in the Payload Storage API now persist and deploy to the runtime applications.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14026725</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The passing of date filter selection is improved when navigating between transmission and message list screens.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16769220</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The UI now updates the identifier for an outbound message flow when the message flow is created via an API that doesn’t have an identifier.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16892409</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer initiate a deployment via a modified endpoint configuration when an active deployment is in progress through a certificate assignment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16241955</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When redeploying inbound SFTP or FTP applications, endpoints are no longer polled at the same time that the application workers are switched.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16953183</p></td>
</tr>
</tbody>
</table>

## [](#2-20-7)2.20.7

**November 6, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.9</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.8</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-19)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.9.6
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Basic auth credentials are no longer removed from AS2 send endpoint configurations when onboarding a new AS2 partner without basic auth.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-17063147</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">OAuth authentication for the payload storage API now works as expected from API replication service, document processing service, and payload view from the UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16888673</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now supports managing Message disposition notifications (MDNs) without using the carriage return and line feed (CRLF) line ending option after the end MIME part.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16699708</p></td>
</tr>
</tbody>
</table>

## [](#2-20-6)2.20.6

**October 8, 2024**

This version doesn’t require a runtime template update.

### What’s New

- All new and existing runtime template application deployments now use Mule runtime version 4.6 (Long-Term Support, Java-8). For more information, see [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings) and [CloudHub 1.0 デプロイメント設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings).

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-20)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer delete Payload Storage API configuration via Partner Manager platform APIs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16854909</p></td>
</tr>
</tbody>
</table>

## [](#2-20-5)2.20.5

**September 25, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0, 4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.6</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.4</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-21)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Non-EDI files of different message types received via SFTP and FTP endpoints within close proximity of each other no longer fail to process.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16664082</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you deploy changes to the <strong>Username</strong> and <strong>Password</strong> fields in SFTP send endpoints, the runtime now reflects the changes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16433704</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <a href="https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/partner-manager-v2-partners-api/minor/1.0/pages/home/">Partner Manager v2 Partners API</a> now validates the endpoint usage type when creating or updating message flows.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16561479</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Custom EDI X12 and EDIFACT schemas for multiple message types, which multiple partners use to send data via a common third-party connection, now reflect correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16588387</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Custom TLS certificate validation is now applied to AS2 send endpoints that use basic authentication.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16634965</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager no longer references endpoints that are deleted from Partner-level acknowledgment settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12151754</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager environments that use Runtime Fabric as the deployment target can now deploy to Mule runtime 4.6.0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16597601</p></td>
</tr>
</tbody>
</table>

## [](#2-20-4)2.20.4

**September 9, 2024**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0, 4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-22)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment of new flows and modifications to existing flows no longer time out when certain conditions are present.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16675205</p></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime template applications fail to deploy on Mule runtime 4.6 in Runtime Fabric environments.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>None</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16597601</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>When you deploy changes to the <strong>Username</strong> and <strong>Password</strong> fields in SFTP send endpoints, the runtime does not reflect the changes.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Create a new send endpoint with the correct username and password and update the message flows to use the new endpoint configuration.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16433704</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-20-3)2.20.3

**August 27, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0, 4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-23)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">You must upgrade the runtime templates of your environment to 2.20.3 before you can begin using the new features in this release.</td></tr></tbody></table>

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sporadic issues that were causing acknowledgments not to be sent when duplicate checks occurred when having 997 and TA1 configured are now fixed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16565659</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multiple custom schemas for different base types within the same partner or third-party are now working correctly for EDIFACT and X12 message formats.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16553196</p></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule runtime 4.6 deployments are not deploying successfully in Runtime Fabric.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>None</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16597601</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-20-2)2.20.2

**August 22, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0, 4.6.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-24)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### What’s New

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">You must upgrade the runtime templates of your environment to 2.20.2 before you can begin using the new features in this release.</td></tr></tbody></table>

- Support for Mule 4.6.0
    
    Partner Manager runtime template applications now support Mule runtime version 4.6.0 via the Long-term Support (LTS) release channel.
    
    - While Mule runtime version 4.4.0 is under Standard Support, you can update the environment’s deployment settings manually on the **Partner Manager Settings** page in Access Management by setting the runtime version to **4.6 (LTS)**. After the update, apply the upgrade from the Message Flows page in Partner Manager to update your runtime applications to Mule 4.6.0. See [Runtime Fabric デプロイメントの設定](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings) for more information about updating deployment settings in Access Management.
    - After Mule runtime version 4.4.0 reaches the end of Standard Support, all new Partner Manager runtime application deployments and upgrades will default to Mule 4.6.0.

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule runtime 4.6 deployments are not deploying successfully in Runtime Fabric.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>None</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16597601</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-20-1)2.20.1

**August 20, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-25)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ Broker URLs are now correctly mapped for all regions in the runtime application templates.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-16428708</p></td>
</tr>
</tbody>
</table>

## [](#2-20-0)2.20.0

**July 24, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.20.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.11.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-26)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.9.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.9.0
- Anypoint Connector for JMS (JMS Connector) 1.8.8
- Anypoint Connector for MQ (MQ Connector) 4.0.6
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### What’s New

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">You must upgrade the runtime templates of your environment to 2.20.0 before you can begin using the new features in this release.</td></tr></tbody></table>

- This product has a refreshed UI.
    
    This new UI brings the product visually closer to the [new visual style of Salesforce](https://www.salesforce.com/blog/salesforce-cosmos-slds-2/) and enhances consistency, accessibility, and the user experience.
    
    Changes include a refreshed navigation, icons, and colors.
- Support for additional EDI X12 versions
    
    You can now configure X12 message types with versions 7060, 8010, 8020, 8030, and 8040.
- Character encoding override configuration
    
    You can now configure character encoding override for the following endpoints:
    
    - FTP and SFTP source endpoints that are configured on the <host> page. For more information, see [FTP 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-ftp-receive) and [SFTP 受信エンドポイント設定](https://docs.mulesoft.com/jp/partner-manager/latest/endpoint-sftp-receive-target).
    - AS2 inbound endpoints that are configured on a partner’s profile. For more information, see [AS2 インバウンドメッセージの受信設定の定義](https://docs.mulesoft.com/jp/partner-manager/latest/as2-encoding).
    
    For messages received via HTTP/s endpoints, the charset parameter in the HTTP request’s `Content-Type` header is now applied as the inbound document’s default encoding.
- Custom application properties
    
    Custom application properties configured in Runtime Manager for applications deployed via Runtime Fabric are now retained when upgrading or redeploying.
- Transaction updates performance
    
    The performance of transaction updates is improved.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>Business Document Key</code> field extracted from the reference mapping execution is now included in target files delivered to FTP and SFTP <strong>Target at host</strong> endpoints with a file name pattern containing the <code>BusKey</code> property.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13729500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer select <strong>latest</strong> when configuring the runtime version for Partner Manager in Access Management, but you can select a specific runtime version.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14497416</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The value in the <strong>Custom message attribute</strong> field is now truncated after 199 characters.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14793863</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When <strong>Custom X12 settings</strong> is selected in the <strong>X12 Settings</strong> section of an outbound message flow, Partner Manager now respects the value in the <strong>Substitution character</strong> field in the X12 Connector configuration. If the field is blank on the X12 Connector, then Partner Manager applies the substitution character configured on the partner profile.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14875596</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer modify the CloudHub deployment region for environments that contain active message flow deployments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14990783</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Runtime Fabric deployment settings in Access Management now show the same application size parameters that are configured in the Runtime Manager UI for Runtime Fabric deployments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14406928</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Runtime Fabric deployment settings in Access Management now show only the Runtime Fabric targets that are available for the selected environment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14794249</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Message flows</strong> page now loads successfully if the deployment settings for the environment in Access Management aren’t configured.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14970387</p></td>
</tr>
</tbody>
</table>

## [](#2-19-7)2.19.7

**June 14, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-27)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ISA11 repetition separator in the outbound functional acknowledgment is now mapped from the original inbound X12 data payload.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15962484</p></td>
</tr>
</tbody>
</table>

## [](#2-19-6)2.19.6

**May 30, 2024**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-28)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now supports additional X12-ISA identifier qualifiers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15762564</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Styling changes are made to dropdown lists to improve the look and feel of long descriptions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15804911</p></td>
</tr>
</tbody>
</table>

## [](#2-19-5)2.19.5

**May 16, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-29)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2 outbound messages no longer send an additional subject header with a null value.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15727463</p></td>
</tr>
</tbody>
</table>

## [](#2-19-4)2.19.4

**May 7, 2024**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-30)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The accessibility standards for screen readers in the Partner Manager interface are now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15534717</p></td>
</tr>
</tbody>
</table>

## [](#2-19-3)2.19.3

**April 10, 2024**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-31)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound EDI transmissions with multiple transactions now create multiple message records.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15270165</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The acknowledgement reconciliation process now waits for 35 minutes instead of 6 minutes for the corresponding outbound transmission record to be created before failing.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15306986</p></td>
</tr>
</tbody>
</table>

## [](#2-19-2)2.19.2

**March 11, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Starting with this version, the runtime version configuration in the Access Management settings for Partner Manager is updated to Mule 4.4.0. This defaults all Partner Manager deployments to that runtime version.</td></tr></tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-32)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The UI styles for the <strong>Select</strong> and <strong>View payload</strong> buttons are now fixed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14746447</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The batch reporting performance for outbound transmission messages is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14801233</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Substitution characters configured in custom validation settings for outbound X12 message flows are now honored.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14875596</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Payload view now works when the storage API uses a self-signed certificate for the TLS context.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14921046</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The handling of transmission recoveries for XML and JSON formats is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-15159433</p></td>
</tr>
</tbody>
</table>

## [](#2-19-1)2.19.1

**February 6, 2024**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-33)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The configuration for RTF application sizing is now consistent between Partner Manager and Runtime Manager.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14406928</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RTF configuration settings now show only those Runtime Fabrics that are associated with the selected environment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14659614</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Editing SFTP endpoints that use Basic and Identity Key authentication now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14838612</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Searching Partner Manager public APIs by using spaces and date filtering now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14872922</p></td>
</tr>
</tbody>
</table>

## [](#2-19-0)2.19.0

**January 25, 2024**

### What’s New

You must upgrade the runtime templates of your environment to 2.19.0 before you can begin using the new features in this release.

- Improved certificate management
    
    You can now select the type of certificate (private keypair, public certificate, or identity key) to add to the host, partner, or third-party connection profiles with a consistent experience.
- SSH identity-key-based authentication for SFTP endpoints
    
    You can now select the additional authentication types identity key and basic + identity key, to connect with internal and external SFTP servers that require SSH-key-based authentication. Previously, Partner Manager supported only basic (username, password) authentication for SFTP endpoints. You can also update identity keys and trigger the redeployment of the endpoints that use them.
- Improved TLS context for outbound AS2 endpoints
    
    You can now configure the TLS context in outbound AS2 endpoint configurations to use a self-signed SSL certificate or allow an insecure connection (recommended only for testing purposes). Previously, you could configure only CA-signed certificates for outbound AS2 endpoints.
- Support for additional EDIFACT versions
    
    You can now configure EDIFACT message types with versions s93a, d16a, d16b, d17a, d17b, d18a, and d18b.
- New **About** section for the host profile
    
    You can now add additional information such as your company’s logo, contact information, and more to your organization’s host profile.
- Custom application properties configured in Runtime Manager for CloudHub-deployed applications are now retained during upgrades and redeployments.
- You can now configure a substitution character in X12 **Send** settings to replace any characters in the outbound data payload that are used as other delimiter characters.
- You can now have multiple SFTP send endpoints with the same host, credentials, and path, but with different file naming patterns.
- Performance is improved for runtime applications deployed to Runtime Fabric.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.19.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.10.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-34)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.8.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for JMS (JMS Connector) 1.8.7
- Anypoint Connector for MQ (MQ Connector) 4.0.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.13.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment failures no longer occur due to an incorrect vCore balance check.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10551147</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer delete endpoints that are used only in the X12 or EDIFACT acknowledgment settings in a partner profile. This change prevents data processing issues.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13833027</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The transmissions search filter for the acknowledgment status <code>Sent</code> now shows matching search results.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13835609</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Self-signed certificates associated with payload storage endpoint configurations no longer remain linked to the endpoint after the certificate type is changed to a CA-signed certificate or insecure connection.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13875923</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The delete button is no longer enabled when search filters are applied in the <strong>Message Types</strong> section of the host profile.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14080953</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transmission recovery is no longer retried indefinitely when outbound AS2 transmissions fail.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14330423</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Search filters on the host page now handle spaces correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14397901</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The management of basic authentication credentials for outbound AS2 endpoints on Anypoint Platform is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14575004</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP inbound endpoint polling no longer hangs when JMS (ActiveMQ) connectivity is lost.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14765379</p></td>
</tr>
</tbody>
</table>

### Known Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 40%;">
<col style="width: 20%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Known Issue</th>
<th class="tableblock halign-left valign-top">Workaround</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>You must reenter the password when editing an SFTP endpoint that has the basic and identity key authentication type. Saving the changes with the password field left blank results in a deployment failure.</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>None</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14838612</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#2-18-7)2.18.7

**January 16, 2024**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-35)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The runtime service now has an extended timeout for Tracking API calls.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14801162</p></td>
</tr>
</tbody>
</table>

## [](#2-18-6)2.18.6

**December 11, 2023**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.5</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-36)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound transmissions with multiple messages now process correctly when custom message attributes are defined in the message type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14534597</p></td>
</tr>
</tbody>
</table>

## [](#2-18-5)2.18.5

**December 4, 2023**

This version requires a runtime template update if you deploy Partner Manager runtime applications to Anypoint Runtime Fabric.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-37)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Partner Manager runtime templates now use active-mq 5.15.16 because of security vulnerabilities with active-mq 5.15.15.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14495961</p></td>
</tr>
</tbody>
</table>

## [](#2-18-4)2.18.4

**November 6, 2023**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-38)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Partner Manager upgrade process no longer erroneously starts unrelated applications based on certain naming conventions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14315662</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Private port (when deploying to Anypoint VPC)</strong> checkbox now appears in the <strong>New Endpoint</strong> dialog when creating AS2, HTTP, and HTTPS receive endpoints. This issue was introduced accidentally in v2.18.2.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14426229</p></td>
</tr>
</tbody>
</table>

## [](#2-18-3)2.18.3

**November 1, 2023**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-39)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message flow deployments that reference the same endpoints are no longer left in a locked state, which prevented them from being deployed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14316022</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Some organizations that were previously unable to access Partner Manager under MuleSoft’s new usage-based pricing and packaging can now access it.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14406061</p></td>
</tr>
</tbody>
</table>

## [](#2-18-2)2.18.2

**October 24, 2023**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-40)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ regions are now set correctly when configuring new environments.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14352365</p></td>
</tr>
</tbody>
</table>

## [](#2-18-1)2.18.1

**October 17, 2023**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-41)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When saving environment-level deployment settings for older business groups, you no longer receive an error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14286942</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now applies custom EDI schemas to validations for messages sent to partners if the partners have multiple outbound message flows that use both custom and standard schemas.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14309676</p></td>
</tr>
</tbody>
</table>

## [](#2-18-0)2.18.0

**October 10, 2023**

### What’s New

This version requires a runtime template update.

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Starting with this version, on-premises standalone deployments are no longer supported.</td></tr></tbody></table>

### [](#enhanced-partner-manager-deployment-options)Enhanced Partner Manager Deployment Options

This release contains enhanced Partner Manager deployment options.

#### [](#runtime-fabric-deployment)Runtime Fabric Deployment

You can now configure Anypoint Runtime Fabric as a deployment target for Partner Manager. This enables you to execute B2B transaction-processing workloads in a Kubernetes cluster that you create, configure, and manage.

To leverage this new deployment option, you must set up an ActiveMQ messaging broker on your preferred infrastructure and configure the connection parameters in Partner Manager’s deployment settings.

The Runtime Fabric deployment option was validated on Amazon Elastic Kubernetes Service (EKS). Deploying Partner Manager runtime applications on other Runtime Fabric infrastructure is currently not supported.

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">When deploying Partner Manager runtime applications to Anypoint Runtime Fabric, the length of the AS2 keystore can’t exceed 1024 characters, which limits the algorithm option to <code>SHA1</code>.</td></tr></tbody></table>

#### [](#environment-level-deployment-settings)Environment-level Deployment Settings

You can now configure Partner Manager deployment settings such as the deployment target, runtime version, deployment region, and runtime capacity allocation at the individual environment level. In previous releases, you could configure deployment settings only at the business-group level.

#### [](#new-ui-for-configuring-deployment-settings)New UI for Configuring Deployment Settings

You now configure Partner Manager deployment settings in a new Access Management UI.

#### [](#more-information)More Information

For more information about Partner Manager deployment options, see [Deploying Partner Manager Runtime Apps](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-partner-manager).

### [](#other-enhancements)Other Enhancements

- The deployment of each environment is now shown on the Partner Manager <host> page.
- You can now remove schema files that are attached to previously-configured JSON and XML message types if you don’t need schema validation on payloads.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.18.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.9.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-42)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer use the same character for more than one purpose when configuring inbound CSV message types.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13577974</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">View payload links in the message details view are now easy to click, even when the corresponding file name is very long.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13695625</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The error response code when Access Management authentication is down is now correct.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13806543</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now applies schema validation to transactions in outbound message flows with JSON or XML as the target message format when a schema file is attached to the message type definition.
 <br>
 <br>
Because this type of validation did not happen in earlier releases, the transactions in existing message flows of this type might fail if the message payload fails during schema validation. If you believe that this could happen, consider removing the schema file association in the message type definition.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13915947</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The outbound AS2 runtime application is now updated when you deploy a message flow after a host AS2 keystore update.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13968139</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Functional Acknowledgements (997) generated in response to inbound EDI X12 interchanges with more than one functional group are no longer duplicated.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13993209</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound messages no longer get stuck in the <code>Processing</code> status after they are delivered successfully to the target endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-14049820</p></td>
</tr>
</tbody>
</table>

## [](#2-17-0)2.17.0

**July 27, 2023**

### What’s New

You must upgrade the runtime templates of your environment to 2.17.0 before you can begin using the new features in this release. These features are available only for CloudHub runtime deployments.

### [](#transmission-replay)Transmission replay

- You can now replay failed or successfully-delivered B2B transmissions.
    
    When you replay a transmission, Partner Manager reprocesses the source payload as if it was received from the source again. The transmission goes through the validation, acknowledgement, transformation, and routing steps configured in the message flow at the time of replay.
- Original transmissions that were replayed at least once and transmissions and messages that were created due to a transmission replay have indicators to help you understand the user actions performed on the transmissions.
- You can navigate between the original transmission record and its associated replayed transmission records.
- You can filter the transmission search results to show only the transmissions that contain at least one replay.
- Platform administrators can see the history of user actions related to repalying transmissions in the Anypoint Access Management audit logs.

### [](#csv-delimited-file-support)CSV (Delimited) File Support

- You can now configure CSV as the message format for all usage types: Receive from partners, Target at host, Source at host, and Send to partners.

### [](#acknowledgement-status-enhancements)Acknowledgement Status Enhancements

- When a functional acknowledgement received from a partner contains the error code `E`, the corresponding outbound transmission’s ack status is set to `Accepted with errors`.
- When a functional acknowledgement received from a partner contains the error code `P`, the corresponding outbound transmission’s ack status is set to `Partially accepted`.
- When Partner Manager can’t deliver the functional acknowledgement for an inbound transmission, the ack status of the transmission is set to `Failed to send`.

### [](#other-enhancements-2)Other Enhancements

- You can now configure hex codes as separator characters for outbound EDIFACT and X12 messages. You do this either from the partner’s profile or via custom settings in outbound message flows.
- You can now configure JSON and XML message types without an associated schema.
    
    When processing message payloads for message types that don’t have an associated schema, no schema validation is performed.
- Partner Manager now streams the data when it loads large message payloads to the payload view of the UI.
- Partner certificate statuses and related color coding are improved.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.8.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.17.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.8.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-43)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.2.0
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The runtime template upgrade process no longer involves multiple redeployments of the same endpoint application. This results in faster upgrade completions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550475</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can no longer use spaces when configuring the base path of HTTP receive endpoints because the use of spaces in this context can cause errors.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12276497</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoints that were just edited no longer disappear from the current list view.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11866200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now validates the formatting of host names specified in SFTP and FTP endpoint configurations.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12731777</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now persists a payload received via FTP as a failed transmission if the filename prefix doesn’t match a configured message type.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13081180</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now compresses schema files when storing them in an object store. This enables the support of large schemas.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13536066</p></td>
</tr>
</tbody>
</table>

## [](#2-16-2)2.16.2

**July 5, 2023**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0, 4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.7.3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.7.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-44)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now generates a valid functional acknowledgement for an EDI v003010 transaction.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12776825</p></td>
</tr>
</tbody>
</table>

## [](#2-16-1)2.16.1

**June 27, 2023**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0, 4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.7.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.7.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-45)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.11.0

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When reconciling an inbound 997 functional acknowledgment, Partner Manager now uses the function group ID to match the corresponding outbound transaction.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12776539</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When deploying an inbound message flow for a new partner with an AS2 receive endpoint, the AS2 inbound runtime application is now updated with the certificate of the partner or third-party connection.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13085911</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The date picker now works in the Firefox browser.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13204965</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The message type filtering on modal selections now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13608847</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The segment line ending field for an Edifact outbound configuration now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13609095</p></td>
</tr>
</tbody>
</table>

## [](#2-16-0)2.16.0

**May 2, 2023**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3.0, 4.4.0</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.7.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.16.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.7.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-46)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.3.2
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.9.1

### What’s New

### [](#search-filter-enhancements)Search Filter Enhancements

- You can now search by either transmission ID or message ID in the messages search page.
- You can now search by transmission ID in the transmissions search page.
- You can now navigate from the transmissions list and transmission details pages to the messages list page to view the list of messages contained within the same transmission.

### [](#source-message-attributes)Source Message Attributes

Attributes such as the source file name, protocol, size, and headers, along with the transmission ID and message ID are now available in a predefined variable named `b2bMessageContext`.

The attributes in `b2bMessageContext` are accessible during the execution of the message type reference mapping and the transformation mapping within the message flow execution.

### [](#other-enhancements-3)Other Enhancements

- The new **Associated reference identifier** field on the New Endpoint dialog enables you to associate a partner reference ID with SFTP and FTP Receive from Partners endpoints that receive non-EDI messages.
    
    If configured, the partner reference ID is available in the `b2bMessageContext` variable. Partner Manager uses the ID to route the message via the appropriate message flow when it executes the message type reference mapping.
- The new **Associated message type** field on the New Endpoint dialog enables you to associate a static message type with SFTP and FTP Receive from Partners endpoints that receive non-EDI messages.
    
    Specifying an associated message type overrides the need to prefix the file names with the message type ID. All files received via the endpoint are treated as the configured message type, regardless of the file name prefix.
- The activity search time period selection now has a new date-time picker.
- The new **Retry interval** and **Maximum retry attempts** fields on the New Endpoint dialog enable you to configure the retry interval and count for HTTP and HTTPS Send to Partners endpoints.
- The new **Acknowlege every transaction** field in the X12 receive settings on the partner page enables you to configure a validation rule that requires Partner Manager to generate detailed acknowledgements.
    
    These acknowledgements include a separate AK2/AK5 (997) segment for every received transaction set, even when all transactions are accepted.
- The new `expandCustomAttributes` query parameter is now available to use when calling the Partner Manager Tracking API messages resource. Set the parameter to `true` to receive the custom message attributes within the API response.
- Performance in JSON and XML message processing and schema validation steps is now improved.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sporadic JSON and XML schema validation errors no longer occur.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10735624</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager now creates message records when outbound transactions fail in validation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11294561</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The AS2 certificate expiry date is now enforced when processing inbound and outbound AS2 messages so that Partner Manager rejects transmissions after the certificates expire.
<br>
<br>
You can disable the <strong>Enforce AS2 certificate expiration date</strong> field in the global AS2 receive and send settings in the host profile if your organization doesn’t need to enforce the expiry date.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11764062</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now select HTTPS send endpoints with self-signed SSL certificates when editing an existing message flow.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12214761</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Technical Acknowledgement (TA1) section no longer shows as <code>Processing</code> when there is no actual TA1 sent in response to inbound EDI X12 transactions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12266629</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Changes to certificate configurations in the payload storage API configuration now take effect in the runtime services.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12500180</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The character encoding override in EDIFACT receive settings now enables the processing of inbound data payloads with certain non-printable characters.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12659240</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Receive from Partners endpoint name is now displayed even when there are errors processing the received data payload.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12685704</p></td>
</tr>
</tbody>
</table>

## [](#2-15-3)2.15.3

**April 13, 2023**

This version does not require a runtime template update.

### [](#compatibility-47)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3, 4.4</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-47)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.9.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The performance of tracking updates is improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12733721</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The default connection timeout values for FTP and SFTP receive endpoints is increased.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-13004882</p></td>
</tr>
</tbody>
</table>

## [](#2-15-2)2.15.2

**March 22, 2023**

This version requires a runtime template update.

### [](#compatibility-48)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3, 4.4</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.2</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-48)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.9.1

### What’s New

- Fonts in the GUI are updated to improve legibility, localization, and site performance.

## [](#2-15-1)2.15.1

**March 6, 2023**

This version requires a runtime template update.

### [](#compatibility-49)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3, 4.4</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-49)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.9.1

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Deploy</strong> button is no longer enabled for endpoints with no updates.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12450398</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgrading from versions older than 2.15 no longer results in sporadic partner identification errors during the upgrade.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12461023</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Translated payloads with SFTP, FTP, HTTP, and HTTPS target endpoints are now visible even when there are failures in delivering the files to the endpoint.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12486096</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Changes in the certificate settings of the payload storage API configuration now get deployed to the runtime service when a message flow is deployed.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12500162, W-12500180</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Clicking the browser’s Back button after switching from the Transmissions view to the Messages view no longer causes an error.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12556405</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Changes made to the <strong>Deploy HTTP/AS2 apps to private port</strong> option on the Partner Manager Settings page in Access Management are now saved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12588215</p></td>
</tr>
</tbody>
</table>

## [](#2-15-0)2.15.0

**January 24, 2023**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3, 4.4</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.15.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.6.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-50)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.1
- Anypoint Connector for FTP Connector (FTP Connector) 1.8.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.7.1
- Anypoint Connector for MQ (MQ Connector) 3.1.7
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.6.0
- Anypoint Connector for X12 (X12 Connector) 2.9.1

### What’s New

- You can now update endpoint configurations and deploy the changes with simple steps.
    
    Note: Before making endpoint updates, you must upgrade your runtime templates to the latest version.
- Inbound HTTP endpoint applications now return the unique Partner Manager transmission ID in the HTTP response header, `x-apm-trx-id`.
- Partner Manager is now compatible with Mule runtime 4.4.
    
    Note: To deploy your applications with Mule runtime 4.4, you must explicitly select Mule runtime 4.4 in the **Use latest version** option in the Partner Manager Settings page.
- Seconds are now shown in transmission and message views.
- Improvements in overall UI and cache performance in runtime applications for environments with a high volume of partners.

### [](#upgrading-to-mule-runtime-4-4)Upgrading to Mule Runtime 4.4

Partner Manager 2.15.0 is compatible with Mule 4.4.

To take advantage of the new features and fixed issues, upgrade to the latest Partner Manager templates, and deploy runtime applications with Mule 4.4:

1. In Access Management, go to **Partner Manager Settings** and select either **Use latest version** or **4.4.0**.
2. In Partner Manager, from a non-production environment, in the **Message Flows** page, click **Upgrade deployments** to upgrade to the latest templates.
3. Run the necessary validation tests for your apps.
4. Repeat Step 2 in the production environment to deploy your runtime apps to production.

If you don’t want to move your apps to Mule 4.4 at this time, you can follow the previous steps 2-4 to upgrade the runtime templates only and stay on Mule 4.3. Then, when you are ready to deploy your apps on Mule 4.4:

1. In Runtime Manager, individually update each application to 4.4 in a non-production environment.
2. Run the necessary validation tests for your apps.
3. After the tests complete successfully, in Runtime Manager, individually update each runtime application to 4.4 in the production environment.
4. In Access Management, go to **Partner Manager Settings** and select either **Use latest version** or **4.4.0**.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDIFACT Write errors now display in the <strong>Activity</strong> view.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10979350</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The HTTP outbound endpoint now sets the proper EDI content-type for acknowledgements.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11625856</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DPS now successfully processes message flows for message types that contain many message flows.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12353584</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API <code>/endpoints</code> operation now works as expected when sending the <code>id</code> field in the request body.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11762359</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pagination headers in endpoints are now forwarded as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11836174</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now open activities and endpoint details in orgs that contain many transmissions and endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12390876</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">New endpoints are now shown on the partners view without having to refresh the window.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12276355</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Incremental numbers for keystore names are now displayed correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-12273189</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message types with empty mappings can no longer be created.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11989574</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Granular permissions are now handled properly in the UI.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10728666 / W-10550424</p></td>
</tr>
</tbody>
</table>

## [](#2-14-3)2.14.3

**November 29, 2022**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.14.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-51)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue Resolution</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When you select an AS2 receive endpoint for an inbound message flow, third-party names now load faster than previously.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550219</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Partners and Message Flow pages now load faster than previously.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11954939</p></td>
</tr>
</tbody>
</table>

## [](#2-14-2)2.14.2

**October 17, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.2</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.14.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.1</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-52)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <code>View Host, Partners and Message Flows</code> user permission now works as expected.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11801440</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The performance of partner profile retrieval for AS2 endpoints has improved to prevent timeouts.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11810082</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound functional acknowledgements now get reconciled with the corresponding outbound messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11831508</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message flows with HTTP Send endpoints no longer have issues deploying to the EU control plane.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11894143</p></td>
</tr>
</tbody>
</table>

## [](#2-14-1)2.14.1

**October 3, 2022**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.14.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-53)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The performance for retrieving message types in large environments is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11766796</p></td>
</tr>
</tbody>
</table>

## [](#2-14-0)2.14.0

**September 12, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table> <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Runtime service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Document processing service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Replication service</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.14.0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint services</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3.5.0</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-54)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.7.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### What’s New

You can now use the following EDI versions when configuring partner message types:

- **X12 UCS**: 003010UCS, 003020UCS, 003030UCS, 003040UCS, 003050UCS, 003060UCS, 003070UCS, 004010UCS, 004020UCS, 004030UCS, 004040UCS, 004050UCS, 004060UCS, 005010UCS, 005020UCS, 005030UCS, 005040UCS
- **X12 VICS**: 003010VICS, 003020VICS, 003030VICS, 003040VICS, 003050VICS, 003060VICS, 003070VICS, 004010VICS, 004020VICS, 004030VICS, 004040VICS, 004050VICS, 004060VICS, 005010VICS, 005020VICS, 005030VICS, 005040VICS
- **EDIFACT**: D96B

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users can now use the greater-than sign character (&gt;) as a data element separator.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11102644</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users can now consistently select values from the AS2 <strong>Sender</strong> drop-down menu.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11606268</p></td>
</tr>
</tbody>
</table>

## [](#2-13-1)2.13.1

**August 16, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-55)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.6.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can now configure an EDIFACT identifier without an associated qualifier by selecting <strong>NONE: Not used</strong> in the <strong>Qualifier</strong> field.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11032400</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Content-Type header on an outbound HTTP call is now sent with the correct values.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11386502, W-11437993</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Inbound EDIFACT messages received via FTP in on-premises runtimes are now processed correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11529737</p></td>
</tr>
</tbody>
</table>

## [](#2-13-0)2.13.0

**July 20, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-56)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.6.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### What’s New

You can now update your organization’s AS2 keystore with a new certificate and private key pair when the certificate is about to expire.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The status of inbound EDI messages that fail to parse is now set to <code>Failed</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550091</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users can now create an outbound message flow when the message flow’s reference ID stops being used in another message flow. Partner Manager previously rejected outbound message flows under these circumstances.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550390</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">In customer-hosted Mule runtimes, the content type is now sent on outbound HTTPS calls.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11330247</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The status of outbound transmissions that failed due to connectivity issues no longer shows as <code>Processing</code> in the messages view.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11302565, W-11352396</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Clicking <strong>Source payload</strong> and <strong>Target payload</strong> on the message details page now opens the payload in a separate browser tab when a payload view URL is configured in the payload storage settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11367736</p></td>
</tr>
</tbody>
</table>

## [](#2-12-0)2.12.0

**June 22, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-57)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.6.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### What’s New

#### [](#custom-message-attributes)Custom Message Attributes

You can extract key fields from messages processed by Partner Manager in Mule runtime engine and define them as custom message attributes that users can search. For example, you can extract order numbers and invoice numbers from transactions and define them as custom message attributes.

You can upload a DataWeave file that maps custom attributes when defining the Receive from Partners and Source at Host message types.

#### [](#messages-view)Messages View

The **Activity** page now provides a message-level view that displays individual transactions contained within the same X12 or EDIFACT interchange as separate records in a tabular format.

The message-level view enables you to view the post-translated payloads of the inbound messages in the message details page. The view includes a filter that enables you to search for a specific custom message attribute label and value, such as an order number or an invoice number. The search results include all of the messages that contain attributes that match the search criteria.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sporadic issues in which AS2 inbound messages fail in customer-hosted Mule runtimes no longer occur.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10936394</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Selecting a valid value for the <strong>Test Indicator</strong> field in the EDIFACT send settings no longer causes transactions to fail in Mule runtime.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11019452</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The load times of partners, message flows, and activity pages are now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11208963</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The activity status no longer shows an unknown error when every transaction in an incoming EDI interchange fails validation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11233322</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sporadic issues when processing files from FTP receive endpoints in customer-hosted runtime environments no longer occur.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-11308281</p></td>
</tr>
</tbody>
</table>

## [](#2-11-1)2.11.1

**May 23, 2022**

This version requires a runtime template update for customer-hosted runtime environments.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-58)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.6.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">XML messages received via HTTP endpoints in customer-hosted runtimes no longer fail in the schema validation step.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10962247 and W-11092812</p></td>
</tr>
</tbody>
</table>

## [](#2-11-0)2.11.0

**April 21, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-59)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.6.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.8.2

### What’s New

- You can now enable code set validations for inbound and outbound EDI X12 and EDIFACT messages exchanged with partners.
- When viewing raw EDI message payloads without line breaks between segments, you can now wrap the payload by specifying the segment delimiter character.
- You can now configure a segment line ending character to apply to the last segment of outbound X12 and EDIFACT payloads.
- You can now change the number of results shown per page on the following pages:
    
    - Activity
    - Partners
    - Message flows
- You can now use the **Back** button to navigate from the transmission details page back to the search results page without losing the search context.
- The unique transmission ID of Partner Manager is now visible on the transmission details page.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When calling the payload storage API from Mule runtime engine, local retries are now more reliable.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10883633</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Improved navigation between pages in the transaction activity screen.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550023</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Original name of the reference mapping file in the message type definition is now retained.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550162</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transaction activity search performance is now improved.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10809387</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Transmission steps are now displayed in the correct order.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550336</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security level configurations are now enforced when creating AS2 receive endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550076</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2 endpoint URLs are now consistent.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550112</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Message type names are now validated correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550396</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pagination under high load now works correctly.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10550023</p></td>
</tr>
</tbody>
</table>

## [](#2-10-4)2.10.4

**March 23, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-60)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.5.2
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.7.3

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Changes in Payload Storage API configurations now take effect when a message flow is deployed successfully.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-3940</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime applications are now redeployed only when the referenced AS2 endpoint has a dependency on a new certificate that is not in the runtime application. Previously, inbound and outbound AS2 runtime applications were redeployed with the deployment of every message flow that referenced AS2 endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6050</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Improved the ability of the message flow deployment service to detect possible issues with incomplete build files.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6186</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Validation errors that occur in the X12 <strong>Write</strong> operation are now shown in the <strong>Activity</strong> screen.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6298</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Endpoint names are now included in the runtime application logs for FTP Receive endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6337</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Filters no longer get lost when you navigate between pages in the <strong>Activity</strong> screen.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10782902</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Functional acknowledgements (997) generated for inbound X12 messages now use the delimiter characters configured in the partner’s X12 send settings.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10842929</p></td>
</tr>
</tbody>
</table>

## [](#2-10-3)2.10.3

**February 16, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-61)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.5.2
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.7.3

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Sporadic issues no longer occur with transmission status updates in the control plane or with the API replication service when there are high message volumes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">W-10668852</p></td>
</tr>
</tbody>
</table>

## [](#2-10-2)2.10.2

**February 11, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-62)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.5.2
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.7.3

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Some MDNs with binary encoding failed to process and did not properly persist in payload storage.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6345 and B2BSOLUT-6384</p></td>
</tr>
</tbody>
</table>

## [](#2-10-1)2.10.1

**January 7, 2022**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-63)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.5.2
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.7.3

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner-specific endpoints did not always appear in the endpoint selector window due to caching issues.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6107</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Binary message disposition notifications (MDNs) received by AS2 send endpoints were not persisted in payload storage.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6199</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SFTP and FTP send endpoint apps failed when writing files to the root directory.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6295</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">When navigating to the <strong>Message flows</strong> page by clicking a message flow count link on the <strong>Partners</strong> page, the <strong>Message flows</strong> page listed the message flows for all partners. It should have only listed the message flows for the partner associated with the link.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6304</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upgraded library dependencies for EDIFACT EDI Connector and the X12 EDI Connector.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6315</p></td>
</tr>
</tbody>
</table>

## [](#2-10-0)2.10.0

**December 17, 2021**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-64)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.4.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.6.4

### What’s New

- Partner Manager now paginates lists on the following pages, making it easier to navigate across all transactions, partner configurations, and message flow configurations:
    
    - **Activity** page
    - **Partners** page
    - **Message flows** page
- You can now configure basic (username and password) authentication on AS2 send endpoints to meet partner requirements.
- You can now configure AS2 receive endpoints with the HTTP protocol for deploying to CloudHub.

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Improved the integration with Anypoint Security secrets manager for storing secured configurations and certificates.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6146</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Improved the circuit breaker mechanism in the API replication service template to support longer downtimes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6256</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Improved the runtime templates for on-premises deployments.</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

## [](#2-9-2)2.9.2

**November 12, 2021**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-65)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.4.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.6.4

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">In some cases, the X12 functional acknowledgement reconciliation used the interchange control number instead of a group control number to match outbound messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5902</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager sent sync message disposition notifications (MDNS) and async MDNs when the sender explicitly requested async MDNs for AS2 inbound messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6054</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager did not send EDIFACT CONTRL acknowledgements when received messages failed in validation.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6106</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AS2 outbound messages that did not request receipts expected MDNs in response.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6151</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Partner Manager did not set security level requirements for AS2 receive endpoints created prior to release 2.9.0.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6212</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Activity</strong> page hung when selecting a <strong>From Date</strong> value seven days before the daylight savings time change date.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6222</p></td>
</tr>
</tbody>
</table>

## [](#2-9-1)2.9.1

**November 2, 2021**

This version requires a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-66)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.4.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.6.4

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Some partners were unable to process AS2 messages sent from Partner Manager.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6194</p></td>
</tr>
</tbody>
</table>

## [](#2-9-0)2.9.0

**October 28, 2021**

This version requires a runtime template update.

### What’s New

- Partner Manager now supports JSON and XML formats as Receive from partners and Send to partners message types.
- You can now receive inbound B2B transactions from partners via HTTP and HTTPS endpoints.
- You can now use API Manager to secure and govern Receive from partners and Source at host HTTP and HTTPS receive endpoints.
- You can now specify security level requirements for AS2 receive endpoints so that Partner Manager rejects incoming messages that are not signed or encrypted.
- The Content-Type header is now passed on payloads sent to AS2, HTTP, and HTTPS endpoints.
- Inbound and outbound AS2 Message Disposition Notifications (MDNs) are now visible on the Activity page.
- You can now configure a secondary payload storage API URL that you can use to view the payload on the Activity page if the payload storage API is restricted to your internal network.
- Partner Manager now supports using a group control number as a property placeholder for send endpoint file naming patterns.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-67)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 6.2.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.4.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.6.4

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API key authentication was not enforced as configured in HTTP or HTTPS receive endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5827</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configured AS2 outbound file name and subject headers were not sent to partner endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5941</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime AS2 apps were not updated when new certificates were assigned in the partner profile.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5989</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The message flow runtime upgrade process was automatically triggered under some conditions.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6013</p></td>
</tr>
</tbody>
</table>

## [](#2-8-6)2.8.6

**October 1, 2021**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-68)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Under certain conditions, Partner Manager left message flows in an inconsistent state.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-6023</p></td>
</tr>
</tbody>
</table>

## [](#2-8-5)2.8.5

**September 28, 2021**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-69)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The outbound AS2 service failed to parse the binary-encoded MDNs returned by partners.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5983</p></td>
</tr>
</tbody>
</table>

## [](#2-8-4)2.8.4

**September 14, 2021**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-70)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users could not upgrade earlier environments that contained references to inactive endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5899</p></td>
</tr>
</tbody>
</table>

## [](#2-8-3)2.8.3

**September 9, 2021**

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-71)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Some inbound X12 transactions within batched interchanges were failing with a processing initialization failure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5886</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Translated outbound EDI message payloads were not visible in the UI when unable to deliver data to partner AS2 endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5876</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CONTRL functional acknowledgments were not generated for some inbound EDIFACT messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5923</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">997 functional acknowledgments were not generated for some inbound X12 messages.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SE-22607</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The Transmission section was not shown in the Activity detail while retrying to deliver documents to SFTP, FTP, and HTTP target endpoints.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5888</p></td>
</tr>
</tbody>
</table>

## [](#2-8-2)2.8.2

**August 18, 2021**

This version does not require a runtime template update.

### Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-72)Dependent Components Used

Partner Manager uses the following dependent components:

- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8

### Fixed Issues

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Issue</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Users could not log into Partner Manager from new business groups.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">B2BSOLUT-5899</p></td>
</tr>
</tbody>
</table>

### [](#limitations)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premises Mule runtimes.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-8-1)2.8.1

**August 13, 2021**

### [](#compatibility-73)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-73)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0

### [](#fixed-issues-70)Fixed Issues

- Some outbound X12 **Write** operations failed due to object store issues.

### [](#limitations-2)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premises Mule runtimes.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-8-0)2.8.0

**August 12, 2021**

### [](#compatibility-74)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-74)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.3
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.6.1
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0

### [](#new-features)New Features

- A new partner type, 3rd party connection, enables you to configure and manage identifiers and endpoints for connecting with data aggregators such as 3PLs and VANs.
- Improved X12 and EDIFACT message validation error reporting.
- Enhanced auto-generated endpoint names.
- Improved accessibility standards in the Partner Manager interface, including:
    
    - Colors with better contrast for button hover states, links to rate and review assets, and search fields
    - Typehead styles
    - Focus states for certain menus and buttons
    - Dropdown menu styles
    - Page title field styles

### [](#fixed-issues-71)Fixed Issues

- Status of some transmissions remained as `Processing`, even though the messages processed successfully (B2BSOLUT-5521).
- Some transactions within an inbound interchange intermittently failed to process with the error `Message processing initialization failed when processing inbound messages` (B2BSOLUT-5728).
- Some outbound messages failed in the X12 **Write** operation due to an object store error (B2BSOLUT-5748).
- Retry configurations for AS2 send endpoints were not honored (B2BSOLUT-5559).
- Translated outbound EDI message payloads were not visible in the UI when unable to deliver the data to partner SFTP, FTP and HTTP(s) endpoints (B2BSOLUT-5757).
- Translated inbound application message payloads were not stored in the payload storage (B2BSOLUT-5743).
- File name patterns for send endpoints were not validated against allowed mask placeholders (B2BSOLUT-5877).
- Optimized the retry attempts and intervals for SFTP and FTP send endpoints to avoid repeated retries for prolonged duration (B2BSOLUT-5719).
- Could not use the value `0` for retry attempts in AS2 send endpoint configurations (B2BSOLUT-5798).
- Unable to save the character set encoding ‘PLATFORM’ in X12 receive settings (B2BSOLUT-5817).
- Unable to create EDI identifiers with two-character values (B2BSOLUT-5818).
- Unable to add new AS2 identifiers from the AS2 send endpoint creation dialog (B2BSOLUT-5846).

### [](#limitations-3)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premises Mule runtimes.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-7-1)2.7.1

**July 6, 2021**

### [](#compatibility-75)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-75)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.2
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0

### [](#fixed-issues-72)Fixed Issues

- Outbound message flows with custom EDI schemas did not apply custom EDIFACT schemas at runtime (B2BSOLUT-5689).
- The host AS2 keystore was deleted when users deleted an AS2 endpoint (B2BSOLUT-5658).
- Change log activity in the message flow details showed incorrect user names (B2BSOLUT-5298).
- Transactions with non-fatal message validation errors showed as failed messages in activity reporting (B2BSOLUT-5596).
- Caching issues occurred when receiving X12 and EDIFACT messages from the same partner concurrently (B2BSOLUT-5695).
- Fixed issues with template runtime version upgrade behavior (B2BSOLUT-5699, B2BSOLUT-5740).
- Partner Manager attempted to send functional acknowledgements (997) when processing inbound 997s if partner level acknowledgements were enabled in the X12 settings (B2BSOLUT-5520).
- Inbound files with certain extension types did not process successfully in on-premises Mule runtime environments (B2BSOLUT-5423).
- Minor UI fixes.

### [](#limitations-4)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premises Mule runtimes.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-7-0)2.7.0

**June 15, 2021**

### [](#compatibility-76)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-76)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.2
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for FTP Connector (FTP Connector) 1.5.3
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.4.0
- Anypoint Connector for X12 (X12 Connector) 2.5.8
- Anypoint Connector for EDIFACT (EDIFACT Connector) 2.3.0

### [](#new-features-2)New Features

- Support for exchanging B2B transactions with trading partners in the UN/EDIFACT message format.
- Functional acknowledgment (CONTRL) generation and reconciliation for EDIFACT messages.
- Support for exchanging B2B transactions with trading partners via the FTP transport protocol.
- You can now give custom EDI schema definitions user-defined names for easier reference and reuse in message flows (B2BSOLUT-5420).

### [](#fixed-issues-73)Fixed Issues

- Outbound message flows with custom EDI schemas did not apply custom X12 schemas in runtime (B2BSOLUT-5421).
- More than one outbound message flow for the same partner could not have custom X12 message validation settings (B2BSOLUT-5380).
- Internal worker URLs of AS2/HTTP received endpoints deployed to private ports in CloudHub VPC (B2BSOLUT-5650).

### [](#limitations-5)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premise Mule runtimes.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-6-2)2.6.2

**April 13, 2021**

### [](#compatibility-77)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-77)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.2
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-3)New Features

None.

### [](#fixed-issue)Fixed Issue

In some environments with older message flows, new message flows did not load. (SE-19795)

### [](#known-issues-5)Known Issues

None.

### [](#limitations-6)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions will fail if deployed to an on-premise Mule runtime engine.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-6-1)2.6.1

**March 31, 2021**

### [](#compatibility-78)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-78)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.2
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-4)New Features

None.

### [](#fixed-issues-74)Fixed Issues

- Functional acknowledgements (997) are sent even when inbound transactions are rejected due to validation errors. (B2BSOLUT-5449)
- Endpoints to send TA1 acknowledgements are deployed when inbound message flows are deployed. (B2BSOLUT-5414)
- Message flow deployments no longer fail because of undeployed non-Partner Manager applications in the environment. (B2BSOLUT-5454)

### [](#known-issues-6)Known Issues

None.

### [](#limitations-7)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions will fail if deployed to on-premise Mule runtime engine.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-6-0)2.6.0

**March 25, 2021**

### [](#compatibility-79)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.3 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-79)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.2
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-5)New Features

- New configuration to deploy AS2, HTTP, and HTTPS listener endpoints to a private port when deploying to CloudHub VPC.
- Generic runtime applications for SFTP receive, SFTP send, HTTP send, and HTTPS send endpoints through dynamic configurations.
- New filters for transactions in the **Activity** page: `Partner name`, `Partner message type`, `Host message type`, and `Message processing status`.
- New file name pattern for SFTP receive endpoints.
- Several minor bug fixes and improvements.

### [](#fixed-issues-75)Fixed Issues

Users are no longer required to import the host organization’s AS2 certificate in each AS2 send endpoint configuration. You can now create an AS2 host keystore to save the host AS2 certificate and private key for reuse across different AS2 endpoints.

### [](#known-issues-7)Known Issues

None.

### [](#limitations-8)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions will fail if deployed to on-premise Mule runtime engine.
- Key-based authentication for SFTP transport is currently not supported.

## [](#2-5-3)2.5.3

**February 9, 2021**

### [](#compatibility-80)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.2 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-80)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.1
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-6)New Features

None.

### [](#fixed-issues-76)Fixed Issues

Message flow deployments no longer fail when the Payload Storage API configuration is modified and redeployed.

### [](#known-issues-8)Known Issues

None.

### [](#limitations-9)Limitations

None.

## [](#2-5-2)2.5.2

**December, 11 2020**

### [](#compatibility-81)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.2 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-81)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.1
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-7)New Features

None.

### [](#fixed-issues-77)Fixed Issues

Fixed the issue of XML/JSON schema-validation errors in standalone Mule runtime instances on Windows servers.

### [](#known-issues-9)Known Issues

None.

### [](#limitations-10)Limitations

None.

## [](#2-5-1)2.5.1

**November 25, 2020**

### [](#compatibility-82)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.2 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-82)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.1
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-8)New Features

None.

### [](#fixed-issues-78)Fixed Issues

- When no outbound transaction matches the control numbers specified in the 997 functional acknowledgments received from trading partners, the transform process now ignores the EDI Acknowledgement.
- If an outbound message flow for a specific partner and message type exists, you can now create a different outbound message flow for the same partner and message type using a different host-reference identifier.
- When viewing identifiers in the **Message Flow** page, issues no longer occur.
- When the payload storage API configuration is modified, the template upgrade deployment process now leverages an API replication service to push the selected configuration changes to the application runtime.
- When connecting to your trading partner’s AS2 endpoint configurations to transmit AS2 messages, connection timeouts are now used in the runtime.

### [](#known-issue)Known Issue

When connecting to your trading partner’s AS2 endpoints to transmit AS2 messages, the runtime limits connection retry attempts to 20 every two minutes.

### [](#limitations-11)Limitations

None.

## [](#2-5-0)2.5.0

**November 13, 2020**

### [](#compatibility-83)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.2 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-83)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.1
- Anypoint Connector for AS2 (AS2 Connector) 5.1.4
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.23
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.10
- Anypoint Connector for X12 Connector (X12 Connector) 2.5.2

### [](#new-features-9)New Features

- X12 outbound messaging  
    You can now exchange B2B transactions bidirectionally with your trading partner ecosystem:
    
    - Receive inbound EDI transactions and integrate with your backend systems as JSON or XML application messages.
    - Receive JSON or XML application messages from your backend systems and send to your trading partners as EDI X12 transactions.
- Acknowledgement reconciliation  
    Partner Manager reconciles the inbound functional acknowledgements received from trading partners and updates the corresponding outbound transaction’s acknowledgment status.
- Support for XML message format for backend integrations  
    You can now use XML as the target message format in inbound flows and source message format in outbound flows for integration with your backend systems.
- Deployment upgrades  
    You can easily upgrade your deployed message flows to take advantage of new features in the latest Mule release.
- X12 Conditional relationship validation  
    You can configure the X12 message validation settings to enable and disable X12 conditional relationship validation on inbound and outbound transactions to improve X12 compliance in the EDI messages you are exchanging with your trading partners.
- Improved transaction search with additional search filters for:
    
    - Direction type of the transmission
    - From Date timestamp
    - To Date timestamp
    - Acknowledgement status of the transmission
- Improved X12 error reporting  
    Reporting of validation errors is now at the segment and element levels.
- Improved configuration management for endpoints and message types  
    Message types configured in Partner Manager are categorized based on usage. They are available for reuse across message flows for all trading partners. You can assign ownership to endpoint configurations for controlled reuse.
- Dynamic file name patterns for send endpoints  
    You can configure the file name pattern on send endpoints based on the requirements of your backend systems or your trading partners.

### [](#fixed-issues-79)Fixed Issues

None.

### [](#known-issue-2)Known Issue

When connecting to your trading partner’s AS2 endpoints to transmit AS2 messages, the runtime limits you to three connection retry attempts every 10 seconds. Additionally, each connection retry attempt times out after 10 seconds.

### [](#limitations-12)Limitations

- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing EDI data received from trading partners to message flows.  
    X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premises Mule instances.
- Virtual Private Cloud and Dedicated Load Balancer are currently not supported for CloudHub deployments.

## [](#2-4-5)2.4.5

**August 28, 2020**

### [](#compatibility-84)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application or Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Google Chrome</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">77 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Firefox</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">69 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-84)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-10)New Features

None.

### [](#fixed-issue-2)Fixed Issue

Fixed the issue that caused TA1 acknowledgment payloads to not be saved for message flows deployed in CloudHub.

### [](#known-issues-10)Known Issues

None.

### [](#limitations-13)Limitations

None.

## [](#2-4-4)2.4.4

**July 29, 2020**

### [](#compatibility-85)Compatibility

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Application/Service</th>
<th class="tableblock halign-left valign-top">Version</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.2.2 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Google Chrome</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">77 and later</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Firefox</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">69 and later</p></td>
</tr>
</tbody>
</table>

### [](#dependent-components-used-85)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-11)New Features

None.

### [](#fixed-issue-3)Fixed Issue

Fixed the Anypoint MQ region mapping for the EU Frankfurt region.

### [](#known-issues-11)Known Issues

None.

### [](#limitations-14)Limitations

None.

## [](#2-4-3)2.4.3

**July 15, 2020**

### [](#compatibility-information)Compatibility Information

Mule runtime engine 4.2.2 and later

### [](#browser-support-for-anypoint-partner-manager)Browser Support for Anypoint Partner Manager

Use Anypoint Partner Manager with the latest version of any of the supported browsers:

- Microsoft Edge with Chromium
- Microsoft Edge without Chromium (supported through December 31, 2020)
- Google Chrome
- Mozilla Firefox
- Safari

Browser support for Anypoint Platform follows the Salesforce Lightning Experience Policy.

### [](#dependent-components-used-86)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-12)New Features

None.

### [](#fixed-issues-80)Fixed Issues

None.

### [](#known-issues-12)Known Issues

None.

### [](#limitations-15)Limitations

None.

## [](#2-4-2)2.4.2

**June 25, 2020**

### [](#compatibility-information-2)Compatibility Information

Mule runtime engine 4.2.2 and later

### [](#browser-compatibility)Browser Compatibility

- Google Chrome 77 and later
- Firefox 69 and later

### [](#dependent-components-used-87)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-13)New Features

None.

### [](#fixed-issue-4)Fixed Issue

Updated the NodeJS version with the latest security patches (B2BSOLUT-4213).

### [](#known-issues-13)Known Issues

None.

### [](#limitations-16)Limitations

None.

## [](#2-4-1)2.4.1

**June 8, 2020**

### [](#compatibility-information-3)Compatibility Information

Mule runtime engine 4.2.2 and later

### [](#browser-compatibility-2)Browser Compatibility

- Google Chrome 77 and later
- Firefox 69 and later

### [](#dependent-components-used-88)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-14)New Features

None.

### [](#fixed-issue-5)Fixed Issue

Fixed runtime engine issues in the Document Processing Service that caused unnecessary retries of send tracking messages.

### [](#known-issues-14)Known Issues

None.

### [](#limitations-17)Limitations

None.

## [](#2-4-0)2.4.0

**May 28, 2020**

### [](#compatibility-information-4)Compatibility Information

Mule runtime engine 4.2.2 and later

### [](#browser-compatibility-3)Browser Compatibility

- Google Chrome 77 and later
- Firefox 69 and later

### [](#dependent-components-used-89)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-15)New Features

- Enhanced security with granular role-based access control with permissions
- Ability to set the CloudHub deployment region for Partner Manager
- Ability to select and view endpoint details from the endpoints list

### [](#fixed-issues-81)Fixed Issues

- Functional acknowledgements are now generated when all the transaction sets in the Functional Group are rejected.
- AK2 and AK5 segments are now included when returning a functional acknowledgment for an unsupported transaction set.

### [](#known-issues-15)Known Issues

None.

### [](#limitations-18)Limitations

- Sending outbound B2B messages to trading partners is not supported.
- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used during routing to message flows.

X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.

- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to an on-premise instance of Mule.
- Virtual Private Cloud and Dedicated Load Balancer are currently not supported for CloudHub deployments from Partner Manager.

## [](#2-3-0)2.3.0

**April 30, 2020**

### [](#compatibility-information-5)Compatibility Information

Mule runtime engine 4.2.2

### [](#browser-compatibility-4)Browser Compatibility

- Google Chrome 77 and later
- Firefox 69 and later

### [](#dependent-components-used-90)Dependent Components Used

- Anypoint Connector for MQ (MQ Connector) 3.1.0
- Anypoint Connector for AS2 (AS2 Connector) 5.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.17
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.7
- Anypoint Connector for X12 Connector (X12 Connector) 2.2.0

### [](#new-features-16)New Features

- Deployment to CloudHub
    
    You can now deploy your B2B message flows to the MuleSoft-hosted CloudHub platform. You can select the deployment target for your business group (CloudHub or your own hosted Mule runtime) by navigating to the Partner Manager settings page in Access Management.
- Enhanced AS2 protocol support
    
    Added support for additional signing and encryption algorithms for secured B2B transmissions with your trading partners over the AS2 transport protocol.
- Support for additional X12 versions
    
    Added support for X12 versions 006010, 006030, 006040, 006050, 007010, 007020, 007030, 007040, and 007050.

### [](#fixed-issues-82)Fixed Issues

- If a user logs out of an Anypoint Platform session while a B2B message flow deployment is in progress, the deployment continues to completion. (B2BSOLUT-2682)
- Special characters can now be used in the search bar. (B2BSOLUT-3118)

### [](#known-issues-16)Known Issues

None.

### [](#limitations-19)Limitations

- Sending Outbound B2B messages to trading partners is not supported.
- DataWeave maps must be created in Anypoint Studio.
- The X12 GS identifiers are currently not used while routing to message flows. X12 message routing is based on a unique combination of the X12 ISA and the message type, such as X12 850.
- When the content storage API is unavailable or incorrectly configured, B2B transactions fail when deployed to on-premise Mule.
- Virtual Private Cloud and Dedicated Load Balancer are currently not supported for CloudHub deployments from Partner Manager.

## [](#2-2-0)2.2.0

**January 11, 2020**

### [](#compatibility-information-6)Compatibility Information

Mule runtime engine 4.2.2

### [](#browser-compatibility-5)Browser Compatibility

- Google Chrome 77 and later
- Firefox 69 and later

### [](#dependent-components-used-91)Dependent Components Used

- Anypoint Connector for AS2 (AS2 Connector) 4.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.11
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.2
- Anypoint Connector for X12 Connector (X12 Connector) 2.1.1

### [](#new-features-17)New Features

- View and search for endpoints
    
    You can now view a list of endpoints from both the host and partner profile pages. The endpoints are searchable by:
    
    - The name of the endpoint
    - The transport protocol used, such as SFTP or AS2
    - Details associated with the URL for the endpoint, such as the path
- Delete endpoints
    
    You can now delete an endpoint that is not used in any message flow configuration. If an endpoint is used in a message flow, you must dissociate the endpoint, update the message flow, and then delete the endpoint.
- Delete certificates
    
    You can now delete certificates from both the host and partner profile pages.
- View and download maps
    
    You can now view maps that are part of message flow configurations. You can also download these maps and reuse them.
- The B2B integration apps now leverage a circuit breaker pattern to detect failures and prevent failures from continually recurring.

### [](#fixed-issues-83)Fixed Issues

- Replaced the third-party Jackson library that was used to serialize and deserialize Java objects to JSON, with the more secure GSON library (B2BSOLUT-2309)
- Implemented stricter length and character validations for the message flow and the message type names (B2BSOLUT-2692)
- Custom names provided via the UI are now recognized when creating a new HTTP or HTTPs endpoint. (B2BSOLUT-2940)
- A timestamp is now added when the flow undeployment completes. (B2BSOLUT-2980)
- The archival path is now an optional field when configuring an SFTP endpoint to receive an inbound file. (B2BSOLUT-2984)
- After a message flow is deleted, its reference now appears without a hyperlink on the related transmission activities details page. (B2BSOLUT-2994)

### [](#known-issues-17)Known Issues

- Using special characters while searching leads to an error.
- If a user logs out of an Anypoint Platform session while a B2B message flow deployment is in progress, the deployment terminates.

### [](#limitations-20)Limitations

- Outbound/Send flows are not supported.
- DataWeave maps must be created in Anypoint Studio.
- Routing of X12 files are based on a unique combination of the X12 ISA and the message type, such as X12 850. The X12 GS value is presently not used while routing to message flows.

## [](#2-1-3)2.1.3

**December 20, 2019**

### [](#new-features-18)New Features

None.

### [](#fixed-issues-84)Fixed Issues

- The latest deployment activity was overriding previous recent deployment activity from the deployment activity section in Message flow details. (B2BSOLUT-2970, B2BSOLUT-2982)
- The undeployment action details were not showing up correctly in the message flows list. (B2BSOLUT-3011)

### [](#known-issues-18)Known Issues

None.

### [](#limitations-21)Limitations

None.

## [](#2-1-2)2.1.2

**December 17, 2019**

### [](#new-features-19)New Features

None.

### [](#fixed-issue-6)Fixed Issue

Deployed message flows were failing to deliver acknowledgments and marking the transmission as "failed" when using identical endpoint configurations of a previously deployed endpoint. \[B2BSOLUT-2979\]

### [](#known-issues-19)Known Issues

None.

### [](#limitations-22)Limitations

None.

## [](#2-1-1)2.1.1

**December 13, 2019**

### [](#new-features-20)New Features

None.

### [](#fixed-issue-7)Fixed Issue

Updating the authentication type and its details in your [payload storage API configuration](https://docs.mulesoft.com/jp/partner-manager/latest/setup-payload-storage-API) in Anypoint Partner Manager resulted in an error. \[B2BSOLUT-2996\]

### [](#known-issues-20)Known Issues

None.

### [](#limitations-23)Limitations

None.

## [](#2-1-0)2.1.0

**December 7, 2019**

### [](#compatibility-information-7)Compatibility Information

Mule runtime engine 4.2.2

### [](#browser-compatibility-6)Browser Compatibility

- Google Chrome 77 and later
- Firefox 69 and later

### [](#dependent-components-used-92)Dependent Components Used

- Anypoint Connector for AS2 (AS2 Connector) 4.1.0
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.11
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.3
- Anypoint Connector for X12 Connector (X12 Connector) 2.1.1

### [](#new-features-21)New Features

- Undeploy Message Flows  
    Users can now undeploy message flows to remove the associated message flow configuration and the B2B integration applications from Mule. Undeploying a flow stops further processing of any messages associated with that flow.
- Delete Identifiers  
    Users can now delete all X12 ISA identifiers, X12 GS identifiers, and DUNS identifiers. Every partner must have at least one identifier.
- Delete Message Flows  
    Users can now delete a message flow. A message flow must be undeployed before attempting to delete it.
- Delete Trading Partners  
    Users can now delete trading partners. Deleting a trading partner deletes the information associated with that partner, such as identifiers, certificates, endpoints, and message flows. Activities for the partner that occurred before the partner was deleted are not deleted, although the **Activities** page shows that the partner has since been deleted.

### [](#fixed-issues-85)Fixed Issues

- On the **Activities** page, using certain special characters caused the backend API to respond with an HTTP 400 error. \[B2BSOLUT-2350\]
- An uncaught error when creating a new message type is resolved. \[B2BSOLUT-2491\]
- If the name of a message flow is changed, the details about routing after sending files show "missing message flow" on the **Activities** page. \[B2BSOLUT-2531\]
- Upgraded `commons-codec` to v1.13 to overcome a security vulnerability in earlier versions. \[B2BSOLUT-2539\]
- Upgraded `react.dom` to v16.12.0 to overcome a security vulnerability in earlier versions. \[B2BSOLUT-2548\]
- Users were unable to reuse a path in several different endpoints. \[B2BSOLUT-2651\]
- Resolved a fatal error when using a dash (-) when deploying an SFTP to an HTTPS message flow. \[B2BSOLUT-2673\]
- The API now validates a valid email address when defining an AS2 endpoint. \[B2BSOLUT-2675\]
- Links were previously shown with an invalid color in Firefox. \[B2BSOLUT-2676\]
- Users were unable to create a new partner with an X12 ISA/SCAC qualifier when the identifier value used the maximum permissible length. \[B2BSOLUT-2684\]
- Upgraded `netty-code-http` to v4.1.7 to overcome a security vulnerability in earlier versions. \[B2BSOLUT-2708\]
- Creating long names with AS2 identifiers raised errors. \[B2BSOLUT-2711\]
- The transmission data patch was occasionally missed, leaving reported activities in an incomplete state. \[B2BSOLUT-2733\]
- Sending the same type of EDI files simultaneously to multiple partners caused transactions for one of the partners to fail. \[B2BSOLUT-2746\]
- Upgraded `jquery` to overcome a security vulnerability in earlier versions. \[B2BSOLUT-2791\]
- Clicking the Partner Manager logo and name now reloads the page. \[B2BSOLUT-2849\]
- After changing the name of a deployed message flow, the old name showed up in the activities title. \[B2BSOLUT-2850\]
- Uploading a custom JSON schema failed. \[B2BSOLUT-2879\]
- The View payload feature failed in the backend service. \[B2BSOLUT-2903\]

### [](#known-issues-21)Known Issues

- Using special characters in the search bars leads to an error in subsequent search operations.
- If a user logs out of an Anypoint Platform session while a B2B message flow deployment is in progress, the deployment terminates.
- The number of message flows using an acknowledgment endpoint incorrectly appears as 0, even when the endpoint is in use.

### [](#limitations-24)Limitations

- AS2 identifiers, certificates, and endpoints cannot be deleted.
- Outbound - Send flows are not supported.
- The ability to test endpoint configurations via the UI for AS2, SFTP, HTTP, and HTTPS before deploying them in Mule is not supported.
- DataWeave maps must be created in Anypoint Studio prior to using Anypoint Partner Manager.
- Routing of X12 files is based on a unique combination of the X12 ISA and the message type, such as X12 850. The X12 GS value is not leveraged while routing to message flows.

## [](#2-0-1)2.0.1

**November 9, 2019**

### [](#new-features-22)New Features

None.

### [](#fixed-issue-8)Fixed Issue

Transmission data attributes were not being shown for failed transmissions. These attributes include partners involved in the transmission, EDI format and metadata for the interchange. All new deployments use the latest version of the `DocumentProcessingService` application.

If you have any message flows deployed with Partner Manager 2.0.0, use Anypoint Runtime Manager to remove the existing `DocumentProcessingService` application. To get latest version of `DocumentProcessingService`, use the Deploy button to redeploy any message flow from Anypoint Partner Manager.

Removing the `DocumentProcessingService` application pauses transaction processing until you deploy these message flows again. For information about deleting applications, refer to [Managing Applications on Your Own Servers](https://docs.mulesoft.com/runtime-manager/managing-applications-on-your-own-servers#deleting-applications).

### [](#known-issues-22)Known Issues

None.

### [](#limitations-25)Limitations

None.

## [](#2-0-0)2.0.0

**October 19, 2019**

This release marks the general availability of Anypoint Partner Manager 2.0

### [](#whats-new-in-anypoint-partner-manager-2-0)What’s new in Anypoint Partner Manager 2.0

- Based on Mule runtime engine 4.x  
    Anypoint Partner Manager 2.0 enables developers to accomplish B2B integration tasks with fewer steps. Anypoint Partner Manager 2.0 delivers templatized B2B integration flows that can be configured via the Partner Manager management console. The templatized flows leverage the power of the Mule runtime engine 4.x, Dataweave transformations, and connectors such as the X12, SFTP, AS2, and HTTP connector.
- Simplified, wizard-driven configuration of B2B flows  
    Anypoint Partner Manager 2.0 introduces a message flow wizard that enables users to easily set up B2B integration flow components such as endpoints, messages, maps, and acknowledgments. Furthermore, the solution enables the reuse of the building blocks of a B2B integration flow thereby speeding up trading partner technical onboarding. You can use Anypoint Partner Manager v2 to setup inbound - receive flows with your trading partners using protocols such as SFTP and AS2.
- Support for hybrid deployments  
    With this release of Anypoint Partner Manager 2.0, users are able to leverage the cloud-based Partner Manager management console to configure and manage their B2B flows, while the corresponding B2B integration flows based on the packaged templates provided by the Anypoint Partner Manager 2.0 solution, processes workloads on Mule runtime engine 4.x which can be hosted on-premise in your data centers or in public clouds of your preference.
- Tracking of B2B transaction activity  
    Anypoint Partner Manager 2.0 provides a detailed view into the B2B integration transactions processed on your Mule runtime engine. The solution allows you to monitor trading partner transmission activity via a set of end-to-end events related to transmission metadata, messages, and errors. The information includes:
    
    - The received EDI payload that can be viewed and downloaded
    - Acknowledgements (such as TA1 and/or 997/999) that are sent back to the partner
    - A view into the transformed payload
    - A detailed view of errors including error messages, error codes, and identification of segments that contain errors

### [](#components-released)Components Released

- Partner Manager Console 2.0.0
- B2B Integration Templates 2.0.0

### [](#compatibility-information-8)Compatibility Information

Mule Runtime 4.2.1

### [](#browser-compatibility-7)Browser Compatibility

- Google Chrome version 77 and later
- Firefox version 69 and later

### [](#dependent-components-used-93)Dependent Components Used

- Anypoint Connector for AS2 (AS2 Connector) 4.0.7
- Anypoint Connector for HTTP Connector (HTTP Connector) 1.5.9
- Anypoint Connector for SFTP Connector (SFTP Connector) 1.3.2
- Anypoint Connector for X12 Connector (X12 Connector) 2.1.1

### [](#known-issues-23)Known Issues

- Using special characters in the search bars leads to an error in subsequent search operations.
- Using special characters in the name of the organization leads to an error in the creation of the host partner.
- If a user logs out of the Anypoint Platform session while a B2B message flow deployment is in progress, the deployment is terminated.

### [](#limitations-26)Limitations

- Assets such as identifiers, certificates, endpoints, partners, and message flows cannot be deleted.
- Outbound - Send flows are not supported.
- The ability to test endpoint configurations via the UI for AS2, SFTP, HTTP and HTTPS before deploying them onto the Mule runtime, is not supported.
- The DataWeave maps must be created in Anypoint Studio prior to using Anypoint Partner Manager.
- Routing of X12 files is based on a unique combination of the X12 ISA and the message type, such as X12 850. The X12 GS value is not leveraged while routing to message flows.

## [](#see-also)See Also

- [Partner Manager Documentation](https://docs.mulesoft.com/jp/partner-manager/latest/)
- [Anypoint Partner Manager のトラブルシューティング](https://docs.mulesoft.com/jp/partner-manager/latest/troubleshooting)
- [Known Issues](https://help.salesforce.com/s/issues)