---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60c8a351195dee3ee18d7bc42df7f661ef3535169ca72307deb17697ed48fe8d
title: Ad Product and Service Pricing Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_pricing_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b196ae2e9d0510d9f27f2e2a674bacb4448c8a12f16af0059915cc7d5caf7d71
description: Each publisher has a unique way of pricing their ad product portfolio and service offerings. Salesforce Pricing helps publishers create a robust pricing strategy for their products. Before you add your company's product prices in Salesforce, understand how you can model your pricing requirements with Salesforce Pricing.
products:
  - Media
release: "264"
---
# Ad Product and Service Pricing Strategy

Each publisher has a unique way of pricing their ad product portfolio and service offerings. Salesforce Pricing helps publishers create a robust pricing strategy for their products. Before you add your company's product prices in Salesforce, understand how you can model your pricing requirements with Salesforce Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Key Questions

Here are a few key questions that ad sales admins must answer to implement their pricing strategy in Salesforce:

 
| Question | Action |
| --- | --- |
| What are the pricing models of the publisher? | List the pricing models that you want to include for the ad product. |
| What is the pricing model for each ad product? | Map each ad product to the pricing model that it’s part of. |
| What is the list price of each ad product and service? | Consolidate the list price of each ad product and service. |
| Which attributes impact the price of ad products and services when media planners and sales reps add them to media plans and media proposals? | List the set of attributes that impact the price of products. |
| Which are the ad products and services for which discounts are offered based on attribute values? | Consolidate the list of ad products and services whose price is discounted based on their related attribute values. |
| What are the discounts offered for ad products and services. | Consolidate the details of the discounts that are offered for each ad product or service based on the related attribute values. |

![Pricing Strategy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Pricing Strategy

Here's the pricing strategy that the ad sales admin of Gotham Media has finalized for a set of products:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98613e157">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98613e160">List Price</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98613e163">Offer Based on Attribute Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e157 ">Pre-roll video</td>

                <td data-label="List Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e160 ">$100</td>

                <td data-label="Offer Based on Attribute Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e163 ">
                  <p>A 15% discount is offered when these are the attribute values:</p>
                  <ul>
                    <li>Pricing model equals CPM</li>

                    <li>Skippable equals Yes</li>

                    <li>Duration equals 30 seconds</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e157 ">Leaderboard</td>

                <td data-label="List Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e160 ">$80</td>

                <td data-label="Offer Based on Attribute Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e163 ">
                  <p>A $10 discount is offered when these are the attribute values:</p>
                  <ul>
                    <li>Pricing model equals CPC</li>

                    <li>Collapsible equals No</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e157 ">Creative design</td>

                <td data-label="List Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e160 ">$200</td>

                <td data-label="Offer Based on Attribute Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d98613e163 ">
                  <p>A flat price of $150 is offered when these are the attribute values:</p>
                  <ul>
                    <li>Designer Level equals Junior</li>

                    <li>Call to Action equals No</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>