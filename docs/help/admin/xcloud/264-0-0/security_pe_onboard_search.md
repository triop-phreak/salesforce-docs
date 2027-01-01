---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e07a4430ee74769545112021f9d8009a4dba0d6521b1bfc66220f945afdbbca8
title: Onboard Search Index Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_onboard_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702de4fd5a1fd14212571cb769e7d8aecb7249a4aa2b506349e9233d246ccde3
description: Search is a feature integrated into your Salesforce org. Search index encryption supplies encryption keys specifically for your search indexes, protecting any sensitive information within them. You can turn it on and off at any time. You can also rotate the root key, data encryption key (DEK), or tenant secret.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Onboard Search Index Encryption

Search is a feature integrated into your Salesforce org. Search index encryption supplies encryption keys specifically for your search indexes, protecting any sensitive information within them. You can turn it on and off at any time. You can also rotate the root key, data encryption key (DEK), or tenant secret.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Prepare to Use Search Index Encryption

We recommend that you take these steps before you get started.

- Read about [Learn About Search Indexes](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_index_about.htm&release=264.0.0&type=5 "Except for Data 360, Salesforce products use traditional keyword indexing and store these keywords at rest in search index files. Shield Platform Encryption Add another layer of defense for personally identifiable information (PII) or other sensitive data that users search for. Encryption keeps tokenized search indexes unreadable to unauthorized parties if the indexes are compromised."), the [search index encryption process](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_process.htm&release=264.0.0&type=5 "Salesforce's search engine, powered by Apache Solr and Apache Lucene, organizes record data in a scalable, partitioned search index. Search Encryption secures org-specific search index files (.fdt, .tim, and .tip file types) using a unique AES-256 bit key. This encryption happens at the segment level, ensuring all index operations in memory are encrypted. Access to the encrypted search index and key cache is strictly via programmatic APIs."), and [how to set it up](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_seas.htm&release=264.0.0&type=5 "In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.").
- Plan to test your encrypted search in a sandbox thoroughly before migrating your production org.

## First Use of Search Index Encryption

Salesforce can create search indexes as soon as you begin using your org. When you turn on search index encryption, any plain text indexes are encrypted in place.

Most Salesforce products use traditional keyword indexing. Einstein Search enhances this experience with AI-powered personalization and natural language query processing, but it’s a keyword search. Shield Platform Encryption secures the search indexes across Salesforce's standard (non-Data 360) platforms.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Salesforce search index encryption isn’t the same as Data 360 search. Salesforce Data 360 uses vector search for semantic understanding and powering sophisticated AI features. Platform Encryption for Data 360 is responsible for encrypting the unique vector search indexes within Data 360 itself.

## Turning off Search Index Encryption

If you decide to turn off search indexes encryption, Salesforce gradually decrypts search indexes. This process isn’t immediate, but usually completes within seven days.

## Rotating Search Index Encryption Key Material

When you rotate your search index keys, Shield Platform Encryption archives your existing keys. We never destroy them. There’s no background sync for search indexes. Instead, your search indexes are gradually encrypted with the new DEK or tenant secret.