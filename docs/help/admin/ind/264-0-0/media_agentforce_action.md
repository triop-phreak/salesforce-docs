---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ea38405eff17899635e98dd8ce45e194126bb9b403c77d4f6c188145fdad807
title: Agentforce for Media Standard Action Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_agentforce_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_agentforce_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbba8a64b8bd58d4d30dc72a57e767c6194f1232ac143f7cd0562cdca984bc36
description: Get to know about the standard media business-specific Agentforce actions that are available with Agentforce for Media.
products:
  - Media
release: "264"
---
# Agentforce for Media Standard Action Reference

Get to know about the standard media business-specific Agentforce actions that are available with Agentforce for Media.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Agentforce for Media add-on license</td></tr></tbody></table>

 
| Action | Description |
| --- | --- |
| [Create Media Opportunity](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_create_opportunity.htm&language=en_US) | Creates an opportunity and an ad opportunity for a media proposal or an advertisement campaign. The opportunity is associated with the account of the advertiser who the media proposal or advertisement campaign is for. The ad opportunity is associated with the account of the agency that represents the advertiser. |
| [Create Media Proposal](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_create_proposal.htm&language=en_US) | Creates a quote and an ad quote for a media proposal, and adds media products for the proposal. The proposal is associated with the opportunity of the advertisement campaign that the proposal is for. If a proposal is already available, adds media products to proposals. The proposal includes key details such as budget, start and end dates, and price book. For proposal products, details such as price book, quantity, and start and end dates are added. |
| [Find Media Opportunity](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_find_opportunity.htm&language=en_US) | Gets a list of opportunities for an advertiser or agency account. |
| [Get Media Products](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_products.htm&language=en_US) | Gets a filtered list of media products that are part of a price book and match a search phrase. Users can provide various search phrase combinations that can include product name, SKU, code, targeting criteria, and price range. If users aren't sure about the product they are looking for, the action can also get products based on price book name. |
| [Get Media Products Based on Targeting](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_products_by_targeting.htm&language=en_US) | Gets a list of media products that are part of a price book and match a targeting criteria. The targeting criteria can include a list of targeting values. If users aren't sure about the products they are looking for, they can expand their search criteria by providing a list of targeting categories and segments. |
| [Media Opportunity Summary](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_opportunity_summary.htm&language=en_US) | Summarizes media opportunities with actionable information such as closure risks, advertiser or agency sentiment, current stage, and next best steps. |
| [Generate Pitch Deck For Media Proposals](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_generate_pitch_deck.htm&language=en_US) | Generates a pitch deck based on media proposals for advertising campaigns in Microsoft PowerPoint or Word format. |
| [Get Product Records By Product IDs](https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_prod_recs_by_prod_ids.htm&language=en_US) | Fetches a list of product records based on a provided list of product IDs. |