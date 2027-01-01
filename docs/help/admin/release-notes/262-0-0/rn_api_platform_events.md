---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b377b2522c4e292bef2b3dc9e806fd526991571dc293396b061d7a16c08a518c
title: New and Changed Standard Platform Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_platform_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_platform_events.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d508d1df165894f3ec63c202f8cc9c302bc42427daa62ff4a40f75685d5d37
description: Receive real-time notifications from Salesforce by subscribing to the channels of these new and changed standard platform events.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Standard Platform Events

Receive real-time notifications from Salesforce by subscribing to the channels of these new and changed standard platform events.

## Commerce

Be notified when a shopper abandons their shopping cart

Subscribe to WebCartAbandonedEvent to receive notifications related to abandoned carts.

## Development

Migrate your standard volume platform events to high volume platform events

Standard volume platform events are not supported starting in Winter '27. Migrate them to high volume platform events so you can continue using them.

## Sales

Track when a lead books a meeting via a web agent or other service channel

To receive notifications related to meetings booked via web agents and service channels, subscribe to SalesMeetingBookedEvent. This object is available in API version 65.0 and later.