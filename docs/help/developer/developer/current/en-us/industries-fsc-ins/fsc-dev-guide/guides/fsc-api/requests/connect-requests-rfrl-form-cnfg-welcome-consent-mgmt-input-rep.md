---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 980b693ced6df2fd5895fc7e4ea0aba679fc9931ea5a8777a12e5c853765309a
title: Referral Form Configuration Welcome Consent Management Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-rfrl-form-cnfg-welcome-consent-mgmt-input-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-rfrl-form-cnfg-welcome-consent-mgmt-input-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27eaed6cdfb09191052b06cfe18ba02ea0d5c4ef0e1af0339f9659c8de158368
products:
  - Financial Services
---

# Referral Form Configuration Welcome Consent Management Input

Input representation of a single consent item that's shown on the welcome screen of a referral intake form, including the consent text, format, and audit metadata.

## JSON Example


```nolang
{
  "id": null,
  "sequence": 1,
  "consentText": "I agree to the terms of service.",
  "consentLinkLabel": "View terms",
  "consentLinkUrl": "https://www.example.com/terms",
  "body": "<p>Full terms and conditions…</p>",
  "bodyFormat": "html",
  "isRequired": true,
  "isDeleted": false,
  "consentVersion": "1.0",
  "capturedFieldApiName": "HasConsented__c",
  "capturedTimestampFieldApiName": "ConsentTimestamp__c"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`body`|String|Long-form consent body text. The maximum supported length is 100,000 characters.|Optional|67.0|
|`bodyFormat`|String|Format of the long-form consent body. Valid values are `plainText` and `html`.|Optional|67.0|
|`capturedFieldApiName`|String|API name of the field that records consent acceptance on the target object.|Optional|67.0|
|`captured​TimestampField​ApiName`|String|API name of the field that records the timestamp when the user accepts the consent.|Optional|67.0|
|`consentLinkLabel`|String|Text displayed for the consent link.|Optional|67.0|
|`consentLinkUrl`|String|URL that opens the full consent document.|Optional|67.0|
|`consentText`|String|Short label or checkbox text shown for the consent.|Optional|67.0|
|`consentVersion`|String|Version identifier for this consent. Used for audit purposes.|Optional|67.0|
|`id`|String|ID of the consent record. Required when you update or delete an existing consent.|Optional|67.0|
|`isDeleted`|Boolean|Indicates whether to delete the consent (`true`) or not (`false`).|Optional|67.0|
|`isRequired`|Boolean|Indicates whether the user must accept this consent to proceed (`true`) or not (`false`).|Optional|67.0|
|`sequence`|Integer|Order in which the consent appears on the welcome screen. Lower values appear first on the screen.|Optional|67.0|

