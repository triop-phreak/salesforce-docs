---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54031ecef49ef4d2391da9ca75fdf5ccd450201ca0857382f3929cce00204ab1
title: Capture Detailed Interaction Data Within Presentation Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_in_content_interaction_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_in_content_interaction_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e15f523573d4aa409758e01872b6afe275db622da82439d1fda5a093f535b9b
description: Go beyond page views to gain deeper visibility into how healthcare professionals (HCPs) engage with your presentation content. Use the trackInteraction function in your HTML slides to track specific interactions within each presentation page, such as button taps, link clicks, and video plays. Life Sciences Customer Engagement captures the account and visit details with each interaction so that you can report on presentation effectiveness and refine your content strategy.
products:
  - Cross Cloud
release: "264"
---
# Capture Detailed Interaction Data Within Presentation Pages

Go beyond page views to gain deeper visibility into how healthcare professionals (HCPs) engage with your presentation content. Use the trackInteraction function in your HTML slides to track specific interactions within each presentation page, such as button taps, link clicks, and video plays. Life Sciences Customer Engagement captures the account and visit details with each interaction so that you can report on presentation effectiveness and refine your content strategy.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**When:** This feature is available starting the week of October 5, 2026.

**How:** In your HTML presentation content, call `PresentationPlayer.trackInteraction()` with an optional JSON payload to record interaction data. This example function tracks a video play event with a standard field and custom fields that a Salesforce admin added on the presentation click stream entry object.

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

#### See Also

- [_Salesforce Help_: trackInteraction Function](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_trackinteraction.htm&language=en_US)
- [_Salesforce Help_: Track In-Content Interactions in Presentation Content](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_track_interactions.htm&language=en_US)