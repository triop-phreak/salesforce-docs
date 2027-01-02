---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39a3dc8221c3555fd2301282a39a03bef7b3e589285d8c9237ddb5a3a653191e
title: Referral Form Configuration Success Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-success-message.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d15ceb5176ea1bc424c933bc96a4f37341edd67d27bbf17b60fca8ab54a6ed74
products:
  - Financial Services
---

# Referral Form Configuration Success Message

Output representation of the default success-screen message that's shown after a referral is submitted when no message rule matches.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`heading`|String|Heading shown on the success screen.|Big, 67.0|67.0|
|`subtitle`|String|Success-screen subtitle body, already sanitized by the server. HTML bodies are limited to an OWASP allowlist of formatting tags with no script, event-handler, or `javascript:` content.|Big, 67.0|67.0|
|`subtitleFormat`|String|Format of the subtitle body. Always one of `plainText` or `html`. Legacy records with an unrecognized stored format are coerced to `plainText` and their body is stripped of markup.|Big, 67.0|67.0|

