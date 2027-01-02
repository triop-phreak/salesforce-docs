---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c2d3211e8a82da1d62b7d6510fc69c20221eaf9631fd98f082bfc1482e8a2de
title: Party Profile Risk Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-party-profile-risk-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-profile-risk-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 629044a161d0c215ab6d6848713e305900508d9fa79d88bd473aab74d3ffd80c
products:
  - Industry Solutions
---

# Party Profile Risk Input

Input representation of the details of the party profile risk.

## Properties

| Name                      | Type                                                                             | Description                                                                                         | Required or Optional | Available Version |
| ------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `customFields`            | [Custom Fields Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-digital-lending-custom-fields-input.md)[] | Custom fields related to the party profile risk.                                                    | Optional             | 61.0              |
| `isRisk​Overridden`       | Boolean                                                                          | Indicates whether the risk assessment result of the party was overridden (`true`) or not (`false`). | Optional             | 61.0              |
| `name`                    | String                                                                           | Name of the party profile risk record.                                                              | Required             | 61.0              |
| `overridden​RiskCategory` | String                                                                           | Risk category that's overridden for a party after the assessment is complete.                       | Optional             | 61.0              |
| `recordTypeId`            | String                                                                           | ID of the record type assigned to this object.                                                      | Optional             | 61.0              |
| `riskCategory`            | String                                                                           | Risk category that's assigned to a party profile after the assessment is complete.                  | Optional             | 61.0              |
| `riskOverridden​ById`     | String                                                                           | User who overrode the risk assessment result of the party.                                          | Optional             | 61.0              |
| `riskOverride​Reason`     | String                                                                           | Reason for overriding the risk assessment result.                                                   | Optional             | 61.0              |
| `type`                    | String                                                                           | Type of risk assessment.                                                                            | Optional             | 61.0              |
