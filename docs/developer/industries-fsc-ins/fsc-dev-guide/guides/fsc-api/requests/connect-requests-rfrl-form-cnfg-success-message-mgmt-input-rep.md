---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be4b4f3514e0a3701d2040c4a97fcdf8b5e573401570b1e1bd0922ced9c4def9
title: Referral Form Configuration Success Message Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-rfrl-form-cnfg-success-message-mgmt-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-success-message-mgmt-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4ae26852398c75c3607f0d777cdf630593a48831a2e3fed8c7656e2ffb7df2c
products:
  - Financial Services
---

# Referral Form Configuration Success Message Management Input

Input representation of the default success-screen message that's shown after a referral is submitted when no configured message rule matches.

## JSON Example


```nolang
{
  "heading": "Thanks for your referral",
  "subtitle": "A specialist will contact you within one business day.",
  "subtitleFormat": "plainText"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`heading`|String|Heading shown on the success screen.|Optional|67.0|
|`subtitle`|String|Subtitle body text shown on the success screen. Supports up to 100,000 characters. Requests with longer content return a 400 error.|Optional|67.0|
|`subtitleFormat`|String|Format of the subtitle body. For `html`, content is sanitized using the OWASP allowlist before storage. For `plainText`, embedded HTML tags are stripped before storage.|Optional|67.0|

