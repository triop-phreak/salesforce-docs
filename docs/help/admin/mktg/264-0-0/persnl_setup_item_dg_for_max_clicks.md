---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02490858350d48ecf75b86eb4eca56471fea49f57f9aee66ad9430a0b95d97b4
title: Configure Item Data Graph for the Maximize Clicks Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_item_dg_for_max_clicks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_max_clicks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827c06ce2cd0197b06a34f16acb800081d644a4d0e2a3d1c6742a4379cdf7d48
description: When configuring an item data graph for use with the Maximize Clicks recommender, make sure to include these related objects and fields.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Item Data Graph for the Maximize Clicks Recommender

When configuring an item data graph for use with the Maximize Clicks recommender, make sure to include these related objects and fields.

Use the instructions in the [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US) Data 360 documentation to create a near real-time item data graph.

1. Create the data graph using these related objects and fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.027027027027025%">
              <col style="width:27.027027027027025%">
              <col style="width:45.945945945945944%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14224e42">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14224e44">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14224e46">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d14224e42 ">Knowledge Article Version</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">Article Number</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">ArticleNumber__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">Created Date</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">CreatedDate__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">Data Source</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">DataSource__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">External URL</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">EsternalUrl__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">Maine Industry</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">MainIndustry__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">Name</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">Name__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e44 ">URL</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d14224e46 ">Url__c</td>
              </tr>
            </tbody>
          </table>
2. To view the JSON blob structure, click **Preview**.
3. Click **Save and Build**.