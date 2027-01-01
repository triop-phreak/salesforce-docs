---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ac3f6fa9e955b6cc2b361904523ea180f3286cf496645e4b1e5a134e9f510b3
title: Elements in a Rating Discovery Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rating_discovery_procedure_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rating_discovery_procedure_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25c2dcd3a56f88738856fc1fa6c39bf419921a8d4d8f6ab5c8cece895c5cf0f6
description: Use Rating Discovery Procedure to get rates for your usage resource based on the specified Binding Object ID or Pricebook ID.
products:
  - Revenue Cloud
release: "264"
---
# Elements in a Rating Discovery Procedure

Use Rating Discovery Procedure to get rates for your usage resource based on the specified Binding Object ID or Pricebook ID.

### Required Editions

Here’s a list of the variables and the associated context tags of the Rating Discovery Procedure elements used to create a rating discovery procedure.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you use all the elements in a rating discovery procedure and provide the value of the output for an element in simulation, then that element isn’t considered for fetching the results. For example, you use the Get Rate Cards, Get Rate Card Entries, and Get Tier-Based Rate Adjustments elements in a sequence. If you provide a valid Pricebook ID and Rate Card ID record when you simulate the procedure, Rating Discovery Procedure skips the Get Rate Cards element from the procedure and fetches the rate card entries and rate adjustments related to the provided rate card record.

- **[Get Binding Object Rate Adjustment](https://help.salesforce.com/s/articleView?id=ind.rm_element_bora.htm&release=264.0.0&type=5)**  
    To retrieve the binding object rate adjustment ID(s) and map the variables to the relevant context tags, use the Binding Object Rate Adjustment Resolution Entries lookup table.
- **[Get Binding Object Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_element_get_borce.htm&release=264.0.0&type=5)**  
    To retrieve the binding object rate card entry IDs and map the variables to the relevant context tags, use the Binding Object Rate Card Entry Resolution Entries 2 lookup table.
- **[Get Rate Cards](https://help.salesforce.com/s/articleView?id=ind.rm_element_get_rate_cards.htm&release=264.0.0&type=5)**  
    Select the Pricebook Rate Card Entries lookup table to fetch the rate card and map the variables to the relevant context tags.
- **[Get Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_element_get_rate_card_entries.htm&release=264.0.0&type=5)**  
    Select the Rate Card Entry Resolution Entries 2 lookup table to fetch the rate card entries related to the rate card fetched by using the Get Rate Card element. Then, map the variables to the relevant context tags.
- **[Get Tier-Based Rate Adjustments](https://help.salesforce.com/s/articleView?id=ind.rm_element_get_tier_based_rate_adjustments.htm&release=264.0.0&type=5)**  
    Select the Rate Adjustment by Tier Resolution Entries lookup table to fetch the tier-based adjustments, and then map the variables to the relevant context tags.