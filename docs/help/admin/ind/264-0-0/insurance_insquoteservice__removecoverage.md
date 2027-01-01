---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74a79fe63621d6756c5fe5f6cf5523298548962e4064811a3b64c96a394499f7
title: InsQuoteService:removeCoverage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__removecoverage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__removecoverage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e39dc0bf607f4ba3391f69d053411c5720cea545645c550c3cb15635bd07b442
description: Use this service in an OmniScript to remove a specified coverage, as per the product code, from the quote. You can use this service on multiple plans.
products:
  - Insurance
release: "264"
---
# InsQuoteService:removeCoverage

Use this service in an OmniScript to remove a specified coverage, as per the product code, from the quote. You can use this service on multiple plans.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `removeCoverage`

## How It Works

1. The service takes the `quoteId` and product code of a product.
2. Removes all the quote line items for coverages that match the coverages defined by the product codes.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241610e93">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241610e99">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241610e93 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241610e99 ">
              <p style="margin-bottom:0;">Id of target quote</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241610e93 ">
              <p style="margin-bottom:0;">
                <code>coverageProductCodes</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241610e99 ">
              <p>Product Code of target coverage.</p>
              <p style="margin-bottom:0;">Takes in a stringified
                list of product codes, such as Code1,Code2,Code3, and removes all of
                coverages specified by the product codes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241610e93 ">
              <p style="margin-bottom:0;">
                <code>planIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241610e99 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Ids of target plans, used to target specific
                plans on the target quote.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The output JSON returns a `numCoveragesRemoved` node, which indicates how many coverages were removed:

```
	{'numCoveragesRemoved': 4}
```