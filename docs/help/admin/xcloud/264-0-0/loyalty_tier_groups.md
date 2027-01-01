---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80a788dc2b46c24a281756775fe3bcbfe8641323297f477a0fa2c9bc1415bd71
title: Loyalty Tier Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tier_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tier_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dbea9d22ba537f15ad9109aec58ed40b0bc8d204bde8d9e787ba092adf6602e
description: A tier group holds the tiers that members move through as they earn qualifying points. It also sets the tier model, qualifying period, tier period, and expiration rules for those tiers.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Tier Groups

A tier group holds the tiers that members move through as they earn qualifying points. It also sets the tier model, qualifying period, tier period, and expiration rules for those tiers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

A tier group is a container for related tiers. Members move between the tiers in a group based on the qualifying points they earn through their loyalty program activities. Each tier’s sequence number sets its position in the group’s hierarchy and its minimum eligible balance sets the points that a member needs to reach it.

A tier group has these settings:

- **Tier Model** determines when the qualifying period starts. Choose one of these models:
    - **Fixed**: The qualifying period starts and ends on preset dates that are the same for all members.
    - **Anniversary**: The qualifying period starts on the day that the member joins the loyalty program and ends on the member’s enrollment anniversary. Anniversaries are counted in months or years.
- **Qualifying Period** sets how long members have to earn qualifying points. When the period ends, the member’s qualifying point balance resets to zero, and the member starts earning again from the beginning. If a tier group has multiple qualifying currencies, all of them reset on the same cycle.
- **Tier Period** sets how long a member stays in a tier before the tier expires. The tier’s expiration date is the date that the member joins the tier plus the tier period, adjusted by the Extend Expiration setting. When a tier expires, the next tier assessment can renew the member’s tier or move the member to a lower tier. A member can move to a higher tier at any time, regardless of whether the tier has expired. Members in the lowest tier don’t have an expiration date.
- **Extend Expiration** moves a tier’s expiration date later, to a consistent date. Choose one of these options:
    - **Till End of Month**: Extends the expiration date to the end of the month that it falls in.
    - **Member Enrollment Anniversary**: Extends the expiration date to the member’s enrollment anniversary. Available only with the Anniversary tier model.
    - **Qualifying Points Reset Date**: Extends the expiration date to the date that qualifying points reset. Available only with the Fixed tier model.
    - **No Extension**: Doesn’t extend the expiration date.