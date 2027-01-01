---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd263e6bc84fbbd846066e3873af6dc0e856c0b22ff0c79b76bec78265b903e8
title: Sequential Filter Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sequential_filter_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sequential_filter_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 951ecd9ad694415ec7806aa5fa68ea2b014a0b6acb59ea4baf72fc2c11dc2934
description: Use sequential filters when the order and timing of engagement events determine whether an individual qualifies for a segment.
products:
  - Data 360
release: "264"
---
# Sequential Filter Examples

Use sequential filters when the order and timing of engagement events determine whether an individual qualifies for a segment.

## Identify Individuals Who Complete a Journey

To identify individuals who clicked an email and then completed an order within two days, configure these sequence steps:

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Filter **Email Engagement** where **Email Channel Action** is Clicked.
- Add **Sales Order** as the next step.
- Configure the connector as **Then** and **Within 2 Days**.
- Filter **Sales Order** where **Order Status** is Completed.

This sequence qualifies individuals whose completed order occurs after the email click and within the two-day connector window.

## Identify Individuals Who Don't Complete a Follow-Up Event

To identify individuals who added an item to a cart but didn't complete checkout within 1 day, configure the cart event as the first step. Add the checkout event as the next step, and configure the connector as **Then Not** with a 1-day window.

This sequence qualifies individuals who performed the first event but didn't perform the next event during the connector window.