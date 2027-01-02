---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5912ab7ee02cf645c7dfca91898e46bba67152fd1769e9fff30ff084cf77e679
title: Referral Form Configuration Step Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-step-section.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-step-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0e7888bc5fab2d57d30624a423be6ea500f8365b2b6a666c43dd6ca858bc830
products:
  - Financial Services
---

# Referral Form Configuration Step Section

Output representation of a section within a step of a referral form configuration definition, including the section's fields, layout order, and optional visibility criteria.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`criteria`|[Step Section Visibility Criteria](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-step-section-visibility-criteria.md)|Visibility criteria that determine whether this step section appears on the screen.|Big, 67.0|67.0|
|`description`|String|Description that explains the purpose or scope of the step section.|Big, 67.0|67.0|
|`fields`|[Referral Form Configuration Step Section Field](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-step-section-field.md)[]|List of fields that appear within the step section.|Big, 67.0|67.0|
|`id`|String|ID of the step section.|Big, 67.0|67.0|
|`isActive`|Boolean|Indicates whether the step section is active and available for use (`true`) or not (`false`).|Big, 67.0|67.0|
|`isVisibility​Conditional`|Boolean|Indicates whether the section appears on the screen based on the `criteria` (`true`) or is always visible (`false`).|Big, 67.0|67.0|
|`label`|String|UI label or display name for the step section.|Big, 67.0|67.0|
|`sequence`|Integer|Sequence in which the section appears on screen within its step, starting from 1. Lower values appear first on the screen.|Big, 67.0|67.0|

