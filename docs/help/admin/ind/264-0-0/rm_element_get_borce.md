---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ceb9fb48df664e8044f63bcbbfd3a6ba6b5be98ebe6682cd097a4c191845c0
title: Get Binding Object Rate Card Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_get_borce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_get_borce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db2bca5d7300ba44ae46385c9b13bcccabe355bb84b2b47555ac644bf3aa8a51
description: To retrieve the binding object rate card entry IDs and map the variables to the relevant context tags, use the Binding Object Rate Card Entry Resolution Entries 2 lookup table.
products:
  - Revenue Cloud
release: "264"
---
# Get Binding Object Rate Card Entries

To retrieve the binding object rate card entry IDs and map the variables to the relevant context tags, use the Binding Object Rate Card Entry Resolution Entries 2 lookup table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Usage Resource | FilterNodeUsageResourceId\_\_std | The ID of the usage resource related to the binding object rate card entry. |
| Rate Unit Of Measure | FilterNodeRateUnitofMeasureId\_\_std | The unit of measure of the rate defined for the usage resource. |
| Effective From | FilterNodeEffectiveFrom\_\_std | The date when the binding object rate card entry becomes active. |
| Effective To | FilterNodeEffectiveFrom\_\_std | The date when the binding object rate card entry becomes active. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Order | Create a custom tag | It determines the applicable binding object rate when multiple rates are defined for an Anchor target within an effective period. |
| Binding Object Rate Card Entry ID | BindingObjectRateCardEntryRateCardId\_\_std | The ID of the binding object rate card entry. |
| Negotiated Rate | BindingObjectRateCardEntryNegotiatedRate\_\_std | The negotiated rate associated with the binding object rate card entry. |
| Rate Card Type | BindingObjectRateCardEntryRateCardType\_\_std | The type of rate card, such as attribute or tier. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object ID | FilterNodeBindingObjectId\_\_std | The ID of the binding object related to the rate card entry. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card Entry ID | RateCardEntryId | The ID of the rate card entry associated with the binding object. |
| Binding Object Rate Card Entry ID | BindingObjectRateCardEntryId\_\_std | The ID of the binding object rate card entry. |

To retrieve the asset rate card entry IDs and map the variables to the relevant context tags, use the Asset Rate Card Entry Resolution Entries lookup table.

## Input Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Formula | FilterNodeBindingObjectId\_\_std | The formula that returns the ID of the associated binding object, if specified. If binding object isn't added, the formula returns the asset ID of the asset related to this asset rate card entry. |
| Usage Resource ID | FilterNodeUsageResourceId\_\_std | The ID of the usage resource related to the binding object rate card entry. |
| Start Date | FilterNodeEffectiveFrom\_\_std | The date when the binding object rate card entry becomes active. |
| End Date | FilterNodeEffectiveFrom\_\_std | The date when the binding object rate card entry becomes active. |

## Output Rule Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object Rate Order | Create a custom tag | It determines the applicable binding object rate when multiple rates are defined for an Anchor target within an effective period. |
| Asset Rate Card Entry ID | AssetRateCardEntryId\_\_std | The ID of the asset rate card entry. |
| Negotiated Rate | AssetRateCardEntryNegotiatedRate\_\_std | The negotiated rate associated with the asset rate card entry. |
| Rate Card Type | Create a custom tag | The type of rate card, such as Base and Tier. |

## Input Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Binding Object ID | FilterNodeBindingObjectId\_\_std | The binding object associated with the asset rate card entry. |

## Output Variables

  
| Parameter Name | Mapped Context Tag | Context Tag’s Description |
| --- | --- | --- |
| Rate Card Entry ID | RateCardEntryId | The ID of the rate card entry. |
| Binding Object Rate Card Entry ID | AssetRateCardEntryId\_\_std | The ID of the asset rate card entry. |