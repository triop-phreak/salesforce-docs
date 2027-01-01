---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c6ce538eb03e3e742af48f0240b378e9d51d0d37934b10b50a8246792e825e
title: Import/Export Data Replication in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_export_data_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_data_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcbafe730166f9311bd8f9a5e938dbb12543bc810fec35439ee49f18113cf7eb
description: Import and export data lives at the site level in its own file system, so data replication doesn't copy it.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import/Export Data Replication in B2C Commerce

Import and export data lives at the site level in its own file system, so data replication doesn't copy it.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To get imported data onto production, import the files on staging and then replicate the data to production. For data that changes often, transfer the files to each instance and import them there.

#### See Also

- [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.")