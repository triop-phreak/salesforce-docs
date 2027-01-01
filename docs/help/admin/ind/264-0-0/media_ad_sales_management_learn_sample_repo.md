---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3841d6ac23fb1d828e09f10dac61ca4cbb81d84529477afbfae774ba623b2e40
title: Try Out Advertising Sales Management with Sample Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_learn_sample_repo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_learn_sample_repo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c6c53fbca1a02db87ce759d221b3118c1ee69f6fa45d9e30b5a26fcf6fa0663
description: Publishers and system integration partners can use sample data provided by Salesforce to explore and test Advertising Sales Management in sandboxes and trial orgs. The sample data is designed to reflect how can publishers manage their media properties, product portfolio, and pricing strategy in Salesforce. The sample data also consists of decision tables and a pricing resources that showcase how publishers and their partners can configure media plans and pricing logic on specific business requirements.
products:
  - Media
release: "264"
---
# Try Out Advertising Sales Management with Sample Data

Publishers and system integration partners can use sample data provided by Salesforce to explore and test Advertising Sales Management in sandboxes and trial orgs. The sample data is designed to reflect how can publishers manage their media properties, product portfolio, and pricing strategy in Salesforce. The sample data also consists of decision tables and a pricing resources that showcase how publishers and their partners can configure media plans and pricing logic on specific business requirements.

## Prerequisites

Before you install the sample data in an org, make sure that the org has Media Cloud - Advanced. If you don't have an org with Media Cloud - Advanced but want to try it out, either contact your Salesforce account executive or sign up for a [trial org](https://help.salesforce.com/s/articleView?id=ind.media_get_a_media_cloud_base_trial_org.htm&language=en_US).

## Sample Data

To access the sample data, go to the [advertising-sales-management](https://github.com/salesforce-misc/advertising-sales-management/tree/main) GitHub repository. The repository contains the instructions on how to deploy the sample data in an org.

This table outlines the visualizations you can create with the sample data and how to configure the features:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7524e67">Visualise</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7524e70">Deep Dive</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Visualise" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e67 ">How various aspects of media properties such as ad spaces and creative sizes
              are modeled</td>

            <td data-label="Deep Dive" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d7524e70 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement.htm&amp;language=en_US" target="_blank">Organize Your Media Properties and Product
                Portfolio</a></td>

          </tr>
          <tr class="">
            <td data-label="Visualise" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e67 ">How various types of ad products, bundled offerings are represented</td>

          </tr>
          <tr class="">
            <td data-label="Visualise" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e67 ">How media products are priced using industry specific models such as CPC and
              CPM</td>

            <td data-label="Deep Dive" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e70 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing.htm&amp;language=en_US" target="_blank">Price Your Product Portfolio</a></td>

          </tr>
          <tr class="">
            <td data-label="Visualise" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e67 ">How to configure audience targeting options and relate with relevant ad
              products</td>

            <td data-label="Deep Dive" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e70 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_targeting.htm&amp;language=en_US" target="_blank">Configure Your Audience Targeting
                Options</a></td>

          </tr>
          <tr class="">
            <td data-label="Visualise" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e67 ">How decision tables can drive display logic and configuration options of media
              plans based on media type and ad product type</td>

            <td data-label="Deep Dive" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e70 "><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_decision_table_understand.htm&amp;language=en_US" target="_blank">How Decision Tables Work with Media
                Plans</a></td>

          </tr>
          <tr class="">
            <td data-label="Visualise" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e67 ">How pricing procedures and decision matrix can automate price and discount
              calculation of ad placements in media plans</td>

            <td data-label="Deep Dive" class="slds-cell-wrap" style="vertical-align:top;" headers="d7524e70 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_pricing.htm&amp;language=en_US" target="_blank">Pricing Procedures for Advertising Sales
                    Management</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_pricing_dt.htm&amp;language=en_US" target="_blank">Configure Decision Tables and Pricing Procedure
                    for Ad Placement Attribute-Based Discounts (Example)</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Business Workflows

After you deploy the sample data in the org, you can:

- [Add advertisers and agencies](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_relationship.htm&language=en_US)
- [Create advertisement campaigns](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_opportunity.htm&language=en_US)
- [Design media plans](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan.htm&language=en_US)