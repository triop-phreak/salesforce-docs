---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73f5f699ec5f074ccbc0b388084c29ce6a150cc5dbc5ba3df96cde9791c145a6
title: Learn About Search Indexes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_search_index_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_index_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 889ef42c32ce15247bf7f78ea24173f85352ee33aadad7ef0a322d0d2b5ed529
description: Except for Data 360, Salesforce products use traditional keyword indexing and store these keywords at rest in search index files. Shield Platform Encryption Add another layer of defense for personally identifiable information (PII) or other sensitive data that users search for. Encryption keeps tokenized search indexes unreadable to unauthorized parties if the indexes are compromised.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Search Indexes

Except for Data 360, Salesforce products use traditional keyword indexing and store these keywords at rest in search index files. Shield Platform Encryption Add another layer of defense for personally identifiable information (PII) or other sensitive data that users search for. Encryption keeps tokenized search indexes unreadable to unauthorized parties if the indexes are compromised.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

Search functionality remains largely unaffected for most encrypted fields.

Database Encryption doesn’t include search indexes. You must turn on search index encryption to protect your search indexes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Salesforce search index encryption isn’t the same as Data 360 search. Salesforce Data 360 uses vector search for semantic understanding and powering sophisticated AI features. Platform Encryption for Data 360 is responsible for encrypting the unique vector search indexes within Data 360 itself.

#### See Also

- [Encrypt Search Index Files with a Root Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_seas.htm&release=264.0.0&type=5 "In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.")