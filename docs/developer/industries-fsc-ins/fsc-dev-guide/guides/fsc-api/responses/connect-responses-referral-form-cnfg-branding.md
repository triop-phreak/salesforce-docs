---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d240e661d1958e074b645b63a2ea55a68cdcddbd948725c3eb38882fb02dd07b
title: Referral Form Configuration Branding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-branding.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-branding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48ebb4ba9a6ebdd02e52b91ac2c6017deea96a504ee0c92500c5ce79cc6d633c
products:
  - Financial Services
---

# Referral Form Configuration Branding

Output representation of the branding configuration applied to a referral form, including color palette, imagery, and footer text.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accentColor`|String|Accent color used on the referral form, specified as a hexadecimal color code.|Big, 68.0|68.0|
|`brandColor`|String|Primary brand color used on the referral form, specified as a hexadecimal color code.|Big, 68.0|68.0|
|`footerText`|String|Text displayed in the footer of the referral form.|Big, 68.0|68.0|
|`heroImageUrl`|String|URL of the hero or banner image displayed on the referral form.|Big, 68.0|68.0|
|`logoUrl`|String|URL of the logo image displayed on the referral form.|Big, 68.0|68.0|
|`theme`|String|Color theme applied to the referral form. Supported values are `light` and `dark`. Unknown stored values are returned as `null`.|Big, 68.0|68.0|

