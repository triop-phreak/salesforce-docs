---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e368ca914ceb494455288c0ba4b1a3c5e4a3d116ed0d97f2df88093832cf315b
title: Differences Between FLE and Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_tle_diff_with_fle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_diff_with_fle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bddccf000973bd8fc0c2ba3291b2d763e1e3ce6ca0ee2dbfba74fe571649c9d
description: While Database Encryption supports most Salesforce features, there are some differences in what it supports and what FLE supports.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Differences Between FLE and Database Encryption

While Database Encryption supports most Salesforce features, there are some differences in what it supports and what FLE supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

This table compares the supported and unsupported features for FLE and Database Encryption. Refer also to [Which Salesforce Apps Don’t Support Shield Platform Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_apps.htm&release=264.0.0&type=5 "Many Salesforce features work as expected when you work with data that’s encrypted with Shield Platform Encryption. Others don’t. When you apply field-level encryption (FLE) and Database Encryption in the same org, standard Shield Platform Encryption limitations apply.").

  
| Feature | App Tier (FLE) | Database Tier (Database Encryption. |
| --- | --- | --- |
| Salesforce Editions | Available as an add-on subscription in: Enterprise, Performance, and Unlimited Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption. | Available as an add-on subscription in: Enterprise, Performance, and Unlimited Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption. |
| Requires Hyperforce | No | Yes |
| Encryption Algorithm | 256-bit Advanced Encryption Standard (AES) | 256-bit Advanced Encryption Standard (AES) |
| Salesforce Key | Yes | Yes |
| BYOK (Bring Your Own Key) | Yes | Yes |
| Cache-Only Keys | Yes | No |
| EKM (External Key Management) | Yes | No |
| Key Rotation | Customers can synchronize FLE data from the Encryption Statistics page in Setup | Salesforce automatically synchronizes data to the latest key over time |
| Filtering and Queries | Limited if using deterministic encryption | Yes\* |
| Sorting | No | Yes\* |
| Search | Partial search, lookups, and certain SOSL queries | Yes\* |
| Field Limits | Some limits for non-ASCII values | Yes\* |
| What You Can Encrypt | [Standard and custom fields](https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_standard_fields.htm) | Full transactional database |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note \*When FLE is in use in addition to Database Encryption. Standard Shield Platform Encryption limitations apply.