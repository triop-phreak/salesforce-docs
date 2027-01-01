---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4156d0cc9278849a04409cce4e811483610ac91b972f13d29346db47e738bda
title: Configure the Example Content Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_exp_example_response_template_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_response_template_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 226cbf2b18147b373007ac8fdaa32f6483c1b08d6d3041419cb897244ce755ce
description: The content schema (previously called the response template) defines the configuration options marketers can use to build a personalization decision. The content schema also makes sure that all personalization point decision responses return data in the same format. For this example, the personalization point requires a content schema that uses a recommendations personalization type.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure the Example Content Schema

The content schema (previously called the response template) defines the configuration options marketers can use to build a personalization decision. The content schema also makes sure that all personalization point decision responses return data in the same format. For this example, the personalization point requires a content schema that uses a recommendations personalization type.

![Screenshot of the Goods Product content schema.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_goods_product_response_template.png)

1. Define the content schema and click **Next**.
    
    ![Screenshot showing the content schema properties configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_response_template_properties_config.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Data Space | default |
    | Personalization Type | Recommendations |
    | Content Schema Name | Recommendations - Goods Product |
    | Content Schema API Name | GoodsProduct |
    | Description | ML Driven Recommender |
2. Add a recommendation introduction text attribute that a marketer can populate with content.
    
    ![Screenshot showing the content schema attributes configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_response_template_attributes_config.png)
    
     
    | Parameter | Example Setting |
    | --- | --- |
    | Attribute Label | Introduction Text |
    | Attribute API Name | Introduction\_Text |
3. Select the DMO that the content schema applies to and the fields that you want the decision response to return.
    
    ![Screenshot showing the content schema item attributes configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_exp_recs_compare_response_template_item_attributes_config.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:34.48275862068966%">
              <col style="width:65.51724137931035%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26934e216">Parameter</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26934e219">Example Setting</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d26934e216 ">Data Model Object</td>

                <td data-label="Example Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d26934e219 ">ssot_GoodsProduct__dlm</td>

              </tr>
              <tr class="">
                <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d26934e216 ">Selected DMO Fields</td>

                <td data-label="Example Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d26934e219 "><a name="persnl_exp_example_response_template_configure__ul_csc_wvx_pfc"><!-- --></a>
                  <ul id="persnl_exp_example_response_template_configure__ul_csc_wvx_pfc">
                    <li>Product Name</li>

                    <li>Category1</li>

                    <li>ImageURL</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your work.

#### See Also

- [Experiment Prerequisite Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_prerequisite_configurations.htm&release=264.0.0&type=5 "Before creating the experiment, we created the required components that the experiment uses during configuration. These components include the two recommenders that the experiment compares, the response template that defines the format and shape of the personalized content, and the personalization point that gathers these components together for presentation.")
- [Recommender Comparison Example Configuration](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_example_recs_compare_configure.htm&release=264.0.0&type=5 "Experiments are created, started, and managed on personalization points. For this experiment example, configure two cohorts — one as the control and the other as a variation — using the recommenders that you created and want to test. Each cohort is configured with 50 percent of the defined test population.")