---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b476d74c8fe804c1628b4a0be67ecce71392679716bd4dad6ac71c49a3c55d1c
title: Identify Unique Subscribers Using Keys in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_migrate_your_account_to_use_the_subscriber_key_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_migrate_your_account_to_use_the_subscriber_key_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 946f24631518bae7a3f8d108467b8721266404f30eafbbaa04673de418de07f6
description: Identify unique subscribers by a value that isn’t an email address by enabling subscriber keys. Changing your implementation to use subscriber keys takes careful planning to avoid losing data during the process. To learn the best way to prepare and migrate your data, work with your account executive.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Identify Unique Subscribers Using Keys in Marketing Cloud Engagement

Identify unique subscribers by a value that isn’t an email address by enabling subscriber keys. Changing your implementation to use subscriber keys takes careful planning to avoid losing data during the process. To learn the best way to prepare and migrate your data, work with your account executive.

When organizing your migration data, make sure that every subscriber record contains a unique value for the subscriber key. The migration process can take up to one week during which your account can’t send messages or process imports.

1. Contact your account executive regarding your data structure and planning the migration.
2. Choose an identifier for your subscriber key, and apply those values to every subscriber.
3. If you use SOAP API, modify your code to include the SubscriberKey property for all Subscriber and Retrieve calls.