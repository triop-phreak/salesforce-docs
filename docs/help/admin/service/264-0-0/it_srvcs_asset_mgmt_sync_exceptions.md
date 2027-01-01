---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7de4b3befe9aa55f50f18f9288004248daec282e344cd0109f650feb5b0a72ea
title: Exception and Error Handling in Asset and Configuration Item Synchronization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_sync_exceptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_sync_exceptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f3d80236bd4755d6b10fe5952d16549d845a1dc15c38e409cc95edab93b2c57
description: Understanding synchronization errors helps keep hardware asset management and configuration management database data accurate. The non-blocking error framework makes sure that a single record failure doesn't halt an entire synchronization job. The system captures issues in actionable logs so that admins can quickly review and resolve discrepancies.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Exception and Error Handling in Asset and Configuration Item Synchronization

Understanding synchronization errors helps keep hardware asset management and configuration management database data accurate. The non-blocking error framework makes sure that a single record failure doesn't halt an entire synchronization job. The system captures issues in actionable logs so that admins can quickly review and resolve discrepancies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Key Exception Categories

The synchronization engine monitors specific categories of exceptions to prevent incorrect links and data corruption between configuration items (CIs) and assets.

**Linking and Matching Exceptions**

- **Multiple Asset Matches**: If a discovered CI matches more than one asset record based on active matching rules, the system skips the linking process. This restriction prevents incorrect associations. The engine flags the CI for review and generates an automated log entry.
- **Missing Mandatory Fields**: If a CI matches exactly one asset but lacks fields required for asset creation, the system still generates the asset record. The framework marks the record as incomplete and flags it for administrative review.

**Mapping and Value Exceptions**

- **Unmapped Field Values**: If a CI field changes to a value that lacks a corresponding mapped asset value, the system skips the update for that specific field. This safety feature prevents data corruption from invalid or unknown data.
- **Missing Mapping Configurations**: If an asset or CI field changes but no valid mapping configuration exists for that attribute, the system skips the update and logs a warning.

**System and Operational Exceptions**

- **System and API Errors**: These occurrences include failures due to technical issues, such as configuration management database API timeouts or platform connectivity problems.
- **Out-of-Order Events**: If data events arrive out of sequence, the system uses timestamps to identify and discard stale updates. The engine deletes stale data instead of placing those updates in a retry queue.

## Protective System Behaviors

When the system detects an exception, it runs specific workflows to protect platform stability and minimize administrative notification overhead.

**Batched Notifications**

To reduce alert volume during mass failures, the engine doesn't send individual real-time alerts for every failed record. Instead, the system aggregates notifications into summaries, such as "Sync job failed with 5,000 errors."

**Log Deduplication**

To keep error counts clear, the system doesn't create duplicate logs for the same repeated error on a single asset. Instead, the framework updates the **Log Timestamp** on the existing log record.

**Non-Blocking Operations**

The synchronization process relies on partial batch processing. Errors encountered on a specific CI or asset don't stop the overall sync job from processing the remaining valid records in the batch.

## Exception Data Model

All exceptions populate records within the **Configuration Item Synchronization Log**. This structured audit trail tracks these parameters:

- **Log Title and Log Description**: High-level summaries and detailed debugging context.
- **Status**: Categorized states including Success, Warning, Error, or Action Required.
- **Identifiers**: Direct lookups to the **Related Object**, **Configuration Item Id**, and the specific **Configuration Item Change Event** that triggered the processing failure.