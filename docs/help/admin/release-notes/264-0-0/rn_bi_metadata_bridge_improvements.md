---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cd1f205dac2ba56a876eec43159305bb7a9f36ec5d53409b7e55322c43642b4
title: Import Buckets, Dataflows, and Field Labels into Your Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bi_metadata_bridge_improvements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_metadata_bridge_improvements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01b797c7ab8a81b8f4016ee78a61f6f8c4c60d0c9a9c0c960bb5978b8300c0b6
description: Bring your recipe buckets, legacy dataflows, and dataset field labels into the semantic models that the CRM Analytics Metadata Bridge generates. Bucket transformations become calculated fields, dataflows work as sources alongside recipes, and dataset XMD labels become display names. For example, fields show up as "Annual Revenue," not "AnnualRevenue." Move more of your CRM Analytics data into semantic models and keep more of your customizations.
products:
  - Cross Cloud
release: "264"
---
# Import Buckets, Dataflows, and Field Labels into Your Semantic Model

Bring your recipe buckets, legacy dataflows, and dataset field labels into the semantic models that the CRM Analytics Metadata Bridge generates. Bucket transformations become calculated fields, dataflows work as sources alongside recipes, and dataset XMD labels become display names. For example, fields show up as "Annual Revenue," not "AnnualRevenue." Move more of your CRM Analytics data into semantic models and keep more of your customizations.

**Where:** This change applies to CRM Analytics in Lightning Experience in Developer, Enterprise, Performance, and Unlimited editions.

**How:** The CRM Analytics Metadata Bridge applies these changes automatically when it generates a semantic model. To get buckets, dataflow sources, and field labels, generate a new semantic model.

#### See Also

- [_Salesforce Help_: Create and Extend Semantic Models with the CRM Analytics Metadata Bridge](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge.htm&language=en_US)