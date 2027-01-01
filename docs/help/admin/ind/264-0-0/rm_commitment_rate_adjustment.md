---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb0c86010171f1ddbe270dafcc2ac84e529adfed22b0f56dce43232218063109
title: Commitment Rate Adjustment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_commitment_rate_adjustment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_commitment_rate_adjustment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68e84775682991468080ce603a97a6fcdbd9aeee85e64d53328f95c535363a76
description: The Commitment Rate Adjustment element applies rate adjustments and calculates rates for commitment-based products.
products:
  - Revenue Cloud
release: "264"
---
# Commitment Rate Adjustment

The Commitment Rate Adjustment element applies rate adjustments and calculates rates for commitment-based products.

### Required Editions

## Commitment Rate Adjustment Variables

Map the variables in the Commitment-based Rate Adjustment lookup table to the relevant context tags.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Asset Rate Card Entry: Asset ID | Asset | The ID of the asset record that's related to the sellable product that the usage resource is associated with. |
| Asset Rate Card Entry: Start Date | RatingDecisionDateTime | The start date of the transaction. |
| Asset Rate Card Entry: End Date | RatingDecisionDateTime | The end date of the transaction. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | Create a custom tag | Enter the adjustment type applicable to the usage resource. |
| Adjustment Value | Create a custom tag | Enter the adjustment value applicable to the usage resource. |
| Rate Card Entry: Usage Resource ID | Create a custom tag | The ID of the usage resource. |
| Rate Card Entry: Rate Unit of Measure Name | Create a custom tag | Enter the standard unit of measure related to the rate card entry. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Input Unit Rate | NetUnitRate | The total rate of the usage resource. |
| Output Usage Resource Field Name | Create a custom tag | The name of the usage resource. |
| Usage Resource | UsageResource | The ID of the usage resource. |
| Usage Category | UsageResourceCategory\_\_std | The category of the usage resource. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Net Unit Rate | CommitRate\_std | The rate that's applicable to the usage resource consumed post the application of commitment discount. |