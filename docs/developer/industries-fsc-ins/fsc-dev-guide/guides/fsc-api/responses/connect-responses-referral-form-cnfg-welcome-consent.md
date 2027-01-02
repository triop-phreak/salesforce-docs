---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3d6a9abad7a576228ab76a9edacdb258bd7b6172a6ba81dde34f74257d49815
title: Referral Form Configuration Welcome Consent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-welcome-consent.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-welcome-consent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b6395f733f310c38e350eb49e75e7a5736ce355ff23f07571bbc3e194d3a407
products:
  - Financial Services
---

# Referral Form Configuration Welcome Consent

Output representation of a single consent item configured for display on the referral form welcome screen.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`body`|String|Long-form consent body text, already sanitized by the server. HTML bodies are limited to the OWASP allowlist of formatting tags.|Big, 67.0|67.0|
|`bodyFormat`|String|Format of the long-form body. Shows `null` when `body` is absent.|Big, 67.0|67.0|
|`capturedFieldApiName`|String|API name of the field used to record consent acceptance on the target object.|Big, 67.0|67.0|
|`captured​TimestampField​ApiName`|String|API name of the field used to record the timestamp when the user accepts the consent.|Big, 67.0|67.0|
|`consentLinkLabel`|String|Link label for the consent URL.|Big, 67.0|67.0|
|`consentLinkUrl`|String|URL for the full consent document. Optional.|Big, 67.0|67.0|
|`consentText`|String|Short label or checkbox text shown for the consent.|Big, 67.0|67.0|
|`consentVersion`|String|Version identifier for this consent. Used for audit purposes.|Big, 67.0|67.0|
|`id`|String|Salesforce ID of the consent record. Shows `null` if the consent is not yet persisted.|Big, 67.0|67.0|
|`isRequired`|Boolean|Indicates whether the user must accept this consent to proceed (`true`) or not (`false`).|Big, 67.0|67.0|
|`sequence`|Integer|Display order of this consent item on the welcome screen. Lower values appear first on the screen.|Big, 67.0|67.0|

