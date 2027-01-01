---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019c2c4f52742d28e2c34dc181c22f82298a10edcda4784a1011b0c61f494d27
title: "Example: A Simple Branched Cadence in Cadence Builder Classic and Cadence Builder 2.0"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/se_cadences_example_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.se_cadences_example_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d04181632672e4834ff684cde0649f1618f6b6275cd0c7bbde23971618c807f
description: See how a simple branched cadence looks in both versions of the Cadence Builder.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Example: A Simple Branched Cadence in Cadence Builder Classic and Cadence Builder 2.0

See how a simple branched cadence looks in both versions of the Cadence Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note To watch a video demonstration of building a cadence with Cadence Builder 2.0, see [Cadence Builder 2.0](https://salesforce.vidyard.com/watch/9GredDSiDxwNpWSMzzRYW6).

This social engagement cadence uses an email reply as a favorable signal to connect on LinkedIn. The cadence includes nine steps that run over approximately 9 days.

In Cadence Builder Classic, the cadence includes these elements.

- Four decision branches
- Four listener steps listening for Email Reply engagement events
- Nine cadence actions
    - One manual email (1)
    - Three automated emails (2)
    - Four LinkedIn Connection Requests (3)
    - One custom step (4)
- Four different email templates

Each branch includes a listener step that listens for a reply to the previous email step. Each listener step sends the target to a LinkedIn Connection Request step if they reply.

![The cadence structure in Cadence Builder Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_cadences_example_1_cb1.png)

In Cadence Builder 2.0, targets enter at step one on the Main track.

- The Main track includes one manual email (1), three automated emails (2), and one custom step (3).
- The Positive track includes a single LinkedIn Connection Request step (4).
- Track entry rules on the Positive track move the target from the Main track to the Positive track if they reply to any of the emails sent (5).
- The cadence exit rules remove the target from the cadence if any of the emails bounce (6). Otherwise, targets exit the cadence when they complete the last step of the branch they’re on.
- Step timing is set for each step in the same way as Cadence Builder Classic.
- The target can enter each track only once.
- No steps are needed on the Negative track because the cadence is only listening for a positive email reply engagement. If there’s no engagement, the target stays on the Main track.

![The cadence structure in Cadence Builder 2.0.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_cadences_example_1_cb2.png)