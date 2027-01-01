---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 862cd887f3df6d5ece0564c0275f5855467ccfdf112697ae8a34970d13cf4c1e
title: InsProductService:cloneProduct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductservice__cloneproduct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__cloneproduct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 361fc85cfbb238de0301ded01434d4741b016ee8a3a41395d19445d8eba8ea62
description: Use this service to clone a product.
products:
  - Insurance
release: "264"
---
# InsProductService:cloneProduct

Use this service to clone a product.

Class: `InsProductService`

Method: `cloneProduct`

You can either add this service to the Products page layout as an action or button, or you can use it in an OmniScript or Integration Procedure flow.

## How It Works

1. The service takes the `productId` of the policy product to be cloned.
2. Creates a cloned policy product, including attributes, coverages, insured items, rating facts, and rules.
    
    The new (cloned) policy product has a unique `productId`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d335040e93">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d335040e99">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d335040e93 ">
              <p style="margin-bottom:0;">
                <code>batchMode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d335040e99 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>When set to
                <code>true</code>, this service submits a
                <code>VlocityBatchFramework</code> batch to clone the
                product.
              </p>
              <p style="margin-bottom:0;">Use this option if you have large products you need
                to clone.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d335040e93 ">
              <p style="margin-bottom:0;">
                <code>productId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d335040e99 ">
              <p>
                <code>theIdYouAreLookingFor</code>
              </p>
              <p style="margin-bottom:0;">The Id of the product
                the service will clone.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns an Id for the cloned product in the output JSON.

```
{
    "clonedId": a1j1I000000i6ElQAI,
    "error": "OK"
}
```