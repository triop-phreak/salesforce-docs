---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36aa850f1028f0808dd733981689080f6f5ca6ac7eed9a95783112a9be76f207
title: Leaner Query Tags Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-leaner-query-tags-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-leaner-query-tags-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a7b34d00a774ea8f3231c84d19b91d3f2ea69611584a5d9bd18e28252e8d270
products:
  - Industry Solutions
---

# Leaner Query Tags Input

Input representation of the leaner query tags.

## Root XML tag

`<LeanerQueryTagsInputRepresentation>`

## JSON Example



```nolang
{
  "contextId": "0000000s07fm061002917633740427233ff03037a8fe48048696667781ec824c",
  "tags": [
    "Contact_FirstName",
    "Contact_Email"
  ]
}
```

## Properties

| Name        | Type     | Description                                                                                        | Required or Optional | Available Version |
| ----------- | -------- | -------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextId` | String   | ID of the context to query.                                                                        | Required             | 66.0              |
| `tags`      | String[] | List of tag names to query from the context. Tags can include both attribute-level and node-level. | Required             | 66.0              |
