---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 093b3719de734a400edaf2e1d1a10e33a1714a4b8fb2162fe73a14aa1b05c134
title: MobilePush Dimension Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_mobile_push_dimension_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_mobile_push_dimension_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92472bf09ac810fa390af7d2df0d455948fd2c53a65e91765484090d59f9dbe3
description: The MobilePush Dimension Package segments large amounts of subscriber data and creates audiences for use in MobilePush. The package includes information based on application behavior and subscriber information from Audience Builder in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobilePush Dimension Package

The MobilePush Dimension Package segments large amounts of subscriber data and creates audiences for use in MobilePush. The package includes information based on application behavior and subscriber information from Audience Builder in Marketing Cloud Engagement.

Use the MobilePush Dimension Package to identify subscribers who meet these conditions:

- Spend a certain amount of time in your app as a result of a push message
- Use iOS or Android platforms
- Act on push messages

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_note.png)

Note Time values are calculated based on the Marketing Cloud Engagement server time, not on your business unit or org’s time zone. The Engagement server uses United States Central Standard Time (CST). Using CST can affect the yesterday value and other values that are related to the recency of data.

## Prerequisites

To get access to this dimension package, contact your account executive. This dimension package also requires enabling the Audience Builder Drill Tree configuration and the MobilePush app for your account.

## Dimension Package Details

MobilePush > Behavior by Application

- Last Opt-in
- Last Opt-out
- Badge Count
- Custom Mobile Tags
- Message Frequency:
    - Number of MobilePush Messages in Last 7, 14, 30 Days
    - Number of Lifetime Messages

- Message Recency:
    - Last Message Scheduled Days
    - Last Message Scheduled Date
- Message Send
    - Sent by Message Name
    - Sent by Campaign

- Activity in Application:
    - Time Spent in App from Push Message (Seconds)
    - Recency of Last Activity
- Status:
    - Number of Days on File
    - Tracking by Service Status

MobilePush > Subscriber

- By Platform
- By Days on File
- By Recency:
    - Last Push Message Sent by Days
    - Last Push Message Sent by Date