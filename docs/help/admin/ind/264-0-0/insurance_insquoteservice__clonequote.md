---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddcadb483e67789a51655d766fb6ebd36c0a3feb83ccd5cbc8393f27415a8972
title: InsQuoteService:cloneQuote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__clonequote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__clonequote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a094ff64524e6491fe5a40bad63d428b730fb6aa28cc088199ba2376a162349d
description: Use this service to clone a quote.
products:
  - Insurance
release: "264"
---
# InsQuoteService:cloneQuote

Use this service to clone a quote.

You can either add this service to the Quotes page layout as an action or button, or you can use it in an OmniScript or Integration Procedure flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Before this service runs, the system runs a guest user check.

This service can be used by guest users. A guest user who's running an OmniScript, Integration Procedure, or UI task will be able to continue; this service will run. However, the quoteId and opportunityId are encrypted in these cases, so guest users cannot see these Ids.

Class: `InsQuoteService`

Method: `cloneQuote`

## How It Works

1. This service takes the `quoteId` of the policy product to be cloned.
2. Creates a clone of the quote, including coverages, insured items, insured parties, and quote line items.
    
    The new (cloned) quote has a new unique `quoteId` and a unique **Quote Number** you can see on the quote detail page.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176670e105">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d176670e111">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d176670e105 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d176670e111 ">
              <p>
                <code>%theIdYouAreLookingFor%</code>
              </p>
              <p style="margin-bottom:0;">The Id of the quote
                the service will clone.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns an Id for the cloned quote in the output JSON.

```
{
    "clonedId": a1j1I000000i6ElQAI,
    "error": "OK"
}
```