---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3636ad5036fb6b62e17a67ffab6125e3a271fd87b64dce9e1d8e269ba545c2e5
title: "Behind the Scenes: The Search Index Encryption Process"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_search_encryption_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1e28648667f7dd5a11054fdb0e9594ac7d360f1686d42861eeb9ef5a2b505ac
description: Salesforce's search engine, powered by Apache Solr and Apache Lucene, organizes record data in a scalable, partitioned search index. Search Encryption secures org-specific search index files (.fdt, .tim, and .tip file types) using a unique AES-256 bit key. This encryption happens at the segment level, ensuring all index operations in memory are encrypted. Access to the encrypted search index and key cache is strictly via programmatic APIs.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Behind the Scenes: The Search Index Encryption Process

Salesforce's search engine, powered by Apache Solr and Apache Lucene, organizes record data in a scalable, partitioned search index. Search Encryption secures org-specific search index files (.fdt, .tim, and .tip file types) using a unique AES-256 bit key. This encryption happens at the segment level, ensuring all index operations in memory are encrypted. Access to the encrypted search index and key cache is strictly via programmatic APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

Admins enable "Encrypt Search Indexes" to activate this feature, prompting Shield Platform Encryption to create and store a Data Encryption Key (DEK). Once the DEK is active, search index encryption begins. When records are created or edited, the encryption service uses the DEK (retrieved from cache or the Shield KMS via TLS-encrypted channels) to encrypt data with AES-256 and a random initialization vector (IV). The key ID and IV are then saved in the search index. For searches, the relevant index segment is opened, the key ID and IV read, and data decrypted before processing.

For orgs utilizing the updated search index framework, this process is streamlined: all indexes for all fields are automatically encrypted without needing a specific encryption policy. Admins can manage this by turning encryption on or off, generating new root keys, or generating new DEKs.

In orgs not yet on the updated framework, a security administrator must enable Search Index Encryption from Setup. This involves creating a tenant secret of the "Search Index" type, then enabling "Encryption for Search Indexes," and finally configuring an encryption policy by selecting specific fields and files to encrypt. In this setup, an org-specific HSM-derived key is generated on demand from the tenant secret and securely passed to the search engine’s cache.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If Salesforce admins disable encryption on a field, all index segments that were encrypted are unencrypted and the key ID is set to null. This process can take up to seven days.