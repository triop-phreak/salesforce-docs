---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd79b04f2d2284f50fa405d66d3a95f71898bb3b56617a3016f946c59992a42a
title: Configure Item Data Graph for the Maximize Revenue with Promotion Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_item_dg_for_max_rev_with_prom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_max_rev_with_prom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 917c71f568b99c1f0503b7a7c1cdc14136638cff1d9639f3655086b56c11c838
description: When configuring an item data graph for use with the Maximize Revenue with Promotions recommender, make sure that you include these related objects and fields.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Item Data Graph for the Maximize Revenue with Promotion Recommender

When configuring an item data graph for use with the Maximize Revenue with Promotions recommender, make sure that you include these related objects and fields.

To create a near real-time item data graph, use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US&type=5).

1. If you are defining promotions within Salesforce, deploy the data streams from the Loyalty Management data bundle. Otherwise, create your own data streams, so that your content maps to the Promotion DMO.
2. Create the data graph and select the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-promotion-dmo.html) as the root object.
3. Select every field or relationship that you expect to use as filtering criteria.
    
    For example, to filter out inactive content using IsActive, Start Date, and End Date, add these fields from the Promotion DMO in the data graph.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:40%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22717e76">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22717e79">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22717e82">Field API Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22717e85">Required?</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d22717e76 ">Promotions</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e79 ">Promotion Id</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e82 "><code>ssot__Id__c</code></td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e85 ">Yes</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e79 ">Name</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e82 "><code>ssot__Name__c</code></td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e85 ">Optional. Use this field to hold a promotion title.</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e79 ">Promotional Message</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e82 "><code>ssot__PromotionalMessage__c</code></td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e85 ">Optional. Use this field for a long promotion description.</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e79 ">Start Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e82 "><code>ssot__StartDate__c</code></td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e85 ">Optional. Use this field to store the start date of a promotion. You can
                  use this field along with the <code>Is After Current DateTime</code>
                  operator in Recommendation filters to prevent an offer from showing until its
                  start date.</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e79 ">End Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e82 "><code>ssot__EndDate__c</code></td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e85 ">Optional. Use this field to indicate an expiration date. You can use this
                  field with the <code>Is Before Current DateTime</code> operator in
                  Recommendation filters to prevent an offer from showing after its end
                  date.</td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e79 ">PromotionMarketSegments relationship</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e82 "><code>ssot__PromotionMarketSegments__c</code></td>

                <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d22717e85 ">Optional. Use this field to define eligibility criteria of a promotion that
                  uses a Data 360 segment.</td>

              </tr>
            </tbody>
          </table>
4. To apply advanced filtering against promotions, such as replicating promotion eligibility criteria defined in Loyalty Management or elsewhere, add the related objects and fields to your item data graph.
    
    These related objects and fields can then be used as criteria for recommendation filters. For example, to filter recommendations based on segment eligibility, include the PromotionMarketSegments relationship field along with the Promotion Market Segment and Market Segment DMOs in the item data graph. This configuration establishes a clear DMO relationship–Promotion > Promotion Market Segment > Market Segment. For more examples on eligibility criteria and how to use recommendation filters to limit visibility, see [Example Filters for Promotion Eligibility Criteria](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_example_filters_for_promotion_eligibility_criteria.htm&release=264.0.0&type=5 "Promotions often include criteria around who is eligible to receive it. While Salesforce Personalization does not enforce end-stage validation criteria, such as meeting a minimum spend at checkout, you can suppress recommendations by filtering by profile criteria or user context.").
    
    Here’s a sample of how an item data graph with advanced recommendation filter can look:
    
    ![Image showing an item data graph configured to use with a Maximize Revenue with Promotion recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_item_dg_max_rev_with_prom_recom.png)
5. To review the structure of the JSON blob, click **Preview**.
6. Save your item data graph.