---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4b801d277649fc559125f4a8610f78d4a66d5e88e530ccf1d0a12af0e2971d7
title: "Example: Product Order with Offer"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_examples_product_order_with_offer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_product_order_with_offer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7879feafded16225ffeceaae632eadf118054ddb70d5dd8932520d315739f3f3
description: The engagement signal considered in this example, monitors and tracks catalog product (object) order engagement where a promotion is applied at checkout. Use this engagement signal when you define a custom objective that recommends promotions or related offers based on a customer's product interests.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Example: Product Order with Offer

The engagement signal considered in this example, monitors and tracks catalog product (object) order engagement where a promotion is applied at checkout. Use this engagement signal when you define a custom objective that recommends promotions or related offers based on a customer's product interests.

When you configure this engagement signal, the system creates a default product order count metric that you can use in custom objectives.

When Item Identifier is a Promotion Id, you can use the engagement signal metric to recommend content from the Promotions DMO or the related child DMOs for Offer and Offer Treatment. For this recommendation to work, make sure both DMOs share a database relationship and exist in an Item Data Graph. You can apply this multi-DMO strategy to any catalog data graph where content is split across multiple normalized DMOs.

For indirect signals, use the engagement signal metric to create a custom objective for your recommender. When you configure your recommender, add additional engagement signals that incorporate the product IDs as Item Identifier.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important The settings provided in this example reflect those in the recommended Salesforce Interactions SDK setup configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13529e50">Configuration Sequence</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13529e53">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13529e56">Setting</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d13529e50 ">Record Properties</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Data Space</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">default</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Engagement DMO</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order Engagement</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">API Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">ProductOrder</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d13529e50 ">Field Parameters</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">User Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order Engagement &gt; Individual</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Item Identifier (Optional)</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order Engagement &gt; Offer Product Order Engagement &gt; Id</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Timestamp Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order Engagement &gt; Engagement Date Time</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Unique Engagement Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order Engagement &gt; Product Order Engagement Id</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d13529e50 ">Filter</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Condition</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">All Conditions Are Met</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Filter Resource</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Product Order Engagement &gt; Engagement Channel Action</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Operator</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Is Equal To</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e53 ">Value</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13529e56 ">Purchase</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Create a Custom Objective for Offers](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_obj_for_offers.htm&release=264.0.0&type=5 "Using indirect engagement signals, create custom objectives for offers in objective-based recommenders. This objective trains the machine learning model to deliver relevant, personalized offers that drive your business goals. To do this, the model links promotional offers to downstream conversions, such as product purchases.")
- [Example Engagement Signal Compound Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_compound_metrics_examples.htm&release=264.0.0&type=5 "Engagement signal compound metrics are more complex metrics that are composed of two single engagement signal metrics.")
- [Configure an Engagement Signal Metric](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_configure.htm&release=264.0.0&type=5 "Engagement signal metrics enable you to track and view user engagement with your personalized content. Use these metrics when creating custom objectives for objective-based recommenders and when creating attribution configurations.")