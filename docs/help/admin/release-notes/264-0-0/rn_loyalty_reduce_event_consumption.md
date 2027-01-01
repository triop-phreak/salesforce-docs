---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1792dce0aea886333ce2847f69d1b7117866aee334c4d23621db2d190a874766
title: Reduce Event Consumption with Smarter Loyalty Transaction Journal Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_reduce_event_consumption.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_reduce_event_consumption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64a14140df0e2292bf481cdccdd11dbb0e27b88891e94f4f178e346598ca48cb
description: Configure Loyalty Management to create transaction journals during real-time processing only when transactions result in record changes or meet promotion requirements. This optimization applies only to real-time processing via the Transaction Journals Execution API, with no impact on batch processing.
products:
  - Cross Cloud
release: "264"
---
# Reduce Event Consumption with Smarter Loyalty Transaction Journal Creation

Configure Loyalty Management to create transaction journals during real-time processing only when transactions result in record changes or meet promotion requirements. This optimization applies only to real-time processing via the Transaction Journals Execution API, with no impact on batch processing.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**Why:** Loyalty Management creates transaction journals during real-time processing only when a loyalty program process performs one of these actions.

- Credit or debit points
- Issue or redeem vouchers
- Assign badge
- Issue game rewards
- Change member tier
- Update member attribute values
    
    Loyalty Management tracks member attribute values by using engagement attributes or promotion party usage records.
- Create, update, or delete records
- Send email
- Run flow
- Run program process

**How:** In Setup, find and select **Loyalty Management Settings**. Turn on **Transaction Journal Creation for Reward or Write Activities Only**.