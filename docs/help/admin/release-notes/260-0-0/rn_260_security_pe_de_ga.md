---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1c9f1043f7561d021daffd20526f3ec924ae7a042c65a367f7b8b38c1ab59cf
title: Encrypt Your Entire Database (GA Release)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_260_security_pe_de_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_260_security_pe_de_ga.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ded95aacf46a54b78e9ed1ff4caf58df743f470ba493b197d8ff539a3bb56ea
description: Database Encryption is generally available worldwide. It began its deployment in Winter '26. Due to the pace of the controlled release, some regions lagged in enabling the new feature. Database Encryption allows you to sort, filter and reference encrypted data without functional or performance tradeoffs. You can still apply Field Level Encryption to individual fields if required.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Encrypt Your Entire Database (GA Release)

Database Encryption is generally available worldwide. It began its deployment in Winter '26. Due to the pace of the controlled release, some regions lagged in enabling the new feature. Database Encryption allows you to sort, filter and reference encrypted data without functional or performance tradeoffs. You can still apply Field Level Encryption to individual fields if required.

**Where:** This change applies to Lightning Experience and Salesforce Classic (not available in all environments) in Enterprise, Performance, Unlimited, and Developer editions using Hyperforce in a cell where Database Encryption is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Database Encryption is now generally available. The feature is being deployed to all Hyperforce instances.

**How:** In your org, on the Encryption Settings page, choose the **Encrypt the Transactional Database** toggle. Salesforce begins encrypting data with your tenant-specific Shield key. Your other encryption settings (Fields and Files, Search Indexes, and Event Log Data) are unchanged.