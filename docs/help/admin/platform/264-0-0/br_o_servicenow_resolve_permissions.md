---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd0bda72d8edd4303151ef012033b70e18c1c1036fdcb44eec8ce6da958a0793
title: Resolve Permissions in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_resolve_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_resolve_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a109cdaeaf69c70978b6deecc832717fe385b1f3ce6ef1e8d9c306046381eafd
description: Resolving permission issues enables your backup to access all necessary data, preventing an incomplete backup of your ServiceNow instance. If restricted tables are left unaddressed, they can compromise data integrity during recovery.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Resolve Permissions in ServiceNow

Resolving permission issues enables your backup to access all necessary data, preventing an incomplete backup of your ServiceNow instance. If restricted tables are left unaddressed, they can compromise data integrity during recovery.

To resolve permission issues in ServiceNow, the option “Allow access to this table via web services” needs to be checked for each table record in sys\_db\_object. This option determines whether the table can accept inbound web service requests. More information about table access can be found in the ServiceNow product documentation [here](https://www.servicenow.com/docs/bundle/xanadu-application-development/page/build/applications/reference/r_TableApplicationAccessFields.html).

To update this option for multiple tables at once, use the [list editor](https://www.servicenow.com/docs/bundle/zurich-platform-user-interface/page/use/using-lists/task/t_EditMultRecUsingListEditor.html). Personalize the list view of sys\_db\_object, and add the column “Allow access to this table via web services.” Alternatively, use the editing form as described [here](https://www.servicenow.com/docs/bundle/xanadu-platform-user-interface/page/use/using-lists/task/t_EditMultiRecUsingEditingForm.html) or [here](https://www.youtube.com/watch?v=CuEBX61N8XA).