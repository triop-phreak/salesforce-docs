---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb2407f3b93a237d32358b33489d6f281b1a58f078bb8fc9967452c605a3ab93
title: Considerations for Custom Area Fields in Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_custom_area_fields_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_custom_area_fields_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 625f1f98653b79c53943781ecfca82ea0ee9a4253eb2ec23c2fb4253eb326639
description: Review required fields, access, deleted fields, and cloning before you add custom area fields to an alignment.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Custom Area Fields in Territory Planning

Review required fields, access, deleted fields, and cloning before you add custom area fields to an alignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Sales Planning add-on license</td></tr></tbody></table>

## Required Fields

If you add a required field to the Territory Planning Area object, Territory Planning fails to create the alignment. Territory Planning creates the Root Area territory automatically during that process.

## Field-Level Security

Territory Planning follows field-level security for custom area fields. If you give a user access to an alignment that includes custom area fields they don't have access to, Territory Planning notifies them. The fields stay in the alignment. Territory Planning disables those fields and shows the value as null.

## Deleted Fields

If a custom area field that you added to an alignment is deleted, Territory Planning informs the user and prompts them to remove the field as an attribute.

## Supported Field Types

Most field types are supported. Territory Planning imports these field types:

- Auto Number
- Lookup
- Formula
- Checkbox
- Currency
- Date
- Email
- Geolocation
- Number
- Percent
- Picklist
- Multi-select picklist
- Text

## Calculated Attributes

A calculated attribute can include a custom area field. If you remove that field from the alignment, the calculated attribute shows 0 for every area.

## Cloned Alignments

When you clone an alignment, Territory Planning includes the custom area fields you added.

- For a formula field, Territory Planning clones the formula definition and recalculates the value when you save.
- Territory Planning doesn't copy Auto Number values when you clone an alignment. Each area gets a value from Salesforce auto-number sequencing.

## Legend Search

Legend search doesn't include every field type. Boolean fields aren't included.

## Snapshot Restoration

- When you restore a snapshot, Territory Planning includes formula fields. The value for each area comes from the formula output.
- When you restore a snapshot, Territory Planning includes Auto Number fields. The value for each area comes from Salesforce auto-number sequencing.