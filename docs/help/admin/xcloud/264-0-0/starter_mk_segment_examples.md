---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f97ce8a8e8d38e802b950f2fa163819fdb5c21f7ed9983dd5b92d4ac18400bcd
title: Segment Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/starter_mk_segment_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.starter_mk_segment_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 960c75b50e9b05106a384bf0781e0f6d2fbd87883a5b3e0f2c5d0753a8a584b4
description: The quickest way to get started with segments is to use the quick filters or send to campaign members options. But if you want to further customize your audience segments, use Segment Builder. For best results, verify field values on corresponding records, and copy and paste those values into the segment canvas.
products:
  - Cross Cloud
release: "264"
---
# Segment Examples

The quickest way to get started with segments is to use the quick filters or send to campaign members options. But if you want to further customize your audience segments, use Segment Builder. For best results, verify field values on corresponding records, and copy and paste those values into the segment canvas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Free</strong>, <strong>Starter</strong>, and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

## Email Opens in Recent Time Frame

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_example.png)

Example

These rules pull leads and contacts who opened any email they received from you in the last 90 days.

- Primary object: Email Engagement
- Operator: AND
- Engagement Channel Action: Is Equal To Open
- Engagement Date Time: Last Number Of Days is 90

![Segment criteria showing Email Engagement fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/mcu_segment_opened_email_in_timeframe.png)

## Engagement with a Specific Campaign’s Email

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_example.png)

Example

These rules pull leads and contacts who interacted with a certain campaign’s email. Engagement channel action values include Send, Open, Click, Bounce, Complaint, and Opt Out. To filter positive or negative actions, use one or more of these values.

- Primary Object: Bulk Email Message
- Operator: AND
- Campaign: Is Equal To Fall Service Reminders
- Engagement Channel Action: **Has value**

![Segment criteria showing Bulk Email Message fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/mcu_segment_campaign_no_engagement.png)

## Open Opportunities with Specific Lead Sources

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_example.png)

Example

These rules pull leads and contacts who were sourced from a trade show or webinar and now related to an open opportunity. Verify available Lead Source field values before entering values on the segment canvas.

- Primary Object: Opportunity
- Operator: OR
- Lead Source: Contains tradeshow
- Lead Source: Contains webinar

![Segment criteria showing Opportunity fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/mcu_segment_opps_lead_source.png)

## Open Opportunities Worth a Certain Amount

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_example.png)

Example

These rules pull leads and contacts with an open opportunity that’s valued at more than $10,000.

- Primary Object: Opportunity
- Operator: AND
- Opportunity Stage: Does Not Contain Closed
- Total Amount: Is Greater Than 10000

![Segment criteria showing Opportunity fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/mcu_segment_open_opps_amount.png)