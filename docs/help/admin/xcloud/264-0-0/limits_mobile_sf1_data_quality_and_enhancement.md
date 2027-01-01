---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce92add147937f064a252df1f794905dab31909bc8ff129d501104526405e33c
title: "Data Quality and Enhancement: What’s Different or Not Available in the Salesforce Mobile App"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/limits_mobile_sf1_data_quality_and_enhancement.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.limits_mobile_sf1_data_quality_and_enhancement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e5f255c6be9790976153cb9e62f9026860660fe695dc7767c80eaec0d94c8a4
description: Learn the differences between the Salesforce desktop site and the Salesforce mobile app.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Data Quality and Enhancement: What’s Different or Not Available in the Salesforce Mobile App

Learn the differences between the Salesforce desktop site and the Salesforce mobile app.

## Duplicate Management

- The Salesforce mobile app doesn’t alert users to existing duplicate accounts, contacts, or leads.
- The Salesforce mobile app does alert users when they’re about to create an account, contact, or lead that appears to duplicate an existing record.
- Each possible duplicate is shown on a “duplicate card.” The app displays a maximum of 30 duplicates (10 per object), even if there are more.
- A duplicate card displays three fields, which are derived from the search results format defined for your org, not from the associated matching rule.
- If users tap a duplicate card that appears while they’re editing or creating a record, any information they entered before tapping the card is lost.
- By default, duplicate rules run when users complete fields on a record, rather than when they save a record.
- The Salesforce mobile app doesn’t support merging of records.

## Data Assessment and Data Integration

- Data Assessment for data in AppExchange packages isn’t available.
- Account Data Assessment isn’t available.
- You can see fields that were updated by data integration rules, but you can’t use Data Integration to manually update records.