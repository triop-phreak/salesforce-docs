---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e198cb53e0b8bbcc9d2f4732aa653dd8d5a7b01f52ae3c916acd45ed72edc7
title: Query Agent Activity Data (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_query_agent_activity_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_query_agent_activity_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 331e828ea202a7c20ba158cf24084e5ffdcf91fe01982e652ad5ee2ad4c925a4
description: Query agent activity data directly to review agent activity, inspect trace span details, and build custom dashboards using headless skills.
products:
  - Salesforce Platform
release: "264"
---
# Query Agent Activity Data (Beta)

Query agent activity data directly to review agent activity, inspect trace span details, and build custom dashboards using headless skills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

## Agent Generated Custom Dashboards

Use an external agent to query your agent activity data directly without opening Agent Observability. The headless skill retrieves the same trace and span data shown in the app, allowing your agent to access and analyze any metric available in the standard dashboard. You can prompt your AI agent to use the skill to generate a standalone HTML dashboard that includes:

- Trace counts and error rates.
- Latency metrics.
- Busiest agents and services.

Because the agent generates the output dynamically, you can customize the dashboard with views and metrics beyond what the Agent Observability app provides out of the box.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note This skill is read-only.

## The Data Model

All trace and span data for agent activity is stored in a single data model object (DMO), `ssot__TelemetryTraceSpan__dlm`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note This DMO is platform-provided and read-only.

## Fields

   
| Label | API Name | Type | Group |
| --- | --- | --- | --- |
| Telemetry Trace Span Id | `ssot__Id__c` | Text | Identity |
| Key Qualifier Telemetry Trace Span Id | `KQ_Id__c` | Text | Identity |
| Telemetry Trace | `ssot__TelemetryTrace__c` | Text | Identity |
| Telemetry Parent Span | `ssot__TelemetryParentSpanId__c` | Text | Identity |
| Key Qualifier Telemetry Parent Span | `KQ_TelemetryParentSpanId__c` | Text | Identity |
| Start Date Time | `ssot__StartDateTime__c` | DateTime | Timing |
| End Date Time | `ssot__EndDateTime__c` | DateTime | Timing |
| Duration Number | `ssot__DurationNumber__c` | Number (nanoseconds) | Timing |
| Service Name | `ssot__ServiceName__c` | Text | Classification |
| Operation Name | `ssot__OperationName__c` | Text | Classification |
| Status Code | `ssot__StatusCode__c` | Text | Classification |
| Span Kind | `ssot__SpanKind__c` | Text | Classification |
| Telemetry Span Attributes | `ssot__TelemetrySpanAttributeText__c` | Text (JSON) | Attributes |
| Telemetry Span Events | `ssot__TelemetrySpanEventText__c` | Text | Attributes |
| Data Source Id | `ssot__DataSourceId__c` | Text | Source |
| Data Source Object Id | `ssot__DataSourceObjectId__c` | Text | Source |
| Internal Organization | `ssot__InternalOrganizationId__c` | Text | Source |

## Run a Query on Recent Spans

To retrieve the 50 most recent spans:

```sql
SELECT ssot__ServiceName__c, ssot__OperationName__c,
        ssot__StartDateTime__c FROM ssot__TelemetryTraceSpan__dlm 
        ORDER BY ssot__StartDateTime__c DESC LIMIT 50
      
```

To retrieve all fields for the 100 most recent spans:

```sql
SELECT Id, KQ_Id__c, ssot__Id__c, ssot__TelemetryTrace__c,
        ssot__TelemetryParentSpanId__c, ssot__ServiceName__c,
        ssot__OperationName__c, ssot__SpanKind__c, ssot__StatusCode__c,
        ssot__StartDateTime__c, ssot__EndDateTime__c,
        ssot__DurationNumber__c, ssot__DataSourceId__c,
        ssot__DataSourceObjectId__c, ssot__InternalOrganizationId__c,
        ssot__TelemetrySpanAttributeText__c FROM
        ssot__TelemetryTraceSpan__dlm ORDER BY ssot__StartDateTime__c DESC
        LIMIT 100
      
```

## What to Look for in the Results

- `ssot__TelemetryTrace__c` contains the same trace ID across all spans for a single agent interaction. If each span has a different trace ID, a correlation issue has occurred.
- `ssot__StatusCode__c` indicates whether a span completed successfully (`OK`) or encountered an error (`ERROR`) by using standard OpenTelemetry status codes. Look for non-`OK` status codes as a starting point when diagnosing failures.
- `ssot__TelemetrySpanAttributeText__c` contains a JSON object with key-value metadata for each span, such as parameters passed to an action, reasons for step latency, or the queried retrieval index.
- `ssot__TelemetryParentSpanId__c` is all zeroes (`0000000000000000`) for the root span of a trace.
- Operation names are case-sensitive. Match the exact casing shown in the dashboard—such as run.invokeActions.APEX—because a lowercase search doesn't return results.