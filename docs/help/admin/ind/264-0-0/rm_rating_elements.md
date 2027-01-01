---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68c37f9a8150364ebca5fd306886f21d84ecd9c8c0f69f29a783b80653eef927
title: Explore Available Rating Elements in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rating_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rating_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed93c270f4c9a16b08c405834dbc86af25582a1d950e256658741d6ac511a0e2
description: Rating elements are the building blocks of a rating procedure. A new rating procedure is always blank, and each added element forms a step in the rating procedure. Use the available rating elements to form logical steps in the rating procedure.
products:
  - Revenue Cloud
release: "264"
---
# Explore Available Rating Elements in Revenue Cloud

Rating elements are the building blocks of a rating procedure. A new rating procedure is always blank, and each added element forms a step in the rating procedure. Use the available rating elements to form logical steps in the rating procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

- **[Rating Setting](https://help.salesforce.com/s/articleView?id=ind.rm_element_rating_setting.htm&release=264.0.0&type=5)**  
    Use the Rating Setting element to map commonly used variables in a rating procedure to context tags.
- **[Base Rate](https://help.salesforce.com/s/articleView?id=ind.rm_element_base_rate.htm&release=264.0.0&type=5)**  
    To calculate the base rate of a usage resource based on the rate card type, use the Base Rate element.
- **[Volume-Based Rate Discount](https://help.salesforce.com/s/articleView?id=ind.rm_element_volume_based_rate_discount.htm&release=264.0.0&type=5)**  
    The Volume-Based Rate Discount element calculates the usage resource rate based on the discounts configured for the quantities consumed.
- **[Tier-Based Rate Discount](https://help.salesforce.com/s/articleView?id=ind.rm_element_tier_based_rate_discount.htm&release=264.0.0&type=5)**  
    The Tier-Based Rate Discount element determines the discount for a usage resource based on the quantity consumed.
- **[Negotiated Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_rate_card_entries.htm&release=264.0.0&type=5)**  
    Use the Negotiated Rate Card Entries element to determine the Rate Card Entry ID from the Asset ID.
- **[Negotiated Rate Card Entries for Binding Object](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiatedratecardentries_bindingobject.htm&release=264.0.0&type=5)**  
    Use the Negotiated Rate Card Entries element to determine the Rate Card Entry ID from the Binding Object Rate Card Entry ID.
- **[Negotiated Base Rate](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_base_rate.htm&release=264.0.0&type=5)**  
    To calculate the negotiated rates applied on the base rate of the usage resource, use the Negotiated Base Rate element. The negotiated base rate element uses the Asset Rate lookup table to determine if rates were negotiated. If rates weren't negotiated, the element uses base rates.
- **[Negotiated Base Rate for Binding Object](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_baserate_bindingobject.htm&release=264.0.0&type=5)**  
    Use the Negotiated Base Rate element to calculate the negotiated target-specific rates. The negotiated base rate element uses the Binding Object Rate lookup table to determine if rates were negotiated. If rates weren't negotiated, the element uses base rates.
- **[Negotiated Tier-Based Rate Adjustment](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_tierbased_adjustment.htm&release=264.0.0&type=5)**  
    The Negotiated Tier-Based Rate Adjustment element calculates the negotiated rate for a usage resource based on the defined tiers, applying either a discount or a surcharge.
- **[Negotiated Tier-Based Rate Adjustment for Binding Object](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotiated_tierbasedadjustment_bindingobject.htm&release=264.0.0&type=5)**  
    Use the Negotiated Tier-Based Rate Adjustment element to fetch the tier-based rate adjustment with bound range related to the binding object ID specified in the decision table along with other input values.
- **[Negotiated Volume-Based Rate Adjustment](https://help.salesforce.com/s/articleView?id=ind.rm_negotiated_volumebased_rate_adjustment.htm&release=264.0.0&type=5)**  
    Ensure consistent surcharges or discounting across all relevant usage with the Negotiated Volume-Based Rate Adjustment element. The Negotiated Volume-Based Rate Adjustment element is similar to the Negotiated Tier-Based Rate Adjustment element. However, in volume-based rate adjustment, negotiated rates are applied uniformly to all quantities of the usage resource so that it's easier to uniformly manage volume-based negotiations.
- **[Negotiated Volume-Based Rate Adjustment for Binding Object](https://help.salesforce.com/s/articleView?id=ind.rm_element_negotited_volumebasedadjustment_bindingobject.htm&release=264.0.0&type=5)**  
    Use the Negotiated Volume-Based Rate Adjustment element to fetch the volume-based rate adjustment related to the binding object ID specified in the decision table along with other input values.
- **[Commitment Rate Adjustment](https://help.salesforce.com/s/articleView?id=ind.rm_commitment_rate_adjustment.htm&release=264.0.0&type=5)**  
    The Commitment Rate Adjustment element applies rate adjustments and calculates rates for commitment-based products.
- **[Map Line Item](https://help.salesforce.com/s/articleView?id=ind.rm_map_line_item.htm&release=264.0.0&type=5)**  
    Use the Map Line Item element for precise mapping of variables. This element maps variables at the level of the main line item and the level of the sub-line items, which are created when multiple transactions occur on the same line item.
- **[Manual Rate Discount](https://help.salesforce.com/s/articleView?id=ind.rm_element_manual_rate_discount.htm&release=264.0.0&type=5)**  
    The Manual Rate Discount element calculates the final price of a product after you manually enter the external discounts.
- **[Rate Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.rm_element_rate_adjustment_matrix.htm&release=264.0.0&type=5)**  
    The Rate Adjustment Matrix element calculates the rate of a usage resource based on the discounts configured for a set of custom conditions.
- **[Assignment](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_assignment.htm&release=264.0.0&type=5)**  
    Use the Assignment element to set and change the context tag values of variables.
- **[Formula-Based Rating](https://help.salesforce.com/s/articleView?id=ind.rm_element_formula_based_rating.htm&release=264.0.0&type=5)**  
    The Formula-Based Rating element performs functions and mathematical calculations to generate the rate of a usage resource.
- **[List Group and List Operation](https://help.salesforce.com/s/articleView?id=ind.rm_element_list_group_list_operation.htm&release=264.0.0&type=5)**  
    A list group element filters items in a list based on the filter conditions and then performs further operations on the filtered lists. A list operation is always the first step in the list group and defines how items in the list are filtered.
- **[Rounding Values](https://help.salesforce.com/s/articleView?id=ind.rm_element_rounding_values.htm&release=264.0.0&type=5)**  
    The Rounding Values element assists in precisely calculating the rate of a usage resource by using rounding rules.
- **[Stop Rating](https://help.salesforce.com/s/articleView?id=ind.rm_element_stop_rating.htm&release=264.0.0&type=5)**  
    Use the Stop Rating element to stop the execution of the rating procedure for a particular line item. During simulation, the Waterfall view shows the element that the rating procedure stopped at.
- **[Get Rate Cards](https://help.salesforce.com/s/articleView?id=ind.rm_rating_element_get_rate_cards.htm&release=264.0.0&type=5)**  
    Use the Get Rate Cards element to fetch the rate cards that you need for your rating procedure.