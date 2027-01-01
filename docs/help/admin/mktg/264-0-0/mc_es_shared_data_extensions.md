---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e73a41b0915c955ee5d0b17b05eaf2ae1fea6e7af24cb035dbc9ec08addea29d
title: Shared Data Extensions in Enterprise 2.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_shared_data_extensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_shared_data_extensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83383a6fa162bf0fa1f85a4c11a6bbdd8a62c7e41c5353b89e1069b3c229d262
description: Share data extensions across an Enterprise 2.0 account in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Shared Data Extensions in Enterprise 2.0

Share data extensions across an Enterprise 2.0 account in Email Studio.

Shared data extensions must exist in the main Shared Data Extensions folder or subfolder. From Shared Data Extensions, create and set permissions similar to other shared items. Move data extensions to the Shared Data Extensions folder to share the data extension with other accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note When you use AMPscript or queries, use the ENT prefix to reference a shared data extension. This prefix indicates that the data extension exists at the parent level. The child account’s permission restricts access to parent data extensions.

## Data View Permissions

Enterprise Data Views are shared across accounts by default. To disable sharing, contact Salesforce Support.