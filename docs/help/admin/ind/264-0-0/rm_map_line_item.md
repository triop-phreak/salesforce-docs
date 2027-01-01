---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d594047d5837a7448c07d524f5c82feeb892324cd413ac6f051118592959be8d
title: Map Line Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_map_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_map_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82b6f8d3c76b763d2896c62b1f395434c5a9938f47355cab7b3a8ed3ace99af6
description: Use the Map Line Item element for precise mapping of variables. This element maps variables at the level of the main line item and the level of the sub-line items, which are created when multiple transactions occur on the same line item.
products:
  - Revenue Cloud
release: "264"
---
# Map Line Item

Use the Map Line Item element for precise mapping of variables. This element maps variables at the level of the main line item and the level of the sub-line items, which are created when multiple transactions occur on the same line item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Map Line Item Variables

Map your variables to the appropriate context tags at both the context node level and the child node level.

- Input variables:
    - UsageRatableSummary
    - Asset
    - UsageRatableSummaryId
    - CommitRate\_\_std
    - RatingDecisionDateTime
- Output Variables:
    - UsageRatableSummaryCommitmemtAssetRate\_\_std
    - URSCARCommitmentAsset\_\_std
    - URSCARId\_\_std
    - URSCARNetUnitRate\_\_std
    - URSCARRatingDecisionDateTime\_\_std