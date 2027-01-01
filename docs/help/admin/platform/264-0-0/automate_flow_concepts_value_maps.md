---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a21c153a63f8e2d0816395ff200774fef76a752efb66dc7846dc11351f0e2921
title: "Understand Value Maps in MuleSoft for Flow: Integration"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_concepts_value_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_value_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54eaeb43e0a35d07fe747577d5f934ad754f982bac075533b8a76fc36b499a24
description: Use value maps to translate source values to target values by using a reusable global resource across flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Understand Value Maps in MuleSoft for Flow: Integration

Use value maps to translate source values to target values by using a reusable global resource across flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

## What Is a Value Map?

A value map is a lookup table that maps a source value to a target value. Instead of rebuilding the same translation logic in formulas or decision branches, define the mapping one time and reuse it in multiple integration flows.

For example, you can map one system's priority values to another system's priority labels, such as `P1` to `High`.

## How Value Maps Work

- Each entry contains a source value and a mapped target value.
- Source values must be unique.
- Target values can repeat across multiple source values.
- Lookups run in forward direction only: source value to target value.

## Set Behavior for Unmapped Values

If a source value isn’t found in the value map, select a default behavior.

- **Fail the flow:** Stop execution and return an error.
- **Pass through as an unmapped value:** Use the source value as the output.
- **Define a default value:** Return a specific default target value.

## Manage Value Maps as Global Resources

Manage value maps from **Global Flow Resources**, where you can create, view, and open value maps. On each value map record, you can update mapping entries, review flows that reference the map, and delete the map when no dependencies exist.