---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a63e9470d75c1d4909a0669db8bc15d64ce0e16c8e2c7fff81411580cd6a40b
title: Asset and Configuration Item Field Synchronization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_ci_field_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_ci_field_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 515b9aae44ff7f6c6c1ff466250bbb4cf166ba55772b9fe9e82a90188b68e422
description: Field-level sync aligns IT Hardware Asset Management and Configuration Management Database records. Event-driven sync resolves data conflicts, translates values, and stops infinite update loops. This framework makes sure that the IT team finds accurate inventory details.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Asset and Configuration Item Field Synchronization

Field-level sync aligns IT Hardware Asset Management and Configuration Management Database records. Event-driven sync resolves data conflicts, translates values, and stops infinite update loops. This framework makes sure that the IT team finds accurate inventory details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Field-Level Sync

Mapped fields keep critical data points consistent between hardware assets and linked CIs. This automated framework syncs standard and custom field values across systems.

To manage dataflow, configure these layers:

- **Field Mapping**: Link specific asset fields to CI fields with the Configuration Management Item Field Map. Configure up to 40 field mappings per sync rule.
- **Field Value Mapping**: Translate picklist options and specific values between systems with the Configuration Management Item Value Map.

## Field Types and Conversion Rules

CI field sync supports data mapping and formatting rules that govern how field values convert between systems.

- **Boolean to Boolean**: Maps boolean values directly between systems while preserving the exact logical truth value.
- **Date to Date**: Converts date values between systems while preserving the exact calendar date.
- **DateTime to DateTime**: Converts outbound values to UTC ISO-8601 strings while preserving the exact instant.
- **Date to DateTime**: Converts Date values to midnight UTC (00:00:00.000Z).
- **DateTime to Date**: Normalizes the instant to UTC and derives the corresponding UTC calendar date.
- **Record ID to Text**: Converts a **Salesforce Record ID** into its alphanumeric string representation for storage in plain-text fields.
- **Text to Text**: Maps string values directly between systems while preserving the exact **character sequence and text content**.

We don’t allow datetime to text, text to datetime, text to boolean, and boolean to text, text to record ID conversion rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Mapped fields should have compatible data types. Validation explicitly blocks mappings between incompatible data types (such as mapping a **Text/String** field to a **Date** or **DateTime** field) to prevent runtime data conversion and sync errors.

## Source of Truth and Ownership

Designate a single source of truth for each mapped field to preserve data integrity. The source of truth determines the authoritative system and dictates update directions.

Authoritative assignments typically follow these categories:

- **Asset-Driven**: Authoritative for financial, contractual, and lifecycle milestone data, such as assignments, cost centers, locations, or purchase dates.
- **CI-Driven**: Authoritative for technical attributes from external discovery tools, such as operating systems, network addresses, or timestamps.

If you modify a value in a non-authoritative system, the synchronization engine overwrites the change. This overwrite maintains absolute alignment with your designated source of truth.

## Protection Mechanisms

Automated protections prevent infinite update loops during bidirectional processing.

- **Loop Prevention**: The system tags changes when updating a CI. The Configuration Item Change Event recognizes this tag to clear repetitive cycles.
- **Asynchronous Processing**: Synchronization runs as a non-blocking process. If a single record fails, batch processing continues normally for the remaining items.

## Visibility and Auditability

The Configuration Management Item Sync Log records all activity, status updates, and execution errors. This log provides a clear audit trail to investigate mapping discrepancies directly in the user interface.

#### See Also

- [Configure Asset Matching Criteria](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_configure_matching_asset_rules.htm&release=264.0.0&type=5 "Define criteria to automatically link discovered configuration items (CIs) to existing assets in IT Asset Management. Create global rules that apply to a parent CI hierarchy, or create specific rules for individual CI types. Setting up a global rule follows the same steps as creating a specific rule.")
- [Resolve Asset and Configuration Item Sync Errors](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_resolve_sync_errs.htm&release=264.0.0&type=5 "Use the Configuration Management Item Sync Log to identify and resolve sync exceptions between hardware assets and configuration items (CIs). Address issues like duplicate matches or missing mandatory data to keep your Configuration Management Database (CMDB) accurate.")
- [Configure Asset Matching Criteria](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_configure_matching_asset_rules.htm&type=5&language=en_US)
- [Resolve Asset and Configuration Item Sync Errors](https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_resolve_sync_errs.htm&release=264.0.0&type=5 "Use the Configuration Management Item Sync Log to identify and resolve sync exceptions between hardware assets and configuration items (CIs). Address issues like duplicate matches or missing mandatory data to keep your Configuration Management Database (CMDB) accurate.")