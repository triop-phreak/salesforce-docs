---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 678cd8625174961811a0cf52c4397dfd5c1a8cbe61722e16800024891ce2923d
title: Telemetry Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-telemetrylogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-telemetrylogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0afa342c355dd39b369ec3fae82e327a1986f9ec3a41a9c896ebb20d0ccba038
products:
  - Data 360
---
# Telemetry Log DMO

## Object Properties

**Object API Name:** `ssot__TelemetryLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LogBody](#logbody)
- [LogDateTime](#logdatetime)
- [OperationName](#operationname)
- [ServiceName](#servicename)
- [SeverityNumber](#severitynumber)
- [SeverityText](#severitytext)
- [TelemetryLogAttributeText](#telemetrylogattributetext)
- [TelemetryTrace](#telemetrytrace)
- [TelemetryTraceSpanId](#telemetrytracespanid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LogBody

- **Field API Name:** `ssot__LogBody__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the log body.

### LogDateTime

- **Field API Name:** `ssot__LogDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the log date time.

### OperationName

- **Field API Name:** `ssot__OperationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the operation name.

### ServiceName

- **Field API Name:** `ssot__ServiceName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service name.

### SeverityNumber

- **Field API Name:** `ssot__SeverityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the severity number. Do not include currency symbols or commas.

### SeverityText

- **Field API Name:** `ssot__SeverityText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the severity text.

### TelemetryLogAttributeText

- **Field API Name:** `ssot__TelemetryLogAttributeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the telemetry log attribute text.

### TelemetryTrace

- **Field API Name:** `ssot__TelemetryTrace__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the telemetry trace.

### TelemetryTraceSpanId

- **Field API Name:** `ssot__TelemetryTraceSpanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
