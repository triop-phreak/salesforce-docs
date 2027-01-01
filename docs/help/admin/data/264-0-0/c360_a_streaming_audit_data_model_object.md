---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e847129dc79e0fd7a55bb55c197bfa0dee7e3742e2f7e3e4ced6f04c07e894d
title: Streaming Audit Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_audit_data_model_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_audit_data_model_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e384f26460da0c13e693f88b7e0e4a0c2594cb8d034424657f308395332807
description: Use the streaming audit data model object (DMO) to track and audit the data sent from your real-time streaming activations.
products:
  - Data 360
release: "264"
---
# Streaming Audit Data Model Object

Use the streaming audit data model object (DMO) to track and audit the data sent from your real-time streaming activations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

Unlike standard audience DMOs, the streaming audit DMO is a single, append-only object. It serves as a continuous historical log of everything sent via a streaming DMO activation. Use it to view the exact data payload, precise commit and processing timestamps, and metadata about the streaming job itself.

An audit DMO is automatically created when you configure a streaming activation for the first time for an activation target. For example, if you create a streaming DMO activation, a corresponding streaming Audit DMO is created to log all its activity. The lifecycle of the DMO is tied to its activation target. You can't manually delete the DMO while the activation target exists, regardless of whether it has active activations or not. The audit DMO is deleted only when the activation target is deleted.

## Audit DMO Schema Attributes

   
| Field Name | API Name | Data Type | Description |
| --- | --- | --- | --- |
| Commit Timestamp (Truncated) | commit\_timestamp\_truncated | DateTime | The commit timestamp from the source data, truncated to a 30-minute interval. Used for efficient data partitioning. Format: ISO 8601. For example: 2024-03-20 14:30:00. |
| Commit Timestamp (Exact) | commit\_timestamp\_exact | DateTime | Exact Change Data Feed (CDF) commit timestamp when the activation event occurred. |
| Activation ID | activation\_id | Text | Unique identifier for the activation that triggered the streaming event. |
| Activation Record | activation\_record | Text (JSON) | The full activation payload in JSON format. |
| Activated Entity Name | activated\_entity\_name | Text | Name of the activated entity associated with the record. For example, Unified Individual. |
| Additional Properties | additional\_properties | Text (JSON) | JSON blob containing metadata about the streaming job. For example, streaming\_job\_id. Designed for future extensibility. |
| Process Timestamp | process\_timestamp | DateTime | Timestamp when the streaming job was executed. |
| Uploaded Timestamp | uploaded\_timestamp | DateTime | Timestamp when the audit data was uploaded. |