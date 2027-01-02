---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c44c5e1bfbd6d908d586f7f06238ccbaae801cd76855427a78db9445e5993c6c
title: Telemetry Trace Span DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-telemetrytracespandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telemetrytracespandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c1839d3aed37d64da85dbf013cf521e605ca54465ceb800d549bf139c269f55
products:
  - Data 360
---
# Telemetry Trace Span DMO

## Object Properties

**Object API Name:** `ssot__TelemetryTraceSpan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [OperationName](#operationname)
- [ServiceName](#servicename)
- [SpanKind](#spankind)
- [StartDateTime](#startdatetime)
- [StatusCode](#statuscode)
- [TelemetryParentSpanId](#telemetryparentspanid)
- [TelemetrySpanAttributeText](#telemetryspanattributetext)
- [TelemetrySpanEventText](#telemetryspaneventtext)
- [TelemetryTrace](#telemetrytrace)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total duration of the span in nano seconds.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date time of when the span Ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each Span record, Primary Key. A span represents a unit of work or operation. Spans are the building blocks of Traces.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### OperationName

- **Field API Name:** `ssot__OperationName__c`
- **Data Type:** TEXT
- **Description:** Name of the operation performed on the external service. For For example, For Flow elements, this is the customer facing FlowName or APIName defined by the end-user. This allows the end-user to identify the exact element in a Flow that failed.

### ServiceName

- **Field API Name:** `ssot__ServiceName__c`
- **Data Type:** TEXT
- **Description:** Name of the service emitting the span. For example, coreapp.core-on-sam.

### SpanKind

- **Field API Name:** `ssot__SpanKind__c`
- **Data Type:** TEXT
- **Description:** Uniquely identifies the span kind, basically it is a type of Span. For example, SPAN_KIND_INTERNAL, SPAN_KIND_SERVER.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date time of when the span started.

### StatusCode

- **Field API Name:** `ssot__StatusCode__c`
- **Data Type:** TEXT
- **Description:** Uniquely identifies the Status Code associated with Span, basically it is a result of the span execution.

### TelemetryParentSpanId

- **Field API Name:** `ssot__TelemetryParentSpanId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for Parent Span. Spans can be nested under a parent span ID, child spans represent sub-operations. This allows spans to more accurately capture the work done in an application.

### TelemetrySpanAttributeText

- **Field API Name:** `ssot__TelemetrySpanAttributeText__c`
- **Data Type:** TEXT
- **Description:** Key-value pairs storing additional metadata that you can use to annotate a Span to carry information about the operation it is tracking.

### TelemetrySpanEventText

- **Field API Name:** `ssot__TelemetrySpanEventText__c`
- **Data Type:** TEXT
- **Description:** Structured log message (or annotation) on a Span, typically used to denote a meaningful, singular point in time during the Span's duration.

### TelemetryTrace

- **Field API Name:** `ssot__TelemetryTrace__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for an entire trace, enabling correlation across all related spans. It epresents the complete end-to-end flow of a single request as it travels through a distributed system or any monolith systems.
