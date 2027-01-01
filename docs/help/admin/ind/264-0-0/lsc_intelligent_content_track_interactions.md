---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e84c40d7000d5f93521f79d543a85aeae352ee655fb8bcd7262cc3db60e73fe
title: Track In-Content Interactions in Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_track_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_track_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04fe8cb502dd68c4d06f50e44c00d1c693c1fae2cfca8e6757e68bf3af6d5f34
description: Capture individual user interactions within HTML presentation content, such as button taps and video plays. With in-content interaction data, you can report on granular engagement for each page in your presentation.
products:
  - Life Sciences
release: "264"
---
# Track In-Content Interactions in Presentations

Capture individual user interactions within HTML presentation content, such as button taps and video plays. With in-content interaction data, you can report on granular engagement for each page in your presentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115179e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115179e66 ">To track in-content interactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115179e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Content developers add tracking functions to the HTML content of presentation pages. No other presentation configuration is required.

1. Identify the interactions that you want to track, such as button taps, link clicks, or video plays.
2. To capture interaction-specific data, [add one custom field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US) on the presentation click stream entry object for each value that you want to record.
3. In the presentation's HTML content, content developers call the `trackInteraction` function when the interaction occurs. To record custom data, pass a JSON payload that describes the event.
    
    For syntax and examples, see the [trackInteraction Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_trackinteraction.htm&release=264.0.0&type=5 "Records an in-content interaction event as a presentation click stream entry record. Use this function to capture individual user interactions within HTML presentation content, such as button taps, link clicks, and video plays. Unlike startTrackingPage, which tracks time spent on a page, trackInteraction captures discrete events within the page.").

Life Sciences Customer Engagement stores each interaction as a presentation click stream entry record with a metric type of In-Content, along with the associated account and visit context. Use this data to report on individual interaction events. For information about other tracked metrics, see [Presentation Metrics](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_metrics.htm&release=264.0.0&type=5 "When sales reps deliver presentations, metrics are tracked during the interaction so that you can get detailed insights into usage and performance. Engagement data is captured in presentation click stream entry records. To analyze engagement and improve presentation strategy, build custom reports and dashboards by using presentation click stream entry data.").