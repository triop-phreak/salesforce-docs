---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59ed1d2ba87fd200dafea893681a4531016070debdf2e7ebacd46f3b2b250285
title: Changed Connect in Apex Input Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_connect_in_apex_input_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_connect_in_apex_input_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35ad0dea02bf031d6c9e3e504533a7b555ce53cac69c2ecaa9e9eb66f46e2c37
description: These input classes have changes.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Input Classes

These input classes have changes.

## Salesforce CMS

`ConnectApi.ManagedContentDocumentInput`

This input class has these new properties.

- `externalSource`—External source of the managed content.
- `folderPath`—Workspace-relative path of an existing folder where content is created.

`ConnectApi.ManagedContentVariantUpdateInput`

This input class has this new property.

- `externalSource`—External source of the managed content.