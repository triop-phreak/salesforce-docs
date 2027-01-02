---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7946e4f409ca0009fdb878cdf7c8998f9ead13e022f65ca2f750ff37c98d6a3
title: addCustomDetail.doKnowledgeSearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-knowledge-api-doknowledgesearch.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-knowledge-api-doknowledgesearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d23f35ed286aa419dba79b3b51f7ba125980b6d217a18d8d1cdc53329a3bb295
products:
  - Service Cloud
---

# addCustomDetail.doKnowledgeSearch

Use the `knowledgeSearch` method to automatically search for Knowledge articles based on criteria in a pre-chat form.

## Usage

Retrieves a custom detail value from a pre-chat form when a customer requests a chat with an agent. After an agent accepts the chat request, this value is used as a search keyword to find articles in the Knowledge One widget. The `doKnowledgeSearch()` method conducts a search by using the `value` parameter in the `addCustomDetail` method. Available in API version 31.0 and later.

## Syntax

<code>liveagent.addCustomDetail(<strong>String</strong> label, <strong>String</strong> value, (optional) <strong>Boolean</strong> displayToAgent).doKnowledgeSearch()</code>

