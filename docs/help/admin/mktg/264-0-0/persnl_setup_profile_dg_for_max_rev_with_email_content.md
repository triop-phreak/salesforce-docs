---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e5054d956dca1e191d3975c52496b1ca0ab5af847b901fb3cdb8365165a9aef
title: Configure Profile Data Graph for the Maximize Revenue with Email Content Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_profile_dg_for_max_rev_with_email_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_rev_with_email_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e921274ddcca79997cae06030950aa4d8e6e81a72eb1d380ba1505479e47474a
description: To use the Maximize Revenue with Email Content recommender, make sure that you include these related objects and fields to capture product purchase, email engagement, and personalization data.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Profile Data Graph for the Maximize Revenue with Email Content Recommender

To use the Maximize Revenue with Email Content recommender, make sure that you include these related objects and fields to capture product purchase, email engagement, and personalization data.

Before configuring the profile data graph, create a N:1 (ManyToOne) active relationship between the Product Order Engagement ID field on Sales Order Product Engagement and the Product Order Engagement ID field on Product Order Engagement.

To create a profile data graph, use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US), but select the fields and objects listed here.

1. Select **Unified Link Individual**, and click + to add it.
2. Select **Individual**, and click +.
3. Add Product Browse Engagement, Product Order Engagement, Shopping Cart Engagement, and Personalization Log to the data graph.
4. Next to Product Order Engagement, click + and select **Sales Order Product Engagement**.
5. Next to Personalization Log, click + and select **Email Engagement**.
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35558e106">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35558e109">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35558e112">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d35558e106 ">Product Browse Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ProductId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product Brand</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ProductBrand__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product Category Name</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ProductCategoryName__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Engagement Channel Action</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>EngagementChannelAction__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d35558e106 ">Product Order Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d35558e106 ">Sales Order Product Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>Product__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Ordered Quantity</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>OrderedQuantity__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product Price Amount</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ProductPriceAmount__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d35558e106 ">Shopping Cart Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Created Date</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>CreatedDate__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>Product__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product Brand</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ProductBrand__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Product Category Name</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ProductCategoryName__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e106 ">Personalization Log</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Content Object Record ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__ContentObjectRecordId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d35558e106 ">Email Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Bulk Email Message ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__BulkMessageId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Engagement Channel ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__EngagementChannelId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Engagement Channel Action ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__EngagementChannelActionId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Engagement Date Time</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__EngagementDateTm__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Flow Element Run ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__FlowElementRunId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Personalization Request ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__PersonalizationRequestId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e109 ">Recipient Message ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d35558e112 "><code>ssot__RecipientMessageId__c</code></td>

              </tr>
            </tbody>
          </table>
    
    Here's a sample profile data graph:
    
    ![Image showing a profile data graph configured for a Maximize Revenue with Email Content recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_setup_profile_dg_email_content.png)
7. Add the direct or related attributes that you want to use for decision targeting or recommendation filters.
8. Add the Data 360 segments or insights that you want to use when making targeting decisions.
9. To review the structure of the JSON blob, click **Preview**.
10. Save and build the data graph.