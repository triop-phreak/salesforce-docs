---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0396f5adfa6993781beb89ea91363e101e1f5a69d0588657d1be7a23f10c8d2e
title: Changed Connect in Apex Input Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_connect_in_apex_input_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_input_classes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d141f4f0239ef7fccbafcb9d4fbf1f8d08441ddd16f843931ca09223dbc8f745
description: These input classes have changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Connect in Apex Input Classes

These input classes have changes.

## Commerce

`ConnectApi.EnsureFundsAsyncInputRepresentation`

This input class has these new properties.

- `isAllowPartial`—Specifies if the invoice can be funded through multiple, partial payments.
- `SequenceOrderPaymentSummaryInputList`—Order payment summary preferred sequence list.