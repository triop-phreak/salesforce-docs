---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 187d7af576d7932abbaa7b22aba6e54203bca20de8d3537a9c6655279ce9cf13
title: Ad Product and Service Portfolio Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_products_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_products_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e019fc906d853dfa6cedad97f41a6016bb4c67b9098e9c4f2795caf0b133def
description: Each publisher has a unique way of designing their ad product portfolio. Product Catalog Management helps publishers design their ad product portfolio based on their business needs. Before you add your company's ad product portfolio in Salesforce, understand how you can model your company's ad product portfolio with Product Catalog Management.
products:
  - Media
release: "264"
---
# Ad Product and Service Portfolio Strategy

Each publisher has a unique way of designing their ad product portfolio. Product Catalog Management helps publishers design their ad product portfolio based on their business needs. Before you add your company's ad product portfolio in Salesforce, understand how you can model your company's ad product portfolio with Product Catalog Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Key Questions

Here are some of the key questions that ad sales admins must answer before they implement their ad product portfolio design in Salesforce:

 
| Question | Action |
| --- | --- |
| How many catalogs and categories does the publisher have? | Decide the catalogs and categories that you want to groups ad products by. |
| What are the set of attributes required for the ad products? | List the attributes that you want to include for the ad products. |
| What are the common attributes shared by multiple ad products? | Group the attributes that are shared between ad products. |
| How are the ad product bundles structured? | Map the structure of the ad product bundles and decide the hierarchy between the ad products in the bundle. |
| What are the attributes for each ad product or ad product bundles? | Map ad products and ad products bundles to their attributes. |
| Are there any templates that reduce the time required to create new ad products and ad product bundles? | List the ad product and ad product bundle templates to create. |
| What are the services offered by the publisher? | List the services that you must add as products. |
| Are there rules that guide media planners and sales reps when they select attribute values for ad products and ad product bundles? | List the attribute-based rules that are required for ad products and ad product bundles. |

![Product Catalog Structure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Product Catalog Structure

Here's the ad product portfolio structure that the ad sales admin of Gotham Media has designed for their Web-specific catalog:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25642e174">Catalog</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25642e177">Categories</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25642e180">Ad Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25642e183">Common Attributes</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25642e186">Unique Attributes</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Catalog" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d25642e174 ">Web</td>

                <td data-label="Categories" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e177 ">Banner</td>

                <td data-label="Ad Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e180 ">Leaderboard</td>

                <td data-label="Common Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e183 ">Collapsible</td>

                <td data-label="Unique Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e186 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Ad Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e180 ">Skyscraper</td>

                <td data-label="Unique Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e186 ">Persistent</td>

              </tr>
              <tr class="">
                <td data-label="Categories" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e177 ">Video</td>

                <td data-label="Ad Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e180 ">Pre-roll</td>

                <td data-label="Common Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e183 ">Skippable</td>

                <td data-label="Unique Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e186 ">Short Length</td>

              </tr>
              <tr class="">
                <td data-label="Ad Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e180 ">Post-roll</td>

                <td data-label="Unique Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e186 ">Medium Length</td>

              </tr>
              <tr class="">
                <td data-label="Categories" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e177 ">Services</td>

                <td data-label="Ad Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e180 ">Production Management</td>

                <td data-label="Common Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e183 ">N/A</td>

                <td data-label="Unique Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25642e186 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Ad Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d25642e180 ">Creative Design</td>

              </tr>
            </tbody>
          </table>