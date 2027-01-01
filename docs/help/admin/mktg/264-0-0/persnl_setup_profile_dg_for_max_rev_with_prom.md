---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b98347c78a892160bdbacc47579a9f737cb82173c36014669980e78dab7fcff
title: Configure Profile Data Graph for the Maximize Revenue with Promotion Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_profile_dg_for_max_rev_with_prom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_rev_with_prom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce8f0963e2a2f26dcbef0d54bb7f384701ddbb9d5cc9de65bb4131abcd92953
description: To use the Maximize Revenue with Promotions recommender, make sure that you include these related objects and fields to capture product and promotion engagement data.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Profile Data Graph for the Maximize Revenue with Promotion Recommender

To use the Maximize Revenue with Promotions recommender, make sure that you include these related objects and fields to capture product and promotion engagement data.

To create a profile data graph, use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US), but select the fields and objects listed here.

1. Select **Unified Link Individual**, and click + to add it.
2. Select **Individual**, and click +.
3. Add Product Browse Engagement, Product Order Engagement, Shopping Cart Engagement, and Website Engagement to the data graph.
4. (Optional) Next to Shopping Cart Engagement, click + and select **Shopping Cart Product Engagement**.
5. Next to Product Order Engagement, click + and select **Sales Order Product Engagement** and **Offer Product Order Engagement**.
6. Next to Sales Order Product Engagement, click + and select **Offer Sales Order Product Engagement**.
7. (Optional) To include segment membership in filter criteria, look for Unified Individual, click + and select **Unified Individual - Latest**.
8. Select these related objects, and add the required fields.
    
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4904e126">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4904e129">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4904e132">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d4904e126 ">Product Browse Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Product Id</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__ProductId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d4904e126 ">Product Order Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Adjusted Total Product Amount</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__AdjustedTotalProductAmount__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d4904e126 ">Sales Order Product Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Product</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__ProductId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d4904e126 ">Shopping Cart Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Product</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>Product__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e126 ">Offer Product Order Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Promotion</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>PromotionId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e126 ">OfferSalesOrderProductEngagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Promotion</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>PromotionId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d4904e126 ">Website Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e129 ">Promotion ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d4904e132 "><code>ssot__PromotionId__c</code></td>

              </tr>
            </tbody>
          </table>
    
    Here's a sample profile data graph:
    
    ![Image showing a profile data graph configured to use with a Maximize Revenue with Promotion recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_profile_dg_max_rev_with_prom_recom.png)
9. In the profile data graph, add the direct or related attributes that you want to use for decision targeting or recommendation filters.
10. Add the Data 360 segments or insights that you want to use when making targeting decisions.
11. To review the structure of the JSON blob, click **Preview**.
12. Save and build the data graph.