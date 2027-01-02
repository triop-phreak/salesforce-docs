---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64bdc21fde9ca884fdaa6593299d21573b758d493fbfb3a6c74a46c8d4640cf9
title: Referral Form Configuration Success Rule Message Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-rfrl-form-cnfg-success-rule-message-mgmt-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-success-rule-message-mgmt-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a467764ecbf920cb5a55cf01c0917fd7990bcf574e46e7442e8efff01ededfb
products:
  - Financial Services
---

# Referral Form Configuration Success Rule Message Management Input

Input representation of the message body that's shown when a success-screen message rule matches at runtime.

## JSON Example


```nolang
{
  "body": "Your mortgage referral has been received. A loan officer will follow up shortly.",
  "format": "plainText"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`body`|String|Body text of the rule message. Supports up to 100,000 characters. Requests with longer content return a 400 error.|Optional|67.0|
|`format`|String|Message format. For `html`, content is sanitized using the OWASP allowlist before storage. For `plainText`, embedded HTML tags are stripped before storage.|Optional|67.0|

