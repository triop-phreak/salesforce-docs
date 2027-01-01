---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a9a8914242afa371e554825070dc5a415529e024b6cc2c931f7bab9574bcee5
title: Executive Briefs Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/executive_briefs_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.executive_briefs_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8521b71a9e23c04f660641eefff4d4600f7e58d081dec91d066098d5957c893f
description: Review these considerations and limits before you set up Executive Briefs.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Executive Briefs Considerations and Limitations

Review these considerations and limits before you set up Executive Briefs.

## Limits

- **Data Masking**: Orgs that use data masking are not supported to receive executive briefs.
- **Foundational Insights**: You can select up to three Foundational Insights to be summarized in the executive brief.
- **Active briefs**: Your org supports up to 10 active Executive Briefs at a time. If you try to create or activate an 11th brief, Executive Briefs either creates it as inactive or blocks activation, and shows a message telling you to deactivate an existing brief first.
- **Subscribers per brief**: Each brief supports up to 25 subscribers. If you try to add a 26th subscriber, Executive Briefs doesn't add them and shows a message suggesting you create a new brief instead.
- **Scheduling**: You can't reschedule a brief after creation. To use a different schedule, create a new brief.

## Data Visibility

Each brief is generated separately for every subscriber, so a subscriber only sees insights they're entitled to. Visibility follows the org's role hierarchy: a subscriber's brief includes insights from their own calls and from the calls of people who report to them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Depending on how many people a user manages, and how many calls those users own, their report may focus on just their most recent insights.

## No Qualifying Insights

If a subscriber has no qualifying insights during a scheduled run, they don't receive a brief for that period. Executive Briefs doesn't send an empty or placeholder brief.

## Brief Configuration Visibility

Subscribers can't view, modify, or delete brief configuration data, such as the brief's name, schedule, or list of recipients.