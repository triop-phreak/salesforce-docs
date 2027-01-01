---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d28435e15cd3f09473195b43e1be0f82e19a9a8f6ad442458cc9682551bf42c
title: Marketing Cloud Engagement Shield
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_mc_shield.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_mc_shield.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9857bceb3b3fddaf4101922cbf3d817f63831ce4965c9224a1c73d0c1153e4d0
description: Use Shield to protect your data and gain insights into who accesses that data. Shield combines security products to provide trusted encryption solutions with advanced Audit Trail functionality.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Marketing Cloud Engagement Shield

Use Shield to protect your data and gain insights into who accesses that data. Shield combines security products to provide trusted encryption solutions with advanced Audit Trail functionality.

## Versions

There are two versions of Shield. One version uses a database that is shared with other Marketing Cloud Engagement customers. The other version uses a database that is only available to your account users. Both versions offer Encryption at Rest and an Advanced Audit Trail.

## Data at Rest Encryption

Data at Rest Encryption protects the underlying files stored in the file system. This feature is transparent to Marketing Cloud Engagement and doesn’t impact any functionality. Data is presented as plain text while encrypting the underlying file system. This feature doesn’t use application-layer or field-level encryption. For more information about enabling this feature, contact your Salesforce account executive.

## Advanced Audit Trail

Audit Trail allows admins to view access and activity records for Marketing Cloud Engagement. Receive Audit Trail records either through Automation Studio data extracts or through REST API extracts. Retrieve Audit Trail information periodically to use in your own tools.

#### See Also

- [Data at Rest Encryption in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_data_encryption.htm&release=264.0.0&type=5 "Use Data at Rest Encryption to help meet compliance and regulatory requirements without modifying application code. Contact your account executive for more information about enabling Data at Rest Encryption.")
- [Audit Trail](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail.htm&release=264.0.0&type=5 "View Marketing Cloud Engagement access and activity records with Audit Trail. Pull Audit Trail records in Automation Studio data extracts or by using REST API. Analyze the information from Audit Trail in your preferred tools or archive it for later reference.")