---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ed48905de2cb7a23cc0c299f6cdcf70d3e1322ea224a84fb777df131e3d74f8
title: Intake Welcome Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-intake-welcome-management-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-intake-welcome-management-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7516c8bfbf7a48de8b688bbf8279dbe00629f90ea07679ce71f8c46106e05576
products:
  - Financial Services
---

# Intake Welcome Management Input

Input representation of the welcome-screen configuration that's shown before the first step of a referral intake form, including consent items, welcome content, and prefilled fields.

## JSON Example


```nolang
{
  "title": "Welcome to our referral intake",
  "description": "Tell us a little about you to get started.",
  "content": {
    "body": "Welcome! Complete this form to submit your referral.",
    "format": "plainText"
  },
  "consents": [
    {
      "sequence": 1,
      "consentText": "I agree to the terms of service.",
      "consentLinkUrl": "https://www.example.com/terms",
      "isRequired": true
    }
  ],
  "fields": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`consents`|[Referral Form Configuration Welcome Consent Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-welcome-consent-mgmt-input-rep.md)[]|List of consent items shown on the welcome screen.|Optional|67.0|
|`content`|[Referral Form Configuration Welcome Content Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-welcome-content-mgmt-input-rep.md)|Body content of the welcome screen.|Optional|67.0|
|`description`|String|Short introduction shown above the welcome content.|Optional|67.0|
|`fields`|[Referral Form Configuration Step Section Field Management Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-step-section-field-mgmt-input-rep.md)[]|Fields to show on the welcome screen. Use this list to collect basic information before the intake steps.|Optional|67.0|
|`title`|String|Title shown on the welcome screen.|Optional|67.0|

