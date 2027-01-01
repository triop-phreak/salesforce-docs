---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f79471bf5ace0779799aab6c46ef5a923dc8d2c5af71ab358e8cafa26f5ff85
title: How Provider Search Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_criteria_based_search_filtering_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_criteria_based_search_filtering_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 631e9e7c5ebefb64ca1f3f5eefb1774a5ee505e7324182621c14a6f603114bce
description: Understand how provider search works so that you can set it up efficiently.
products:
  - Public Sector
release: "264"
---
# How Provider Search Works

Understand how provider search works so that you can set it up efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Data Processing Engine definition, searchable object configuration, search criteria configuration, and the search result action configuration determine the provider search experience for caseworkers.

Data Processing Engine Definition and the Searchable Object

Information about service providers is stored in multiple provider management objects. To find and show results that depend on data and fields across these objects, provider search uses a Data Processing Engine definition to collate the data in one searchable object, Benefit Provider Searchable Field. Run the Data Processing Engine definition periodically to synchronize Benefit Provider Searchable Field with the data stored in the Provider Management objects.

If desired, to include additional standard or custom fields from provider management objects in your provider search experience, create corresponding fields on the Benefit Provider Searchable Field object. Then, customize the Data Processing Engine definition to add data to these fields from the source object.

Searchable Object Configuration

Create a searchable object configuration to specify the object that is the basis of provider search and the Data Processing Engine definition that collates and adds data to that searchable object. Map search criteria fields to picklist fields on source objects so that caseworkers can select picklist values for search criteria. Configure search result fields as lookups so that users can open a record from the search results.

Public Sector provides two searchable object configurations:

- Benefit Provider Searchable Object: used in the search criteria configuration Benefit Provider Search
- Provider Search Searchable Object Configuration: used in the search criteria configuration Provider Search with Create Referral Action

Customize a configuration to suit your use case or use it as a reference to create your own configuration.

Search Criteria Configuration

Create a search criteria configuration to specify the fields that caseworkers can use for search and filter criteria, and the fields that show in search results. Also define the sorting and grouping fields that organize search results and specify distance filters to limit search results to a region.

Public Sector provides two search criteria configurations:

- Benefit Provider Search
- Provider Search with Create Referral Action

The Provider Search with Create Referral Action includes a search result action that Benefit Provider Search doesn’t. Otherwise, the configurations are similar. Customize a configuration to suit your use case or use it as a reference to create your own configuration.

To let users access provider search from the Benefit Assignments related list by using the Search Providers quick action, configure a default search criteria configuration. To let users access provider search from a Lightning page, add the Criteria-Based Search and Filter component to the page and select the search criteria configurations to add to the page.

Search Result Action Configuration

Create a search result action to specify a flow, Omniscript, or Lightning web component that caseworkers can apply to provider search results, and then add the search result action to the search criteria configuration to make it available to caseworkers.

Public Sector provides a search result action configuration called Create Referral that is mapped to the Provider Referral Omniscript. Caseworkers can use the action to create a referral for a constituent to see a provider from the search results.

The Provider Search with Create Referral Action includes the Create Referral search result action.

#### See Also

- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)