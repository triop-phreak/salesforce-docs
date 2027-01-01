---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31ae8e16beae43dce467f99c8893fb4952576672243fcacf55c427862205c25f
title: Schedule an Audience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_schedule_an_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_schedule_an_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c503801425ad6e6092ffdc42ec0c45036f8e3ceb14d1192e42e0fb50a351997
description: To determine how often Journey Builder admits contacts from an audience, set a schedule. To prompt the schedule tile to appear, configure an entry source.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Schedule an Audience

To determine how often Journey Builder admits contacts from an audience, set a schedule. To prompt the schedule tile to appear, configure an entry source.

The schedule doesn’t start until the journey is activated. If contact records are being evaluated when the next scheduled run begins, that run is skipped. Remaining records are processed in the next run.

1. Click **Schedule**.
2. To determine when and how often the journey admits contacts, select a schedule type.
3. Choose when MobileConnect contacts enter the journey.
    1. When you select **Run Once**, choose to evaluate contacts one time at activation or at a specific date and time.
    2. When you select **Recurring**, specify a start date when contacts enter the journey, how frequently contacts are evaluated for admission, and how many times they’re evaluated.