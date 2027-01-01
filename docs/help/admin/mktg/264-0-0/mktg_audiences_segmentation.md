---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb64e34f7f876112ec58e81f70c068e54a36cd8d518d446238f2c184d95b3f55
title: Understanding Segmentation in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_audiences_segmentation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segmentation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f08c8cbe947acfb3d50f576f81ca59fb28740dcefac97c759f20a1759edea18f
description: The Segments page in Marketing Cloud Next is the same one available in the Data Cloud Lightning app for Data 360. However, if you plan to use your segment with marketing campaigns, some specific field settings are required.
products:
  - Marketing
release: "264"
---
# Understanding Segmentation in Marketing Cloud Next

The Segments page in Marketing Cloud Next is the same one available in the Data Cloud Lightning app for Data 360. However, if you plan to use your segment with marketing campaigns, some specific field settings are required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

## Already using Data 360 segments?

If you’re familiar with Data 360 segments, you’re used to selecting a data space and an object to segment on. However, segments used with marketing campaign flows must use the default data space and segment on the Unified Individual object.

You usually select activation targets and activate segments, but Marketing Cloud Next doesn't require activations. After you create a segment and publish it, it’s ready to use with a campaign. Review your publishing schedule if you plan to use it with automated messages.

## New to Data 360 segments?

In its simplest form, a segment is a set of filtering rules that are used to identify matching records in your database. You start with the total available audience, and add filters to reduce that population down to your target audience. In Marketing Cloud Next, the filters are often firmographic or engagement related, and the returned records are IDs for the contact points related to matching unified individuals.

The segment canvas is where you build the rules for your segment. The attribute library shows available objects and fields. Choose the Include or Exclude tab, drag fields into the center, and then define the rule. You can nest existing segments or restrict results by aggregation criteria, such as starting with a population with at least 5 orders.

To build complex segments, group attributes in containers. When multiple container paths are shown, verify the container path for the right results. [See an example](https://help.salesforce.com/s/articleView?id=data.c360_a_container_path.htm&language=en_US).

## Other Things to Know

- A segment can contain up to 50 filters on the Include tab and 50 filters on the Exclude tab.
- You can choose a publishing schedule that meets your business needs. Before choosing these options, consider how the increased usage impacts your billing.
    - Select **Don’t Refresh** when you want to create a static segment that doesn’t change.
    - To update the segment population regularly, choose Standard Publish and refresh at **12 hours** or **24 hours**.
    - Rapid Publish uses only a week of recent data, and can refresh at one or four hours. This option can be helpful if you’re running a time-sensitive campaign or automation.
- To request the latest segment data in a multitouch campaign, choose the publish setting Immediately before running this flow in Flow Builder. This setting adds a publish to your regular segment schedule that updates the segment before starting a flow.
- Other required automated processes, such as identity resolution, make your latest data available for use in a segment. When you’ve recently updated many records, consider the timing of these processes before you use a segment. The final population of a segment can be affected depending on when these processes finish and when a message is sent.

#### See Also

- [_Salesforce_: Data Cloud Pricing Calculator](https://www.salesforce.com/data/pricing/calculator/)