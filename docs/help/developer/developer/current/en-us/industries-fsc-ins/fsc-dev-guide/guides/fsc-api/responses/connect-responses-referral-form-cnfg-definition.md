---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db65eb04fdd1765c7aedcf828acf415013067449d30d2e6f7a8a56430b25c4c1
title: Referral Form Configuration Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-cnfg-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 647fc6f90c4111d06b11e4d3d9b32d906069579d4e62d3d94183fa8f54b357a2
products:
  - Financial Services
---

# Referral Form Configuration Definition

Output representation of the top-level details for a referral form configuration definition, including display metadata, activation state, and links to design-time artifacts such as the associated Context Definition and OmniScript or FlexCard.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`branding`|[Referral Form Configuration Branding](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-cnfg-branding.md)|Branding configuration for the referral form. Shows `null` when no branding is defined.|Big, 67.0|67.0|
|`contextDefinitionId`|String|Salesforce ID of the Context Definition generated at design time for this intake.|Big, 67.0|67.0|
|`description`|String|Description that explains the purpose and scope of the referral form configuration definition.|Big, 67.0|67.0|
|`developerName`|String|API name of the referral form configuration definition. This value is auto-generated from the `name` field by replacing non-alphanumeric characters with underscores, and is read-only.|Big, 67.0|67.0|
|`id`|String|ID of the referral form configuration definition.|Big, 67.0|67.0|
|`isActive`|Boolean|Indicates whether the referral form configuration definition is active and available for use (`true`) or not (`false`).|Big, 67.0|67.0|
|`name`|String|Display name of the referral form configuration definition.|Big, 67.0|67.0|
|`omniDefinitionId`|String|Salesforce ID of the associated OmniScript or FlexCard definition.|Big, 67.0|67.0|
|`referralUiConfigId`|String|Salesforce ID of the associated `ReferralUIFormDef` record.|Big, 67.0|67.0|
|`shouldShow​NavigationSteps`|Boolean|Indicates whether to show the step navigation bar at runtime (`true`) or hide it (`false`).|Big, 67.0|67.0|
|`shouldShow​SummaryStep`|Boolean|Indicates whether to show the summary step at the end of the referral intake wizard at runtime (`true`) or hide it (`false`).|Big, 67.0|67.0|

