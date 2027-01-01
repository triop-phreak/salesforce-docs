---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dab344ef121575ca05cc8e5c04b0ae99b0bfc605811e8eb2b7cf92705cd7d4ae
title: Create Usage-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_products_for_usage_based_consumption.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_products_for_usage_based_consumption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7d82008b7e91bd16badea21105b7a36e49269f6a94095e573969bba8786941
description: Evaluate and select the appropriate usage model type for creating a sellable product.
products:
  - Revenue Cloud
release: "264"
---
# Create Usage-Based Products

Evaluate and select the appropriate usage model type for creating a sellable product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Pre-requisites

Before you create a sellable product, make sure that you complete these prerequisites.

- For a commitment-based product, create a product usage resource, a product usage resource policy, rate card, and a product usage grant with the type set to Commit.
- For a monetary-commitment product, create a usage resource with the Currency category. Associate the usage resources included in the monetary-commitment product with the new currency resource. This currency resource is used to rate the usage resource associated with the monetary-commitment product.
- For a quantity-commitment product, create a usage resource with the Usage category.
- For a token-commitment product, create a usage resource with the Token category. Associate the usage resources included in the token-commitment product with the token resource. This token resource is used to rate the usage resource associated with the token-commitment product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Usage Management doesn't support bundled products.

Create a usage product by selecting the usage model type that matches the product you want to offer. For steps to create a product, see [Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.510204081632654%">
          <col style="width:74.48979591836735%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140094e99">Usage Model Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140094e102">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage Model Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e99 ">Anchor</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e102 ">
              <p>Use it for the main product or service.</p>
              <p style="margin-bottom:0;">For example, Acme purchases a Cloud
                Premium Anchor product, which includes 5 hours of GPU Compute, 1 TB of Cloud
                Storage, and 1 million API Calls.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Model Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e99 ">Pack</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e102 ">
              <p>Use it for an add-on product or service that provides additional units of usage
                resources.</p>
              <p style="margin-bottom:0;">For example, Acme purchases the Extend Cloud Storage pack to get an
                additional 2 TB of cloud storage.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Model Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e99 ">Monetary Commitment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e102 ">
              <p>Use it for an agreement by a customer to spend a minimum amount of money for a
                product or service in a defined period.</p>
              <p style="margin-bottom:0;">For example, Acme commits to spending at
                least $1.2M on cloud services over the next 12 months. In exchange for this
                commitment, Acme receives a 20% discount on the anchor product rates for all their
                usage, which includes GPU compute, cloud storage, and API calls.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Model Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e99 ">Quantity Commitment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e102 ">
              <p>Use it for an agreement by a customer to use a minimum quantity of a product or
                service in a defined period. </p>
              <p style="margin-bottom:0;">For example, Acme invests in a Quantity Commitment
                Pack product, agreeing to use 30 hours of GPU Compute, 5 TB of Cloud Storage, and
                4 million API Calls across the year. In return for this commitment, Acme secures a
                35% discount on the anchor product rates, effectively reducing ‌costs to $16 per
                GPU compute hour, $10 per TB for cloud storage, and $36 per million API
                calls.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Model Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e99 ">Token Commitment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140094e102 ">
              <p>Use it for an agreement by a customer to use a minimum quantity of tokens for a
                product or service in a defined period. </p>
              <p style="margin-bottom:0;">For example, Acme licenses a Token-Based
                Commitment Pack product, agreeing to the utilization of 10,000 tokens within the
                year. These tokens can be applied to different services, such as additional GPU
                compute hours, cloud storage, and API calls. Valued at $1 each, with a 20%
                discount, the cost is reduced to $0.80 per token. This arrangement allows Acme to
                enjoy both flexibility and cost savings in their token usage.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&type=5&language=en_US)