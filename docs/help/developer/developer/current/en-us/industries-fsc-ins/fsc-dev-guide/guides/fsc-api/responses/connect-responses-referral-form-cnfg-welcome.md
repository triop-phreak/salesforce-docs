---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c572456c34be6be1c41c35deb60a1a45ee9494f09fbaa3b1090259b87301479a
title: Referral Form Configuration Welcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-welcome.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-welcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74bd139504efbaebe6c594fe4d4c3a1f5aa42249f8e9eb05c518b6bd71c6e96e
products:
  - Financial Services
---

# Referral Form Configuration Welcome

Output representation of the welcome-screen configuration for a referral form, including consent items, welcome content, and any prefilled fields.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`consents`|[Referral Form Configuration Welcome Consent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-welcome-consent.md)[]|Consent items shown on the welcome screen.|Big, 67.0|67.0|
|`content`|[Referral Form Configuration Welcome Content](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-welcome-content.md)|Welcome-screen body content. Shows `null` if not configured.|Big, 67.0|67.0|
|`description`|String|Short introduction shown above the welcome content.|Big, 67.0|67.0|
|`fields`|[Referral Form Configuration Step Section Field](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-step-section-field.md)[]|Fields shown on the welcome screen, such as quick qualifiers collected before the intake steps.|Big, 67.0|67.0|
|`title`|String|Title shown on the welcome screen.|Big, 67.0|67.0|

