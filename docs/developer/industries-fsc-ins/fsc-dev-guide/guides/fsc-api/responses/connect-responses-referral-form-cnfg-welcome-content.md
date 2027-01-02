---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c31e63e0ca8dc88fd227da24dee0e996ad513c3f64d7abf80ea587f0eecc81ab
title: Referral Form Configuration Welcome Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-welcome-content.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-welcome-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a206f12a5282d5c369588e11104a5410afde775657bce80b0e917924bb3d864
products:
  - Financial Services
---

# Referral Form Configuration Welcome Content

Output representation of the welcome content configured for a referral form.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`body`|String|Welcome-screen body, already sanitized by the server. HTML bodies are limited to an OWASP allowlist of formatting tags with no script, event-handler, or `javascript:` content.|Big, 67.0|67.0|
|`format`|String|Content format. Always one of `plainText` or `html`. Legacy records with an unrecognized stored format are coerced to `plainText` and their body is stripped of markup.|Big, 67.0|67.0|

