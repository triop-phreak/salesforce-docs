---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f00bd183ba233b4497a5d82c06ca4b3c34b756c2c6d398b3aec7f3fe6c0232c
title: Classification Tags in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_assigning_classification_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_assigning_classification_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6f34d7fb9c775547573978af5397d37bfc9ebd175059871de32bdf67f862f7
description: Classifications provide additional context and meaning within a taxonomy. They allow you to categorize data based on predefined criteria such as sensitivity or intended use, making it easier to manage, protect, and use data appropriately.
products:
  - Data 360
release: "264"
---
# Classification Tags in Data 360

Classifications provide additional context and meaning within a taxonomy. They allow you to categorize data based on predefined criteria such as sensitivity or intended use, making it easier to manage, protect, and use data appropriately.

For example, you can classify healthcare data subject to HIPAA regulations as PII Sensitive to indicate its need for special handling. Classifiers can also group tags that require common policy actions. This approach allows you to apply policies consistently across all objects that share the same classification. For instance, if you define a masking policy for data classified as Sensitive, you need to set up the policy only one time. As new data objects are created, simply assigning them the Sensitive classification (when appropriate) automatically enforces the policy without the need to recreate or modify it.