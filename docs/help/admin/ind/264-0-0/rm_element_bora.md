---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc12b6102fc8b0ee6e7c705462c79b71f269d5db8d59f80726fbd9993db76c33
title: Get Binding Object Rate Adjustment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_bora.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_bora.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27a3dd1083cab96580ebdb0441066b6006e86bf0a51bf69ede5da5d2d58f6333
description: To retrieve the binding object rate adjustment ID(s) and map the variables to the relevant context tags, use the Binding Object Rate Adjustment Resolution Entries lookup table.
products:
  - Revenue Cloud
release: "264"
---
# Get Binding Object Rate Adjustment

To retrieve the binding object rate adjustment ID(s) and map the variables to the relevant context tags, use the Binding Object Rate Adjustment Resolution Entries lookup table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | BindingObjectRateAdjustmentType\_\_std | The adjustment type for the tier adjustment. |
| Adjustment Value | BindingObjectRateAdjustmentValue\_\_std | The adjustment value for the adjustment type. |
| Binding Object Rate Adjustment ID | BindingObjectRateAdjustmentId\_\_std | The ID of the binding object rate adjustment. |
| Lower Bound | BindingObjectRateAdjustmentLowerBound\_\_std | The minimum number of units for a usage product. |
| Upper Bound | BindingObjectRateAdjustmentUpperBound\_\_std | The maximum number of units for a usage product. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Card Entry ID | BindingObjectRateCardEntryId\_\_std | The ID of the binding object rate card entry. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Adjustment ID | BindingObjectRateAdjustmentId\_\_std | The ID of the binding object rate adjustment. |

To retrieve the asset rate adjustment IDs and map the variables to the relevant context tags, use the Asset Rate Adjustment Resolution Entries lookup table.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Asset Rate Card Entry | AssetRateCardEntryId\_\_std | The ID of the asset rate card entry. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Adjustment Type | AssetRateAdjustmentType\_\_std | The adjustment type for the tier adjustment. |
| Adjustment Value | AssetRateAdjustmentValue\_\_std | The adjustment value for the adjustment type. |
| Asset Rate Adjustment ID | AssetRateAdjustmentId\_\_std | The ID of the asset rate adjustment. |
| Lower Bound | AssetRateAdjustmentLowerBound\_\_std | The minimum number of units for a usage product. |
| Upper Bound | Create a custom tag | The maximum number of units for a usage product. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Card Entry ID | AssetRateCardEntryId\_\_std | The ID of the asset rate card entry. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Adjustment ID | AssetRateAdjustmentId\_\_std | The ID of the asset rate adjustment. |