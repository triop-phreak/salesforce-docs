---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8e8db71c6afd1761bc17010d32dbe299aa33fd2b36d4823041fd4e29ee8f1aa
title: Segment Activations to Ad Audiences Partner Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ad_audiences_segment_activations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_segment_activations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9037aa0a6cdb5c79f57b10db1b68e26f3e3bef17bcb89f6f0a7bb2481d85b4c5
description: Activate audience segments to Ad Audiences partner platforms for targeting advertising campaigns to known customers.
products:
  - Data 360
release: "264"
---
# Segment Activations to Ad Audiences Partner Platforms

Activate audience segments to Ad Audiences partner platforms for targeting advertising campaigns to known customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US&amp;type=5l" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with add-on license: <strong>Ad Audiences</strong></td></tr></tbody></table>

Data 360 supports audience segment activations to these partner platforms.

- [Amazon Ads](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-amazonadsadaudiences-connector.html)
- [Google Ads](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleadsadaudiences-connector.html)
- [Google DV360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googledv360adaudiences-connector.html)
- Google Ads Manager
- [LinkedIn Campaign Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedinadaudiences-connector.html)
- [Meta Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-metaadaudiences-connector.html)
- [Pinterest Business Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-pinterestadaudiences-connector.html)
- [Snapchat Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-snapchatadaudiences-connector.html)
- [TikTok Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tiktokadaudiences-connector.html)
- [LY Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-lyadsadaudiences-connector.html)
- [Reddit Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-redditadaudiences-connector.html)
- [X Ads Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-xadsadaudiences-connector.html)

After the initial activation, segment activations support incremental refresh.

**Considerations**

- Match rates on platforms depend on the quality and completeness of identity signals that you map during activation. Mapping extra attributes such as location, phone number, and device IDs increases match rates.
- Each platform enforces a minimum audience size for segments. This minimum limit applies to the matched audience count and not the segment size. If the matched audience is lower than the platform's requirement, Data 360 sends the segments to the platform, but the platform doesn't target that segment in campaigns. For example, TikTok requires a minimum of 1000 total matched users per segment. So, if you activate a segment with 5000 records to TikTok, TikTok targets the members of your segment only if they can match at least 1000 records from your segment to the users on their platform.
- After the initial activation, subsequent updates are activated incrementally by default. Incremental segment activations run on the segment's refresh schedule and include add, update, and delete signals. See [Activation Refresh Types](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_publish_types.htm&type=5&language=en_US).
- Full refresh resends the entire segment to prevent audience expiration on platforms that enforce time to live (TTL) restrictions. You can also use full refresh to handle major mapping changes or segment updates. In certain platforms, full refresh results in a delete-all-then-refill process, and in others it just resends the complete current segment membership without deleting anything.
- If you add activation filters after the initial publish, Data 360 applies the filter criteria to future incremental updates only. In other words, adding activation filters to an activated segment doesn't filter out profiles already sent to the platform. To update your segment after it's activated, edit the segment membership or create an activation to make sure that the audience segment reflects the updated filter.
- Activating to multiple platforms requires a separate activation per platform, even when you're activating the same segment.
- Creating and activating audiences consumes Segmentation and Activation credits.
- You can't duplicate an activation target in a data space. Choose a different data space or account ID.

## Company List Activation

Activate dynamic company-level audience lists to Ad Audiences partner platforms. Use this type of activation for B2B targeting by segmenting at the company level instead of individual users.

Data 360 currently supports [LinkedIn Campaign Manager](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedinadaudiences-connector.html#company-list-activation) only for company list activation.

**Considerations**

- Build your segments on account data. Segments built on individual data aren't compatible with company list activation.
- Use the same activation target for both user segment activation and company list activation.
- Map optional attributes such as city, state, and country to improve the accuracy of matches between your list and company records.

## Anonymous Audiences

Activate audience profiles based on pseudonymous identifiers rather than personally identifiable information (PII). Google Ads and Google DV360 support activating segments of website visitors by using first-party cookie IDs synced with their platforms. In Pinterest, you can activate audiences by using mobile advertising ID (MAID) only. If you select this option, you can target mobile device users without requiring other identifiers, such as email ID or phone number.

Use these activations to retarget both known and unknown users based on observed web browsing behavior.