---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4953da1c5aec6a25194d070b64bb3089041482c1116871b286c365d30286a71
title: Work with Multiple Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_work_with_multiple_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_work_with_multiple_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 777f34dae0bcb28b575a584432ffef5568c8202900cd90cf8b0ad89f6d70e181
description: If you work with multiple orgs, set the default target org that the extension uses for all operations.
products:
  - Data 360
release: "264"
---
# Work with Multiple Orgs

If you work with multiple orgs, set the default target org that the extension uses for all operations.

Set the default target org, replacing `my-org-alias` with your org's alias:

```
sf config set target-org=my-org-alias
```

The extension uses the current default org for all operations. When deploying, the extension checks if the local model was retrieved from a different org and prompts you to confirm before proceeding.