---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d6148b6dcdc98ed78af1f9138134c1c06b1344e4ae80ed19e7ae0c6934d8c76
title: Referral Form Configuration Success Screen
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-success-screen.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-screen.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b498e18094ba34e65c8d7a1c458e3fc5683979e0ec3ef9aeb3076724676a731f
products:
  - Financial Services
---

# Referral Form Configuration Success Screen

Output representation of the success-screen configuration for a referral form, including the default message and any conditional message rules.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`defaultMessage`|[Referral Form Configuration Success Message](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-message.md)|Default message shown when no message rule matches. Shows `null` if no default message is configured.|Big, 67.0|67.0|
|`messageRules`|[Referral Form Configuration Success Message Rule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-message-rule.md)[]|Ordered list of message rules. The list order is the evaluation order, and the first rule whose criteria matches is shown.|Big, 67.0|67.0|

