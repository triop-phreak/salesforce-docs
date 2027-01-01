---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecdac2411700312a906cf196a664d2a5bd368f9af063d604c1c3089eb2c08f15
title: trackInteraction Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_trackinteraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_trackinteraction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed6f20692aeb0127168f0d3eb4e2618cd0aa1748460c00aacd53a8c751a3a2bf
description: Records an in-content interaction event as a presentation click stream entry record. Use this function to capture individual user interactions within HTML presentation content, such as button taps, link clicks, and video plays. Unlike startTrackingPage, which tracks time spent on a page, trackInteraction captures discrete events within the page.
products:
  - Life Sciences
release: "264"
---
# trackInteraction Function

Records an in-content interaction event as a presentation click stream entry record. Use this function to capture individual user interactions within HTML presentation content, such as button taps, link clicks, and video plays. Unlike `startTrackingPage`, which tracks time spent on a page, `trackInteraction` captures discrete events within the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

```
PresentationPlayer.trackInteraction(payload)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188067e87">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188067e90">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d188067e87 "><code>payload</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d188067e90 ">
              <p>An optional JSON object containing interaction data to record. If empty, the created
                presentation click stream entry record includes context data only.</p>
              <p>The payload supports
                custom fields and some standard fields on the presentation click stream entry object. Use
                the field API name as the key. For custom fields, include the <code>__c</code>
                suffix.</p>
              <p style="margin-bottom:0;">Don't overwrite values in standard fields, such as the presentation ID or the
                visit ID.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Behavior

- All interactions tracked with this function are recorded in presentation click stream entry records with a metric type of In-Content.
- Context data is populated automatically on each record, including the presentation, page, account, visit, content version, and product or message details.
- If the payload includes a field that Salesforce also populates from context, the payload value takes precedence. The metric type is the exception and is always set to In-Content.
- The Usage Start Date Time field is set automatically when the record is created. If the payload includes a value for this field, the payload value takes precedence.
- The Usage End Date Time and Actual Usage Duration fields aren't set automatically. To populate these fields, include them in the payload.

## Considerations

- Interactions aren't recorded when tracking is paused, the presentation is in preview mode, the presentation is canceled, or tracking is turn off.
- If you turn off presenter tracking or participant tracking on the Presentation Settings page in the Admin Console, in-content interaction records aren't captured.
- If the function is called incorrectly or with missing data, the presentation content continues to work without interruption.
- This function doesn't return a value or call a callback method.

## Example

This example function tracks a video play event with a standard field and custom fields that a Salesforce admin added on the presentation click stream entry object.

```
<script type="text/javascript">
    function onVideoPlay() {
        PresentationPlayer.trackInteraction({
            "UsageEndDateTime": "2026-06-19T11:56:12.779Z",
            event_type__c: "video_play",
            event_id__c: "patient_case_video",
            event_description__c: "Patient case video started"
        });
    }
</script>
```

This example creates a context-only record without other data.

```
<script type="text/javascript">
    function onButtonTap() {
        PresentationPlayer.trackInteraction({});
    }
</script>
```