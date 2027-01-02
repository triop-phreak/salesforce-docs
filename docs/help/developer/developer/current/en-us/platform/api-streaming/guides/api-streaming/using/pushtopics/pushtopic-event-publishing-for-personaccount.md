---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 955ca7ee31604ca64cd699dfddd7a4a75006289533a9629cd31f5cd77cad3531
title: PushTopic Event Publishing for PersonAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/pushtopics/pushtopic-event-publishing-for-personaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/pushtopic-event-publishing-for-personaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bab18aa811573b950d0bb41addaeff6e2aceb08071b6febc0f0d00217f4b1870
products:
  - Salesforce Platform
---

# PushTopic Event Publishing for PersonAccount

PushTopic only targets the Account record when publishing events for changes to a PersonAccount. Although a PersonAccount is internally composed of one Account record and one Contact record, changes to the Contact record are handled through the Account record with which it is associated in PushTopic event subscriptions. Therefore, PushTopic events are based solely on changes to the Account record.

