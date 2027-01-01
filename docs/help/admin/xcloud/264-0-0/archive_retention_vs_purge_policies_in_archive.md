---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2edc6af27c2207908b8ecb36694d96d53516765013aaeb43759bfa1f5683ee85
title: Retention Vs Purge Policies in the Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_retention_vs_purge_policies_in_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_retention_vs_purge_policies_in_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0327e84929a15b86025ba596c68cc37dfff09adc3f53e6c18ae054f4d0a02a09
description: Retention sets how long Archive keeps records, and each archive policy has one retention period and one Source. A purge policy deletes records before that period ends, such as for Right to Be Forgotten requests.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Retention Vs Purge Policies in the Archive App

Retention sets how long Archive keeps records, and each archive policy has one retention period and one **Source**. A purge policy deletes records before that period ends, such as for Right to Be Forgotten requests.

When you archive data, you create an archive policy that sets how long Archive keeps each record. This retention period is based on legal requirements or a set of criteria specific to your company.

A purge policy deletes records that meet criteria you define, even if their retention period hasn't ended.

Both retention and purge permanently delete records from Archive.

## Retention and Purge Compared

Retention is the default expiration set on the archive policy. A purge policy deletes records earlier, based on its own criteria.

| Characteristic | Retention | Purge |
| --- | --- | --- |
| Defined in | Retention period in the archive policy | Criteria in the purge policy |
| Deletes records | When the retention date is reached | When records meet the purge criteria |
| Runs | Automatically | Automatically or manually |
| Activities tab label | Purge by Retention | Purge |

## Retention

Retention is the period during which Archive keeps archived records.

You define the retention period when you set up the archive policy. Legal requirements, regulations, business needs, or other criteria specific to your company determine its length.

Each archive policy has one retention period and one **Source**. The **Source** sets the date that the retention period counts from. The options are **Archived Date** (default), **Created Date**, and **Last Modified Date**.

During the retention period, the archived data remains accessible in Archive and isn't deleted automatically. When the retention date is reached, Archive deletes the data. The Activities tab shows these deletions as Purge by Retention.

## Purge

A purge policy permanently deletes data from Archive before its retention period ends.

Purging happens when a record meets the criteria in the purge policy. The policy runs automatically, or you run it manually as a custom action. The criteria in the purge policy override the retention period, except for records under legal hold or records protected by Archived Data Protected from Purge.

Use a purge policy to comply with data protection regulations or to respond to data deletion requests, such as Right to Be Forgotten (RTBF) requests. These requests take precedence over the predefined retention period.

For example, your archive policy keeps cases for 7 years. In year 2, a customer submits an RTBF request. You create a purge policy that deletes that customer's archived cases without waiting for the 7 years to pass.

A purge policy deletes up to 1,000,000 records in each run. For details, see [How Purge Policies Work](https://help.salesforce.com/s/articleView?id=xcloud.archive_how_purge_policies_work.htm&release=264.0.0&type=5 "A purge policy permanently deletes archived records that match your query conditions, up to 1,000,000 records in each run. It doesn't delete records under legal hold or records protected by Archived Data Protected from Purge.").

## Vary Retention by Record Type or Field Value

To vary retention, create a separate archive policy for each record type or field value, each with its own retention period.

For example, your company keeps Billing cases for 7 years and Technical cases for 3 years. Create one archive policy for the Billing record type with a 7-year retention period. Create a second for the Technical record type with a 3-year retention period.

To delete certain records sooner, create a purge policy with a query condition on a field.

See [Create Archive Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_policies.htm&release=264.0.0&type=5 "To select specific records for archiving, define filters, schedule a process, and set data retention periods, create a policy in the Archive app.") and [Purge Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_purge_policies.htm&release=264.0.0&type=5 "Define data removal policies for archived records in the Archive app. Purge policies override the original data retention expiration set at the time of archiving. When designated to do so, purge policies permanently delete data.").

## Retention and Purge in Archive

If the retention criterion for a specific archive policy changes, then update the retention period in the archive policy.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important This change retroactively affects all previously archived records through that policy.

To avoid retroactively affecting records, deselect **Enable Policy** on this archive policy and create a clone with the newly defined retention period.

## Review Activities

The Archive Activities tab shows whether a record was purged because of the retention period defined in the archive policy or because of a purge policy.

Purge shows records removed via the purge policy.

Purge by Retention shows that records were removed when the retention period was reached.