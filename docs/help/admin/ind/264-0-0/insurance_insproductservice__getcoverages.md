---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b70d9556807a2feb4879477c941b5e0d244d99a95b1b8dceac1ecb4a37360e3
title: InsProductService:getCoverages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insproductservice__getcoverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getcoverages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d51b6252dbf8d86ae496b9132717e8910e0c46c8b3936df2c88eabb510323bd0
description: Use this service to get all the coverages for a product spec.
products:
  - Insurance
release: "264"
---
# InsProductService:getCoverages

Use this service to get all the coverages for a product spec.

Class: `InsProductService`

Method: `getCoverages`

## How It Works

1. The service takes the `productID` of the target.
2. Creates a Product JSON of product coverages.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145984e81">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145984e87">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d145984e81 ">
              <p style="margin-bottom:0;">
                <code>productId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d145984e87 ">
              <p style="margin-bottom:0;">Id of the target Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d145984e81 ">
              <p style="margin-bottom:0;">
                <code>onlyOptional</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d145984e87 ">
              <p>Optional </p>
              <p style="margin-bottom:0;">Return only optional coverages. If not
                provided, defaults to false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service returns the Product JSON for a specific product. Note that this Product JSON will not include pricing information.

If `onlyOptional` flag is set to true, only those coverages designated as optional will be included in the Product JSON; otherwise, all coverages are returned.

```
{
    "totalSize": 1,
    "records": [
        {
            "Id": "01tf4000003GucXAAS",
            "Name": "Product 1",
            ...,
            "childProducts": [
                "totalSize": 2,
                "records": [
                    {
                        "Id": "01tf4000003GucXAAS",
                        "Name": "Coverage 1",
                        "isOptional": false,
                        ...
                    },
                    {
                        "Id": "01tf4000003GucXAAS",
                        "Name": "Coverage 2",
                        "isOptional": true,
                        ...
                    }

                ]
            ],
            "attributeCategories": [...]
        }
    ]
}
```