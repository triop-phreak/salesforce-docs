---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ea321eda45349373a0fa536df976042256829baf0cc66ceaa36c11945bf3719
title: Restore Read Only Fields in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_restore_read_only.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_read_only.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71151f7fca30986afd7cfb3e56e8b6fac2782ee57f1f3cc3776de0dd77aee566
description: In ServiceNow, specific fields can be set as read only by default. This is defined at the sys_dictionary level.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore Read Only Fields in ServiceNow

In ServiceNow, specific fields can be set as read only by default. This is defined at the sys\_dictionary level.

Recover can't restore data to read only fields. To restore data to a read only field remove the read only setting.

1. Set the read only field to false in ServiceNow.
2. Run a full backup to identify the attribute change from "read only = true" to "read only = false".
3. Rerun the restore job.