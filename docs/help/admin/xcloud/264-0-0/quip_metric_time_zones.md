---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d80c6139d88405dcca1c7529203001ec182a4cbf71340b6da82d45daff8add
title: What Time Zone Is Used for Quip Metric Reporting?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_metric_time_zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_metric_time_zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f91fd6778aff3d477c228bb75af06f51ee07253fd52c3ccf6324337aca9cfe67
description: Quip metrics are aggregated for a given day in Coordinated Universal Time (UTC), but Salesforce reports show metrics in your local time zone. At certain times of day, UTC differs by 1 day from your time zone. For this reason, Quip metrics from a single date sometimes appear incorrectly in your Salesforce reports. To see more accurate metric dates, report on the Metric Date Only and Last Updated Date Only fields.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# What Time Zone Is Used for Quip Metric Reporting?

Quip metrics are aggregated for a given day in Coordinated Universal Time (UTC), but Salesforce reports show metrics in your local time zone. At certain times of day, UTC differs by 1 day from your time zone. For this reason, Quip metrics from a single date sometimes appear incorrectly in your Salesforce reports. To see more accurate metric dates, report on the Metric Date Only and Last Updated Date Only fields.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_example.png)

Example Let’s say that you have users in your org who work across different time zones, and a user in London edits a Quip document on November 15. Any edits made over a 2-hour period are aggregated as one edit. Quip aggregates the user’s edits at 10:00 AM GMT and 6:00 PM GMT, for a total of two edits on November 15 in UTC.

If you report on the Metric Date and Last Update Date fields in Salesforce, users across the org see different results based on their local time zone.

- A user in London sees two edits on November 15 at 12:00 AM GMT.
- A user in California sees two edits on November 14 at 4:00 PM PST.
- A user in Singapore sees two edits on November 15 at 8:00 AM SST.

If you report on the Metric Date Only and Last Updated Date Only fields, all users across the org see two edits on November 15.