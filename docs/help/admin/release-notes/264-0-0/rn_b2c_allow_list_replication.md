---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba14b2f8a9c14c37c55d8c079030ae528e1e5fa8af6c7cf6bb49a298e85731e8
title: Keep Service and Email Domain Allow-Lists Independent Across Instances
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_b2c_allow_list_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_allow_list_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c903b938eac362302ac1fda681cea6e49b4106917a0f953aa1a6c61c2caccb4
description: Replication no longer copies your service allow-list and email domain allow-list configurations between instances. Previously, these lists were replicated as preferences, so replicating configuration from a staging instance could overwrite the allow-lists on your production instance. Now your development, staging, and production instances each keep their own allow-list configuration, so a replication doesn't change which services and email domains you allow on production.
products:
  - Cross Cloud
release: "264"
---
# Keep Service and Email Domain Allow-Lists Independent Across Instances

Replication no longer copies your service allow-list and email domain allow-list configurations between instances. Previously, these lists were replicated as preferences, so replicating configuration from a staging instance could overwrite the allow-lists on your production instance. Now your development, staging, and production instances each keep their own allow-list configuration, so a replication doesn't change which services and email domains you allow on production.

**Where:** This change applies to B2C Commerce.

**How:** Because these lists aren't replicated any longer, review the allow-list configuration on each instance and update it directly on the instance where you want the change to apply.

#### See Also

- [_Salesforce Help_: Data Replication Tasks in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&language=en_US)