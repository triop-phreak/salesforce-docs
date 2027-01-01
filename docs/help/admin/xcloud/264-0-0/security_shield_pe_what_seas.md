---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f617e1063e7a5e69e8ebfdd49df075ba9d40c5bfd099676d1aa3708df8b8ee41
title: What is Encrypted with Search Index Encryption?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what_seas.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_seas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fe3dd8a321849c9c3510f6ee5d2432d9e373741c9efff1e9dc465a1245713c5
description: The Salesforce search engine is built on the open-source enterprise search platform software Apache Solr. The search index, which stores tokens of record data with links back to the original records stored in the database, is housed within Solr.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What is Encrypted with Search Index Encryption?

The Salesforce search engine is built on the open-source enterprise search platform software Apache Solr. The search index, which stores tokens of record data with links back to the original records stored in the database, is housed within Solr.

The solution applies strong encryption on org-specific search index .fdt, .tim, and .tip file types by using an org-specific AES-256 bit encryption key. The search index is encrypted at the search index segment level, and all search index operations require index blocks to be encrypted in memory.

With Shield Platform Encryption, Search Index Encryption only encrypts the search indexes in the org that holds the Shield Platform Encryption license.

Search Index Encryption uses its own dedicated root key and data encryption key.

#### See Also

- [Search Indexes](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_index_about.htm&language=en_US)