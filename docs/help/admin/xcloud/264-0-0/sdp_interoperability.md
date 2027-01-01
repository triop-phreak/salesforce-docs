---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c39fc378d3d03e769ff6152c09c2ec1025662e4ad1a257a660975258a4aeb1
title: How Salesforce Data Pipelines and CRM Analytics Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_interoperability.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_interoperability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d531242ddc4dc427caa677fb7f063f8a62f074393d8691afd619c0b5a1b69d50
description: CRM Analytics and Salesforce Data Pipelines are unique products, but settings, limits, and assets sometimes are shared or interrelated when you use both products. These features are shared when you use Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# How Salesforce Data Pipelines and CRM Analytics Work Together

CRM Analytics and Salesforce Data Pipelines are unique products, but settings, limits, and assets sometimes are shared or interrelated when you use both products. These features are shared when you use Salesforce Data Pipelines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Unique or Shared Features by Product

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26442e77">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26442e79">Unique or Shared per Product*</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26442e82">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Limits</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Some unique, some shared, some pooled (contributory). See Limits pages for
              details.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=sf.bi_limits.htm&amp;language=en_US" target="_blank">CRM Analytics Limits</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=sf.sdp_limits.htm&amp;language=en_US" target="_blank">Data Pipelines Limits</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Datasets (including staged data)</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">Datasets generated in one product can be used in the other. Users with only
              one license type don’t see the other license type’s datasets. Datasets generated
              with the Data Pipelines license and used in conjunction with CRM Analytics support
              sharing inheritance &amp; security predicates. Datasets generated with the Data
              Pipelines license and used outside of CRM Analytics don’t support sharing
              inheritance or security predicates. Exercise caution when using them to avoid
              exposing data to users that shouldn’t have access. If users have both license
              types, sharing inheritance and security predicates are supported.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Input and Output Connections</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">Connections built for one product can be used in the other. </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Synced Data</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">Input, output, and synced out data from one product can be used in the
              other.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Recipes</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Unique</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">A recipe built in one product can be reassigned to the other. During recipe
              creation, the user selects the product that the recipe is saved to, which determines
              which product’s limits and resource allocations to use. After the recipe is
              complete, the user can reassign the license as needed.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Licenses</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Unique</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">A license providing access to one product doesn’t grant access to the other.
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e77 ">Data Monitoring and Asset Visibility</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e79 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26442e82 ">Users with access to both products can see job details, recipes, and data
              assets from both products. In some pages the user switches the product to see the
              other asset.</td>

          </tr>
        </tbody>
      </table>

## Use Data Between Data Pipelines and CRM Analytics

When using both CRM Analytics and Data Pipelines, select which product’s limits you want a recipe’s run and dataset to use. Use either product’s datasets as inputs when you build recipes to avoid recreating and updating recipes in both products.

- When saving a recipe for the first time, select either product. The product determines which limits and queue are used and which users have access to the data. For example, a recipe is associated with Data Pipelines. The recipe uses your Data Pipelines allotted monthly job runtime, and its dataset isn’t available to CRM Analytics users unless they also have a Data Pipelines license.
- To use data from a CRM Analytics or Data Pipeline recipe in the other product’s recipe, add the dataset as an input node. Reassign the license on the recipe as needed. You must have a CRM Analytics and a Data Pipeline permission set to see datasets from both products.
- Manage and track the product associated with recipes and datasets on the Data Manager. On the Recipes tab, sort the recipes by product (1), or change the association with the recipe’s License dropdown (2).
    
    ![When viewing assets, choose the product that is showing and change a recipe's associated product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_data_manager_recipe_product_selector.png)
- On the Data Assets tab, view the data associated with each product by using the product dropdown (1).
    
    ![When viewing assets, choose the product that is showing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/sdp_data_manager_assets_product_selector.png)
    
    Before you click **New Dataset** (2) to upload a local file, use the product dropdown to set which product’s limits and resources to use.