---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9420c7aaad524c07150f9f6b57b2f15371fb67125003511483deb97eeb765cb2
title: findOrCreate.showOnCreate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-creating-records-api-showoncreate.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-creating-records-api-showoncreate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec1f044e6a296cc91c728c3ccb2fae2959f2a737f4b706a6cfee791ad7ea0838
products:
  - Service Cloud
---

# findOrCreate.showOnCreate

Use the `findOrCreate.showOnCreate` method to automatically open the record you create in a subtab in the Salesforce console.

## Usage

Opens the record you created using the `findOrCreate` and `findOrCreate.map` Deployment API methods automatically in a subtab in the to the Salesforce console.

Available in API versions 29.0 and later.

## Syntax

`liveagent.findOrCreate(String EntityName).showOnCreate()`

