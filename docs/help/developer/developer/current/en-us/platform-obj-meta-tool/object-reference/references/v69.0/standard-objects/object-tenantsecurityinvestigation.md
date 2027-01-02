---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba768b99767860b89c3ad831d2a71e7c2d35ae89f2eddc38d8e3a604249bd0d3
title: TenantSecurityInvestigation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityinvestigation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityinvestigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c331127899ce5bca21c0516d1c02fc156a987e4579622a908787f72c2b915670
products:
  - Salesforce Platform
---
# TenantSecurityInvestigation

Represents a security investigation into threat anomalies detected in a tenant org that Security Center monitors. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 66.0 and later.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The category of threat anomaly that this investigation examines. The values correspond to the Threat Detection anomaly types.
- **Possible values:**
  - **ApiAnomaly** — ApiAnomaly — API Anomaly
  - **CredentialStuffing** — CredentialStuffing — Credential Stuffing
  - **GuestUserAnomaly** — GuestUserAnomaly — Guest User Anomaly
  - **LoginAnomaly** — LoginAnomaly — Login Anomaly
  - **ReportAnomaly** — ReportAnomaly — Report Anomaly
  - **SessionHijacking** — SessionHijacking — Session Hijacking

### DetectedTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the triggering security event was detected.

### EndTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the time window for the security event or incident ends.

### IncidentDescription

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the triggering security event and its context.

### InvestigationStage

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The current stage of the investigation in its lifecycle.
- **Possible values:**
  - **Closed** — Closed
  - **ClosedBenign** — ClosedBenign — Closed - Benign
  - **ClosedResolved** — ClosedResolved — Closed - Resolved
  - **Containment** — Containment
  - **Investigating** — Investigating
  - **New** — New — Detected
  - **Remediated** — Remediated
  - **Triaging** — Triaging
  - **ValidatedThreat** — ValidatedThreat — Validated Threat

### IsTest

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, system-generated identifier for the TenantSecurityInvestigation record.

### RiskScore

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A calculated score that prioritizes the investigation.

### StartTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the time window for the security event or incident starts.

### TimeToResolve

- **Type:** long
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0
- **Description:** The number of seconds from the detection stage to the closed stage.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A short title for the investigation.

