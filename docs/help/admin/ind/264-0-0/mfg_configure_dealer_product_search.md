---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9c60fe536a088544af2c1a6cd1da18befd19fcad266c05961b88950c0adfe2a
title: Set Up Dealer Search with Criteria-Based Search and Filter in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_configure_dealer_product_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_configure_dealer_product_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311f014add0b9b39e11e9e3bc30267260bae05079d0548e58fca8d2682b1f76e
description: Criteria-Based Search and Filter lets you build a search experience over data that’s spread across many objects. In Manufacturing Cloud, dealer search uses it so that inventory managers, sales managers, and other users can find the dealers and distributors that sell or service a product, filtered by criteria such as distance.
products:
  - Manufacturing
release: "264"
---
# Set Up Dealer Search with Criteria-Based Search and Filter in Manufacturing Cloud

Criteria-Based Search and Filter lets you build a search experience over data that’s spread across many objects. In Manufacturing Cloud, dealer search uses it so that inventory managers, sales managers, and other users can find the dealers and distributors that sell or service a product, filtered by criteria such as distance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49069e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49069e69 ">To set up dealer search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49069e69 ">Manufacturing Foundation User, Criteria-Based Search and Filter, and Data Pipelines Base User permission set licenses</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49069e69 ">To create a search configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49069e69 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49069e69 ">To search for dealers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49069e69 ">Manufacturing Foundation User and Criteria- Based Search and Filter permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A customer wants to buy a replacement chainsaw and have it serviced locally. A sales rep searches for dealers within 25 miles that sell and service that model, and sees each dealer’s address and the brands it carries.

1. Review how Criteria-Based Search and Filter works, and its editions, permissions, and considerations.
    
    See [How Search Works](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_workflow.htm&type=5&language=en_US).
    
    See [Editions and Permissions](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&type=5&language=en_US).
    
    See [Considerations for Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_prereqs.htm&type=5&language=en_US).
2. Turn on Criteria-Based Search and Filter.
    
    See [Enable Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_enable.htm&type=5&language=en_US).
3. Review the objects that dealer search combines, and populate the Account, Business Profile, Service Territory, Product, Seller Product, and Business Brand records it depends on.
    
    See [Key Steps in the Dealer Search Workflow](https://help.salesforce.com/s/articleView?id=ind.mfg_key_steps_in_dealer_search_workflow.htm&type=5&language=en_US).
    
    See [Considerations for Dealer Search](https://help.salesforce.com/s/articleView?id=ind.mfg_considerations_in_dealer_search.htm&type=5&language=en_US).
4. Clone and activate the Data Processing Engine definition that populates the Dealer Product Searchable Field object, and then create the searchable object configuration and search criteria configuration.
    
    See [Configure Dealer Search](https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&type=5&language=en_US).
5. Add the search component to a Lightning page.
    
    See [Add the Search Component to a Page](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_component.htm&type=5&language=en_US).
6. (Optional) To let partners or customers search for dealers, add the search component to an Experience Cloud site.
    
    See [Add the Search Component to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_experience_cloud.htm&type=5&language=en_US).
7. (Optional) To use search inside a guided process, add the search component to a screen flow.
    
    See [Add the Criteria-Based Search and Filter Component to Screen Flows](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_and_filter_component_to_screen_flows.htm&type=5&language=en_US).

#### See Also

- [Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&type=5&language=en_US)
- [Search and Filter Records](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_use.htm&type=5&language=en_US)