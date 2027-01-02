---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 352fb2f758b401a706246d0daa9bacbdaffa103f0b0915f6405ae06b5121df57
title: ConnectApi.MentionCompletionPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-mention-completion-page.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mention-completion-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7704d5d32cec90899ee016524632ce0c04e9a0ee8c90001f4816c5d15d227a6d
products:
  - Salesforce Platform
---

# ConnectApi.MentionCompletionPage

Paginated list of Mention Completion response bodies.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`currentPageUrl`|String|Connect REST API URL identifying the current page.|29.0|
|`mentionCompletions`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.MentionCompletion`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-mention-completion.md#connectapimentioncompletion)>|A list of mention completion proposals. Use these proposals to build a feed post body.|29.0|
|`nextPageUrl`|String|Connect REST API URL identifying the next page, or `null` if there isn’t a next page.|29.0|
|`previousPageUrl`|String|Connect REST API URL identifying the previous page, or `null` if there isn’t a previous page.|29.0|

