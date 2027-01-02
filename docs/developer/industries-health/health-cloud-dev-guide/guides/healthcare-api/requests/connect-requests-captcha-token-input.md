---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f173791ebf02c75dfa772b57475faebf44a54f62f5bc6dd0f3d13dd36abd51e
title: Captcha Token Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-requests-captcha-token-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-requests-captcha-token-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04535231a42722be53bb4b87b68f95ce08fd722801640aef776fa16df6734a35
products:
  - Health
---

# Captcha Token Input

Input representation of a Google captcha verification token.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`siteKeyDeveloperName`|String|Registered Salesforce key pair name.|Required|60.0|
|`token`|String|Captcha token to verify.|Required|60.0|
|`type`|String|Captcha token type. Possible values are:<ul><li>`HCaptcha`</li><li>`ReCaptcha`</li></ul>|Required|60.0|

