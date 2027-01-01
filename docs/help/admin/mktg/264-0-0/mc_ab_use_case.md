---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be387adbccedd46743e205e5aa335aee25056e9331fa34dd93e647ccfb84136
title: Operator Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccc96e51824795232e9f3e3a3f0d0a74d2107bba21e022469fba5e63046d2c60
description: When you define and segment your audience in Audience Builder, work with operators to change the logic of your expressions.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Operator Use Cases

When you define and segment your audience in Audience Builder, work with operators to change the logic of your expressions.

OR indicates you want the union of subscribers satisfying one case or another. For example, select the union of subscribers who bought shoes with the subscribers who bought equipment. A subscriber only needs to appear in one of these categories.

AND indicates you want the intersection of subscribers satisfying multiple criteria. For example, select the intersection of subscribers who bought shoes with the subscribers who bought equipment. A subscriber must appear in both of these categories.

INCLUDE indicates you want the subset of subscribers meeting certain criteria who appear in the superset of subscribers meeting some other criteria. For example, select subscribers who made a purchase in the last 30 days, and then select only those subscribers who purchased shoes.

![Operator Logic Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_operator_logicb.png)

This diagram compares the different operators as used in the application with the corresponding data table.

![Operators Table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_operators_final.png)

Using this data table, these behaviors for each operator identify subscribers who placed orders:

- OR – Person IDs 1 and 2 placed an order in category B. Person IDs 1, 2, and 3 placed an order costing $90. The resulting audience contains all 3 persons since each person either bought something in category B or purchased $90 worth of products.
- AND – Person IDs 1 and 2 placed an order in category B. Person IDs 1, 2, and 3 placed an order costing $90. The resulting audience contains Person IDs 1 and 2 because they both made a purchase in category B and reached a total purchase of $90.
- INCLUDE – Person IDs 1 and 2 placed an order in category B. Person IDs 1, 2, and 3 placed an order costing $90. The resulting audience contains only Person ID 2 as the only person who made a purchase from category B where that specific purchase cost $90.

After dragging attributes from the Attribute Library onto the canvas, the attributes appear as criteria rows for further manipulated.

## Use Case for Excluded Subscribers

This example demonstrates how to exclude subscribers who did not perform a specific action:

- Select subscribers whose page browsed IS NOT some-specific-page-name
- Select subscribers whose product purchased IS NOT Light Bulbs
- Select subscribers whose last click IS NOT Last 30 Days
- Select subscribers whose Product Category Browsed IS NOT Men's:

![Filter Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_use_case_filter.png)

The previous examples include 1-to-many records. If the subscriber satisfies any other criteria, the filter will include that subscriber.

This example shows subscribers who did not purchase a docking station. However, the filter will include purchasers of docking stations if they purchased anything else.

To accomplish the exclusion, use a non-publishing segment. Select those subscribers in a segment and then don't publish that segment. The Segment tab provides 1:1 records and ensures that you remove all of those subscribers that meet your exclusion criteria.

In this example, the segment criteria select subscribers who browsed a particular section of your website. When that segment appears at the top of your segmentation rules, the rules exclude those subscribers from subsequent criteria.

![Channel and Filter Criteria Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_channel_filter_criteria.png)

Finally, when publishing the audience, you exclude the segment from your published data set:

![Excluded Segments Screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/ab_use_case_final.png)