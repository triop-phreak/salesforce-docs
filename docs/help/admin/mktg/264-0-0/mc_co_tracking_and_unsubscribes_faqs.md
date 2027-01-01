---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 599c3d29aa5ca9bb88b6aa53d0843a21970ab89a59ff4c10868f4c7fdedc3082
title: Tracking and Unsubscribes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_tracking_and_unsubscribes_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_tracking_and_unsubscribes_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3546b0f7e1273a4134860609b005bede41bec33c5cf7242ce4c6fbf469dc0a8c
description: Answers to your questions about Marketing Cloud Connect for Marketing Cloud Engagement tracking and unsubscribes.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Tracking and Unsubscribes

Answers to your questions about Marketing Cloud Connect for Marketing Cloud Engagement tracking and unsubscribes.

## What Options Are Available for Tracking?

Under tracking preferences in Marketing Cloud Connect settings, you can specify the level of tracking: aggregate, individual, link detail and sent events. A time-based utility for deleting tracking data is also available through the Configure Integration section of the Marketing Cloud tab in the CRM.

## Can Users Turn Off Tracking?

Yes. Tracking options can be deselected from the tracking preferences section in Marketing Cloud Connect settings. If reducing data storage is a higher priority than tracking individual results, you can also override individual level tracking during a send.

## How Can a Subscriber Unsubscribe?

There are multiple ways to unsubscribe a subscriber from receiving communications.

- A subscriber opts out by clicking the link to the profile center included in each email. The user is unsubscribed in the Marketing Cloud and the Email Opt Out flag is checked in the CRM.
- A subscriber can click a link to a custom profile center and opt in or out of specific communications.
- A Salesforce user can unsubscribe or opt out a subscriber manually within the CRM.
- An Engagement user can unsubscribe or opt out a subscriber manually in Engagement.
- A Salesforce user can unsubscribe or opt out a subscriber manually within the CRM by clicking the Unsubscribe/Resubscribe link in the ContactActions Visualforce Page if it has been added to the Lead/Contact page layout.

A Marketing Cloud user can unsubscribe or opt out a subscriber manually in Marketing Cloud, but the opt-out flag in CRM isn’t set. This action can cause the subscriber to become out of sync.

#### See Also

- [Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_co_reports.htm&release=264.0.0&type=5 "View a list of standard Marketing Cloud Connect for Marketing Cloud Engagement reports and report types.")
- [Schedule Reports in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_overview.htm&language=en_US)