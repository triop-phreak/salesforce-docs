---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93be3913f5332faa09321fd4a4a000b512e2db44cfd0d1cd637afd1de37c227e
title: Seeding Limitations for ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c76bc1254b857305ea8235a87e4d2e7cf0559bd3561da3ce512213b813fa5fbc
description: When working with the Seeding app for ServiceNow, take note of these limitations.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Seeding Limitations for ServiceNow

When working with the Seeding app for ServiceNow, take note of these limitations.

The Seeding application limitations affecting a ServiceNow data environment are:

- Application features not supported for the seeding of ServiceNow instances:
    - Levels Template
- The application does not support the ServiceNow Relationships by List field (many-to-many relationship)
- The application does not support the following ServiceNow field types:
    - Audio
    - Collection
    - File Attachment
    - HTML
    - Icon
    - Image
    - Journal List
    - List
    - Name-Value Pairs
    - Password (1 Way Encrypted)
    - Password (2 Way Encrypted)
    - Script
    - Script (Plain)
    - Suggestion
    - Translated HTML
    - Translated Text
    - Video
    - Wiki