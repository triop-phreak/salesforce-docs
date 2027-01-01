---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8c45fb8259d189a942c3cbb397b822be61eed46a033a0ba10602763791a1955
title: Partner Cloud | Get Deal Registration Flow Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_action_get_object_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_action_get_object_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da09d82a0ad3b70b4d2d6c38bcd9bd4d86c2dc990f7258feb8c9a5135a5c2ea2
description: Retrieves metadata for the preconfigured deal registration flow, including required and optional Lead fields, field types, labels, picklist values, and configured constraints. Use this action after selecting the Lead record type and before collecting deal information to determine what information to request from the partner and how to validate each value. No user-provided input is required.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Partner Cloud | Get Deal Registration Flow Details

Retrieves metadata for the preconfigured deal registration flow, including required and optional Lead fields, field types, labels, picklist values, and configured constraints. Use this action after selecting the Lead record type and before collecting deal information to determine what information to request from the partner and how to validate each value. No user-provided input is required.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:66.66666666666666%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>API Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">GetDealRegistrationFlowDtl</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Loading Text</strong></td><td class="slds-cell-wrap" style="vertical-align:top;">Retrieving deal registration flow details</td></tr></tbody></table>

## Inputs

No user-provided inputs.

## Outputs

  
| **Label** | **API Name** | **Description** |
| --- | --- | --- |
| Flow Metadata | flowMetadata | A JSON-encoded string containing metadata for the preconfigured deal registration flow. It includes Lead field definitions, field types, labels, required status, picklist values, and configured constraints. Treat entries where isRequired is true as required fields and entries where it is false as optional fields. Use this metadata to determine which information to collect and to validate partner-provided values. Don't display the raw JSON to the partner. Don't request or display URL fields, even when marked as required. Don't collect LeadSource or Status, because those values are populated automatically. |