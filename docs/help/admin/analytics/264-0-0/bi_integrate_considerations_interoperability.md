---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0718f8b46b46a8dd17bc9641399356aa91515da655f5a14329d310c36ccf3cc2
title: How CRM Analytics and Salesforce Data Pipelines Work Together
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_considerations_interoperability.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_considerations_interoperability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10e08aa0a4297d643a23706daa01c46ee7a12308ab0d50967be1ed1e773bb50a
description: CRM Analytics and Salesforce Data Pipelines are unique products, but settings, limits, and assets sometimes are shared or interrelated when you use both products. These features are shared when you use CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# How CRM Analytics and Salesforce Data Pipelines Work Together

CRM Analytics and Salesforce Data Pipelines are unique products, but settings, limits, and assets sometimes are shared or interrelated when you use both products. These features are shared when you use CRM Analytics.

## Unique or Shared Features by Product

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126621e41">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126621e43">Unique or Shared per Product*</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126621e46">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Limits</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Some unique, some shared, some pooled (contributory). See Limits pages for
              details.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=sf.bi_limits.htm&amp;language=en_US" target="_blank">CRM Analytics Limits</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=sf.sdp_limits.htm&amp;language=en_US" target="_blank">Data Pipelines Limits</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Datasets (including staged data)</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">Datasets generated in one product can be used in the other. Users with only
              one license type don’t see the other license type’s datasets. Datasets generated
              with the Data Pipelines license and used in conjunction with CRM Analytics support
              sharing inheritance &amp; security predicates. Datasets generated with the Data
              Pipelines license and used outside of CRM Analytics don’t support sharing
              inheritance or security predicates. Exercise caution when using them to avoid
              exposing data to users that shouldn’t have access. If users have both license
              types, sharing inheritance and security predicates are supported.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Input and Output Connections</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">Connections built for one product can be used in the other. </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Synced Data</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">Input, output, and synced out data from one product can be used in the
              other.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Recipes</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Unique</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">A recipe built in one product can be reassigned to the other. During recipe
              creation, the user selects the product that the recipe is saved to, which determines
              which product’s limits and resource allocations to use. After the recipe is
              complete, the user can reassign the license as needed.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Licenses</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Unique</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">A license providing access to one product doesn’t grant access to the other.
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e41 ">Data Monitoring and Asset Visibility</td>

            <td data-label="Unique or Shared per Product*" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e43 ">Shared</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d126621e46 ">Users with access to both products can see job details, recipes, and data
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
    
    ![When viewing assets, choose the product that is showing and change a recipe's associated product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/sdp_data_manager_recipe_product_selector.png)
- On the Data Assets tab, view the data associated with each product by using the product dropdown (1).
    
    ![When viewing assets, choose the product that is showing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/sdp_data_manager_assets_product_selector.png)
    
    Before you click **New Dataset** (2) to upload a local file, use the product dropdown to set which product’s limits and resources to use.