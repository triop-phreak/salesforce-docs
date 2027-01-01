---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f99961cb32d698ab68b08d452c8e37e7b87a999a421fa9e978412dcac333eca6
title: Exporting Data When Field-Level Encryption is Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_encryption_data_exports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_encryption_data_exports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b64d5cd1c89b39eb12c15a564dbaeeac31453b598d9189be1f5369c7bc72f0d
description: Review the methods for exporting data from a data extension when Field-Level Encryption is turned on in your Marketing Cloud Engagement account.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Exporting Data When Field-Level Encryption is Enabled

Review the methods for exporting data from a data extension when Field-Level Encryption is turned on in your Marketing Cloud Engagement account.

When Field-Level Encryption is enabled, export data by using one of these methods:

- Use Contact Builder to export a data extension to an FTP site.
- Use Contact Builder to download the data extension as a CSV file.
- Use the Marketing Cloud Engagement APIs to retrieve the data.
    - In REST API, use the [Custom Object Data endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc-custom_object_data).
    - In SOAP API, use the [Retrieve](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieve.html) method and the [DataExtensionObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/dataextensionobject.html) object.