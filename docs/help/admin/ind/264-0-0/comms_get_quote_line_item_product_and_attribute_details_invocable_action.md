---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0993f81865661cbf3782778cb2b2febc1b0e4defd49ce224434aa3646a3ed835
title: Get Quote Line Item Product and Attribute Details Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_get_quote_line_item_product_and_attribute_details_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_get_quote_line_item_product_and_attribute_details_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c7a2cfec42e3fadf1923c2443533aa6ed60ca3a7dae2d44d0c25bcdb7448c18
description: Retrieve product and selected attribute details for all line items on a quote or for specified quote line items.
products:
  - Communications
release: "264"
---
# Get Quote Line Item Product and Attribute Details Invocable Action

Retrieve product and selected attribute details for all line items on a quote or for specified quote line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Available from the Salesforce REST Actions API, Flow Builder, and OmniStudio in API version 68.0 and later, this synchronous action retrieves quote line items with product and attribute details. Specify either a quote ID or a list of quote line item IDs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note To configure this invocable action as an Agentic action in Agentforce, use wrappers for both input and output payload transformation. You can create the wrappers in Apex or in Flow.

## Input Values

   
| Parameter | Required | Description | Data Type |
| --- | --- | --- | --- |
| quoteId | Conditional | The ID of the quote. Either `quoteId` or `qliIds` is required. Skip this if `qliIds` are provided. | String |
| qliIds | Conditional | The quote line item IDs to retrieve. Either `quoteId` or `qliIds` is required. Skip this if `quoteId` is provided. | List of Strings |
| fields | No | Additional quote line item fields to retrieve. The default fields are `Id`, `Product2.ProductCode`, `Product2.Name`, and `AttributeSelectedValues__c`. | List of Strings |
| checkAsyncJobStatus | No | A Boolean value that indicates whether to check for running asynchronous jobs before retrieving data. The default value is `true`. | Boolean |

## Output Values

  
| Parameter | Description | Data Type |
| --- | --- | --- |
| quoteLineItems | The quote line items with product and selected attribute details. | List of Strings |
| error | An error message if the details couldn't be retrieved. | String |

## Usage

Use `quoteId` to retrieve details for the line items on a quote. Use `qliIds` to retrieve only selected quote line items.

Specify `fields` to return fields in addition to the default product and attribute fields.

The action returns its result synchronously.

## Considerations

- Specify either `quoteId` or `qliIds`.
- The running user must have access to the record.
- Business and validation failures are returned in `outputValues.error`, even when the Actions API envelope contains `isSuccess=true`.

## Example Input

```json
{
  "inputs": [
    {
      "quoteId": "0Q0XXXXXXXXXXXXXXX",
      "fields": ["Quantity", "UnitPrice"]
    }
  ]
}
```

## Example Output

```json
[
  {
    "actionName": "vlocity_cmt__B2BCmexGetQLIPrdtDetailsInvocable",
    "isSuccess": true,
    "errors": null,
    "outputValues": {
      "quoteLineItems": [
        {
          "Id": "0QLXXXXXXXXXXXXXXX",
          "Product2": { "ProductCode": "BROADBAND", "Name": "Business Broadband" },
          "AttributeSelectedValues__c": "{"SPEED":"1Gbps"}"
        }
      ],
      "error": null
    }
  }
]
```

## Error Handling

Check `outputValues.error` to determine whether the action succeeded. Business and validation failures don't populate the Actions API `errors` array.

If neither identifier is supplied, the action returns:

```
You must specify a value for the quoteId or qliIds parameter.
```

An access failure returns an error that directs the user to contact a Salesforce admin.