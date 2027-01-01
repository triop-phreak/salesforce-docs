---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eabb026eae5c563a2e192ee8dd6d4555d30082f14d98e01fc1987b1f382ffea7
title: startTrackingPage Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_starttrackingpage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_starttrackingpage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e7fdc46ca570a39900ed6d3fd0d58cfc217d91ab2bbf502b90e9c530d2610b
description: Starts tracking presentation metrics in a new presentation click stream entry record for the specified presentation page.
products:
  - Life Sciences
release: "264"
---
# startTrackingPage Function

Starts tracking presentation metrics in a new presentation click stream entry record for the specified presentation page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

This function tracks the time spent on each slide until the `stopTrackingPage()` function is called or the presentation ends.

To track discrete interactions within a page, such as button taps or video plays, use the [trackInteraction Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_trackinteraction.htm&release=264.0.0&type=5 "Records an in-content interaction event as a presentation click stream entry record. Use this function to capture individual user interactions within HTML presentation content, such as button taps, link clicks, and video plays. Unlike startTrackingPage, which tracks time spent on a page, trackInteraction captures discrete events within the page.").

## Syntax

```
PresentationPlayer.startTrackingPage(pageid)
```

## Arguments

 
| Argument | Description |
| --- | --- |
| `pageid` | The ID of the page to start a new presentation click stream entry record for. Accepts any string as the ID for the current slide. |