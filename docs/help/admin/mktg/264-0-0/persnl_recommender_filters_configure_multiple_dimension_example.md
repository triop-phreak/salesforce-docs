---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f76475dc58e92f1ed45bacbdae4e219909d4da8226834367de86158cac6a88e
title: Co-Bought Recommender with Multiple Dimension Filters Configuration Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_filters_configure_multiple_dimension_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure_multiple_dimension_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31024bfff75b9f85d4a1d71cf2b03c97320bcccef84a8598f09b280ba1c9062b
description: Use calculated insights and the power of filters to configure a recommender to generate a list of products that have frequently been purchased together.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Co-Bought Recommender with Multiple Dimension Filters Configuration Example

Use calculated insights and the power of filters to configure a recommender to generate a list of products that have frequently been purchased together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28801e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28801e27 ">To configure recommendation filters:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28801e27 ">Change and Edit Recommenders</td>
          </tr>
        </tbody>
      </table>

Before configuring this example, make sure to perform these tasks:

- Create a calculated insight with two product dimensions (for example, p1 and p2 representing two product dimensions) and a metric (for example, count), which is a collection of the number of times the two products have been purchased together. ‌To create calculated insights, see [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US). When creating the insight, you can use the expression found in [Co-Bought Standard Insight for Products](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_co_bought_standard_ci_ref.htm&release=264.0.0&type=5 "This insight determines products purchased along with the product currently being viewed.").
- Configure a profile data graph based on Unified Individual ID as the primary DMO, and which relates to other DMOs mapped to product and sales engagement. To create data graphs, see [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US).
- Configure an item data graph based on Goods Product as the primary DMO, and contains the created co-bought standard calculated insight. To create data graphs, see [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US).
- Create a rule-based recommender using the steps in [Configure a Recommender](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_recommender_configure.htm&release=264.0.0&type=5 "A recommender presents personalized recommendations to visitors based on the recommendation type and criteria that you select."), ensuring that you select the co-bought standard calculated insight, and that you select count as the Sort Measure.

To add multiple dimension filters to an existing recommender:

1. From the Recommenders page, open the recommender that you want to add filters to.
    
    ![Image showing the Co-Bought recommender record and the Edit button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_recommender_co_bought.png)
2. Click **Edit**.
3. Click **Next** to progress through the Recommender Properties pages until you reach the Filters page.
4. Click **Add Condition**.
5. Select **Calculated Insights** from Item Data Graph Resource, select the created calculated insight, and then the product attribute that you want to compare on the web page.
6. Select **Decision Context** as the filter type.
7. Select **Matches** as the operator.
8. Select **Direct Attributes** as the Decision Context Resource, and then select the product whose attribute you want to compare with the Data Graph Resource selection.
    
    ![Image showing the filter configuration selections for the co-bought configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_recommender_co_bought_filter.png)
9. Click **Save**.
    
    Personalization creates the recommender, and you can use it as a personalization point decision.

#### See Also

- [Co-Bought Standard Insight for Products](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_co_bought_standard_ci_ref.htm&release=264.0.0&type=5 "This insight determines products purchased along with the product currently being viewed.")