---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4dd7aa2d139091e996a674effceda396c496488ba5cd16bd010a00fd29ca9c2
title: Referral Form Configuration Success Message Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-success-message-rule.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-message-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abbd5b561add048de7e35310a221f601e43dd0aea9569dddd03ecca9232b6309
products:
  - Financial Services
---

# Referral Form Configuration Success Message Rule

Output representation of a single success-screen message rule, including the criteria that must match at runtime and the message shown when it does.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`criteria`|[Step Section Visibility Criteria](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-step-section-visibility-criteria.md)|Conditions that control whether this rule's message is shown. Shows `null` if the rule has no conditions.|Big, 67.0|67.0|
|`id`|String|ID of the success-screen message rule.|Big, 67.0|67.0|
|`message`|[Referral Form Configuration Success Rule Message](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-success-rule-message.md)|Message shown when this rule's criteria matches. Shows `null` when no message is configured.|Big, 67.0|67.0|
|`ruleLabel`|String|Administrator-configured label that identifies the message rule.|Big, 67.0|67.0|

