---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46d0cc6965af079f18bd1f43d190d82963f608c83a32b526adbdd8e14f72b56c
title: Configure Profile Data Graph for the Maximize Revenue Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_profile_dg_for_max_rev.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_rev.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82037bf779bc99fbf1e017ccb9e5f04bb5d60477e32d68a9c970fa65ec51e05b
description: To use the maximize revenue recommender with a profile data graph for a retail environment, you add certain objects and fields to the profile data graph.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Profile Data Graph for the Maximize Revenue Recommender

To use the maximize revenue recommender with a profile data graph for a retail environment, you add certain objects and fields to the profile data graph.

Before configuring a profile data graph for use with the maximize revenue recommender:

- Make sure to create and map these required fields to their respective data model objects (DMOs).
    
     
    | DMO | REQUIRED FIELD |
    | --- | --- |
    | SalesOrderProductEngagement | SalesOrderProductEngagement.ProductOrderEngagementId |
    | ProductOrderEngagement | ProductOrderEngagement.Id |
- For the Sales Order Product Engagement object relationships, create a N:1 (ManyToOne) active relationship between its Product Order Engagement Id field and the Product Order Engagement Id field of the Product Order Engagement object.
    
        
    | Object | Field | Cardinality | Related Object | Related Field |
    | --- | --- | --- | --- | --- |
    | Sales Order Product Engagement | Product Order Engagement | ManyToOne | Product Order Engagement | Product Order Engagement Id |
- (Optional) For the Shopping Cart Product Engagement object relationships, create an N:1 (ManyToOne) active relationship between its Shopping Cart Engagement field and the Shopping Cart Engagement Id field of the Shopping Cart Engagement object.
    
        
    | Object | Field | Cardinality | Related Object | Related Field |
    | --- | --- | --- | --- | --- |
    | Shopping Cart Product Engagement | Shopping Cart Engagement | ManyToOne | Shopping Cart Engagement | Shopping Cart Engagement Id |

Use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US), but select the fields and objects listed here.

1. Select **Unified Link Individual**, and click + to add it.
2. Select **Individual**, and click + to add it
3. Add Product Browse Engagement, Product Order Engagement, and Shopping Cart Engagement to the data graph.
4. Next to Product Order Engagement, click + and then select **Sales Order Product Engagement**.
5. (Optional) Next to Shopping Cart Engagement, click + and then select **Shopping Cart Product Engagement**.
6. Select these related objects, and add the required fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Some fields are preselected for some objects. Leave those fields selected.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.027027027027025%">
              <col style="width:27.027027027027025%">
              <col style="width:45.945945945945944%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23750e200">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23750e203">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23750e206">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d23750e200 ">Product Browse Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">CreatedDate__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Id</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductId__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Brand</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductBrand__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Category Name</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductCategoryName__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Engagement Channel Action</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">EngagementChannelAction__c</td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23750e200 ">Product Order Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">CreatedDate__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">IndividualId__c</td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23750e200 ">Sales Order Product Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">CreatedDate__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">Product__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Ordered Quantity</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">OrderedQuantity__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Price Amount</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductPriceAmount__c</td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d23750e200 ">Shopping Cart Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">CreatedDate__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">Product__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Brand</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductBrand__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Category Name</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductCategoryName__c</td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23750e200 ">ShoppingCartProductEngagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Individual Id</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">IndividualId__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">CreatedDate__c</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e203 ">Product Id</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d23750e206 ">ProductId__c</td>

              </tr>
            </tbody>
          </table>
7. Add the direct or related attributes that you want to use for decision targeting or recommendation filters.
8. Add the Data 360 segments or insights that you want to use when making targeting decisions.
9. To review the structure of the JSON blob, click **Preview**.
10. Save and build the data graph.