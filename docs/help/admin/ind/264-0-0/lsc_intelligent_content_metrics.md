---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6374f05982f093d46ea635acbf56519e3ce8f3caa4bc10dd0bff8142e187ba4b
title: Presentation Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a9c8c7f28b006dcf4cbe5462ff1faf834b4c04958d2e1aeadd09e17dac9a29
description: When sales reps deliver presentations, metrics are tracked during the interaction so that you can get detailed insights into usage and performance. Engagement data is captured in presentation click stream entry records. To analyze engagement and improve presentation strategy, build custom reports and dashboards by using presentation click stream entry data.
products:
  - Life Sciences
release: "264"
---
# Presentation Metrics

When sales reps deliver presentations, metrics are tracked during the interaction so that you can get detailed insights into usage and performance. Engagement data is captured in presentation click stream entry records. To analyze engagement and improve presentation strategy, build custom reports and dashboards by using presentation click stream entry data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## When Metrics Are Tracked

When and how metrics are tracked can vary.

- The metrics that are tracked depend on whether settings such as participant tracking or presenter tracking are enabled.
- When sales reps present content during a visit, records are synced to Salesforce after the visit is saved or submitted.
- When you cancel a presentation, metrics aren’t tracked.
- When session tracking is paused, metrics aren’t tracked or associated with the related visit. Users see a reminder on each presentation and page so that they can start or resume tracking when it’s appropriate.

## What Metrics Are Tracked

Each page in the presentation can contain multiple slides, and one record is created for each slide presented. Metrics are tracked when users spend at least 3 seconds on a slide.

Tracked metrics for each slide can include:

- Presentation details, including pages and content versions.
- Products, messages, and guidance related to presentation pages.
- Information about the related healthcare professional (HCP) account and the visit or remote engagement during which metrics were captured.
- Details about how the participant accessed the presentation, including their browser, device type, and operating system.
- Timestamps for when the user opened and left a page, and the total time spent on the page.
- Content feedback from the participant during or after the presentation.
- Specific user interactions within HTML presentation content, such as button taps, link clicks, and video plays. Each interaction creates a separate presentation click stream entry record with a metric entry type of In-Content.

For details about all metrics collected, see [PresentationClickStrmEntry](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_presentationclickstrmentry.htm) in the Life Sciences Cloud Developer Guide.

- **[Track In-Content Interactions in Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_track_interactions.htm&release=264.0.0&type=5)**  
    Capture individual user interactions within HTML presentation content, such as button taps and video plays. With in-content interaction data, you can report on granular engagement for each page in your presentation.
- **[Configure Data Retention for Presentation Metrics](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_data_retention.htm&release=264.0.0&type=5)**  
    When your sales reps deliver presentations to healthcare professionals, presentation click stream entry records capture page views and content engagement. Over time, these records accumulate and can consume org storage. Set a retention period and run or schedule a cleanup job to remove old records.

#### See Also

- [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&language=en_US)