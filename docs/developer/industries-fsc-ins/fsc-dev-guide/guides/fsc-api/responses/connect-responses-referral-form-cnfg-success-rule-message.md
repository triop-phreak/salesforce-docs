---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa7d2ce61dcfbeae2ac3680e987017118f255c324b5fbc8db569e47af81a44d
title: Referral Form Configuration Success Rule Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-success-rule-message.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-rule-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a611798d616c73d8a05d503b3e67c0fe831b40a6b791d98a181131534bf170c
products:
  - Financial Services
---

# Referral Form Configuration Success Rule Message

Output representation of the message body that's shown when a success-screen message rule matches at runtime.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`body`|String|Rule message body, already sanitized by the server. HTML bodies are limited to an OWASP allowlist of formatting tags with no script, event-handler, or `javascript:` content.|Big, 67.0|67.0|
|`format`|String|Message format. Always one of `plainText` or `html`. Legacy records with an unrecognized stored format are coerced to `plainText` and their body is stripped of markup.|Big, 67.0|67.0|

