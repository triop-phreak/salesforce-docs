---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d59ec65c990ba8abd11fc0fc3296e85ab0d45b92bb7de4d580a5d622514d1c7f
title: Referral Form Configuration Welcome Content Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-rfrl-form-cnfg-welcome-content-mgmt-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-welcome-content-mgmt-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deae07cdd54c133f157b5e94e3f84b2d69c35a4076dd31a601a11a2d3e7c1773
products:
  - Financial Services
---

# Referral Form Configuration Welcome Content Management Input

Input representation of the body content shown on the welcome screen of a referral intake form.

## JSON Example


```nolang
{
  "body": "Welcome! Complete this form to submit your referral.",
  "format": "plainText"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`body`|String|Body text for the welcome screen. Supports up to 100,000 characters. Requests with longer content return a 400 error.|Optional|67.0|
|`format`|String|Content format. For `html`, content is sanitized using the OWASP allowlist before storage. For `plainText`, embedded HTML tags are stripped before storage.|Optional|67.0|

