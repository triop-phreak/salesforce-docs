---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 651f3a7d75ad599def50c8803d90990f60a7c7244eebfc444dca42e9b5e9e6ac
title: Configure the Create Referral Search Result Action for Provider Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_provider_referral_search_result_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_provider_referral_search_result_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a64422e5d3055c8ae2c3bb132fb9f2d7e5c99eb8b257ea27f461bab71709c7e5
description: Configure the search criteria configuration that includes the Create Referral search result action as the default provider search configuration. Or add the Create Referral search result action to your search criteria configuration.
products:
  - Public Sector
release: "264"
---
# Configure the Create Referral Search Result Action for Provider Search

Configure the search criteria configuration that includes the Create Referral search result action as the default provider search configuration. Or add the Create Referral search result action to your search criteria configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- If you haven’t set up provider search, set up provider search by using the predefined Provider Search with Create Referral Action search criteria configuration. The search criteria configuration includes the Create Referral action that users can start from the search results page.
    
    See [Set Up Provider Search](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_provider_search.htm&type=5&language=en_US).
- If you’ve set up provider search by using a search criteria configuration other than Provider Search with Create Referral Action, edit your search criteria configuration and add Create Referral as a search result action. The Create Referral action configuration is predefined in your Public Sector Solutions org.
    
    See [Configure the Provider Search Criteria](https://help.salesforce.com/s/articleView?id=ind.psc_customize_provider_search_experience.htm&type=5&language=en_US).
- If you’ve customized the Provide Referral flow and renamed the Omniscript, create a search result action configuration for your Omniscript. Then, add the search result action to your search criteria configuration.
    
    See [Configure Actions for Search Results](https://help.salesforce.com/s/articleView?id=ind.psc_customize_provider_search_experience.htm&type=5&language=en_US) and [Configure the Provider Search Criteria](https://help.salesforce.com/s/articleView?id=ind.psc_customize_provider_search_experience.htm&type=5&language=en_US).