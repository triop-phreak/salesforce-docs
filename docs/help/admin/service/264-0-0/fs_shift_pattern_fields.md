---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96cf7d1e71480e50539d622b8747bea55852fd141da31bc2d1b9335f6269f11c
title: Shift Pattern Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_shift_pattern_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_shift_pattern_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd63ec82c4203d4ec2f183acbb8bc06da63c2e04d55132745762d9be43538224
description: Shift patterns and shift pattern entries have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.
products:
  - Field Service
release: "264"
---
# Shift Pattern Fields

Shift patterns and shift pattern entries have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## Shift Patterns

 
| Field Name | Description |
| --- | --- |
| Active | Marks the shift template active. |
| Description | Notes or context about the shift template. |
| Owner Name | The owner of the shift template. |
| Pattern Length | The number of days of the pattern. |
| Shift Pattern Name | The name of the shift pattern. |

## Shift Pattern Entries

Shift pattern entries link shift templates to the pattern.

 
| Field Name | Description |
| --- | --- |
| Day Position | Applies the shift template to a specific day within the pattern. |
| Name | (Read only) Auto-generated number that identifies the shift pattern entry. |
| Shift Pattern | (Read only) The ID of the shift pattern. |
| Shift Template | (Read only) The ID of the linked shift template. |