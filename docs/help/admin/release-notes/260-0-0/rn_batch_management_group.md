---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50754317e34049f8ef334b6f9805108c6178244a90f085585ea06465e0720c82
title: Improve Batch Job Reliability by Grouping Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_batch_management_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_group.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3a85f837f86ef2f673f9d033d2f11394515cd07efbe3134bde8edf9ef0785ef
description: Group records by using fields such as parent record ID to make batch jobs more reliable and prevent row lock errors. You can also group records by related object fields to make sure that the batch job processes records with common dependencies together. For example, you can group quotes by their related opportunity accounts to avoid conflicts during parallel processing.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Batch Job Reliability by Grouping Related Records

Group records by using fields such as parent record ID to make batch jobs more reliable and prevent row lock errors. You can also group records by related object fields to make sure that the batch job processes records with common dependencies together. For example, you can group quotes by their related opportunity accounts to avoid conflicts during parallel processing.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Batch Management is available.

![Grouping fields in batch jobs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_batch_management_grouping.png)