---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81aaf6b81bceca63e49f73ae6c55ee05c2ca41cd9685fc8d4746b649d5ed94c9
title: Summer ’24 (API Version 61.0)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_versioned_updates_61.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_versioned_updates_61.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1012edb06d636aa1a621576ad86afdd430025880615697c75ff5f82ae46d4040
description: These updates affect only flows that are configured to run on API version 61.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Summer ’24 (API Version 61.0)

These updates affect only flows that are configured to run on API version 61.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Run the Active Instead of the Latest Version of Subflows

This versioned update enables screen flows to call the active version of any subflows. Previously, a screen flow called the latest version of a subflow regardless of whether it was also the active version.

## Fields Available Only for Input in Screen Flow Components Are Reactive When the Screen Loads

This versioned update ensures that input-only fields such as the Source Collection field of the Data Table component are reactive the first time a screen loads. This change also ensures that any Lightning web components configured to provide data to other components on the same screen do so when the screen loads.

## Screen Component Conditional Visibility Works With Choice Values Using Display Text Input

This versioned update ensures that component conditional visibility works as expected when a conditional visibility condition depends on a choice value that uses display text input.

## Evaluate Null Text Values

With this versioned update in API Version 61.0 and later, a null text value evaluates to null when a flow runs an invocable action that returns the null text value. Previously, the null text value evaluated to an empty string value.

## Flow Heap Size Limit Was Changed

To improve flow performance, this versioned update changes the heap size limit per flow interview to 215 MB. For example, the heap size is the amount of memory that a flow uses to store values when the flow updates records. If the flow interview exceeds the limit, it fails. In API version 60.0 and earlier, the limit is 750 MB.