---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee7db646d2a7ca6e826ee5e662aabfddff9674c3f4fdc6610fdb00a64df7f94a
title: Use Related Object Fields to Build Granular Record Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_batch_management_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_batch_management_filter.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c376e182b5d5d440379aca34431ee941e666003c58a54752f9d6e7333b1fc31e
description: Optimize batch job filters with conditions that use related object fields to make sure jobs process only records relevant to the business process. A job that rejects presented quotes for lost opportunities on cold accounts can use filters on Opportunity and Account fields to include only relevant quotes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Related Object Fields to Build Granular Record Controls

Optimize batch job filters with conditions that use related object fields to make sure jobs process only records relevant to the business process. A job that rejects presented quotes for lost opportunities on cold accounts can use filters on Opportunity and Account fields to include only relevant quotes.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Batch Management is available.

![Related object filters in batch jobs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_batch_management_filters.png)