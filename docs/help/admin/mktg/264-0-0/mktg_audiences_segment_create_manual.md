---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88d13097a6544cd5adaf7749ed8bece7950514f15be6a7513b9c73542997822c
title: Manually Create a Segment in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_audiences_segment_create_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segment_create_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f0c51d6959473c12fdb42788eba96d317e0df611dd39092dab2a02e348e2a45
description: To create a segment, you drag in attributes that describe your target audience. When you build segment rules, make sure that you select objects and fields that align with your data model.
products:
  - Marketing
release: "264"
---
# Manually Create a Segment in Marketing Cloud Next

To create a segment, you drag in attributes that describe your target audience. When you build segment rules, make sure that you select objects and fields that align with your data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

1. Create a segment.
    - From a campaign record, click **Select Segment** | **New Segment**.
    - From the Segments tab, click **New**.
2. Select the default data space.
3. Segment on the Unified Individual object.
4. Select a publish schedule.
    
    A more frequent publishing schedule keeps data fresher, but has an impact on the data allocations in your org. To decide later, select Standard Schedule and set the frequency to **Don’t Refresh**.
5. Add attributes to include in the segment.
    1. Select the **Include** canvas.
    2. Expand and browse the attribute library, find a field that you want to use, and then drag it onto the canvas.
6. Configure the settings for the attribute.
    1. Set the [aggregator measurement](https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segmentation_concepts.htm&release=264.0.0&type=5 "The segment canvas offers several features to help you identify the right audience. Understanding the data behind the attribute library and the robust nesting and grouping features available can help you create the segments you need.") for when to evaluate the rule.
    2. Select the operator.
    3. Enter a value to match on.
    4. Click **Done**.
7. Drag other fields onto the Include canvas and configure them as needed.
8. Set the AND/OR operator across all attributes.
    - **AND** returns results that match all of the rules together.
    - **OR** returns results that match any of the rules.
9. To configure rules that keep records out of the segment, click **Exclude**, and then add and configure attributes.
10. Save the segment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example Klara wants to exclude people who have received at least 5 emails from her already. On the Exclude canvas, she uses the aggregation fields to group matches using the values Count is at least 5.

![Measurement, Operator, and Value fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_audiences_segment_aggregate_example.png)

Each time you save a segment, Salesforce estimates the number of matching records in the segment population. When you publish a segment, the system requests the latest available data.

After you save the segment, you can use the segment in other campaigns. To base a future segment on this one, drag it from the Segments tab on the attributes pane onto the canvas.

#### See Also

- [_Salesforce Help_: Increase Segment Refresh in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_rapid_segment_publish.htm&language=en_US)