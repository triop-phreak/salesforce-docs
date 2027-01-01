---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5989f2bdab7827fdd7b08ba1a7ab87f50a3bf447cce597d51e80940fb924b8e9
title: InsQuoteService:addInsuredItem
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__addinsureditem.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__addinsureditem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 486b5ac33eda2432b05b3ef4ba08a82f157d115cabde305a2bdb42a4efe222e1
description: Use this service to add insured items to quotes.
products:
  - Insurance
release: "264"
---
# InsQuoteService:addInsuredItem

Use this service to add insured items to quotes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `addInsuredItem`

## How It Works

The service adds the insured item, identified by the product Id, to a quote.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245257e78">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d245257e84">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e78 ">
              <p style="margin-bottom:0;">
                <code>rootLineId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e84 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the root level QuoteLineItem, which is
                the parent of the insured item to add</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e78 ">
              <p style="margin-bottom:0;">
                <code>productId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e84 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Product Id of the insured item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e78 ">
              <p style="margin-bottom:0;">
                <code>parentLineId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e84 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">If this is a grandchild insured item, this is
                the Id of the child QuoteLineItem</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e78 ">
              <p style="margin-bottom:0;">
                <code>instanceKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e84 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Unique name for the insured item</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e78 ">
              <p style="margin-bottom:0;">
                <code>attributeValues</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e84 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Attribute values for the insured item in a map
                where the key is attribute name and the value is the new attribute
                value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e78 ">
              <p style="margin-bottom:0;">
                <code>isPrimary </code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d245257e84 ">
              <p>Optional</p>
              <p><code>true</code> or
                <code>false</code>
              </p>
              <p>Defaults to
                <code>false</code>
              </p>
              <p>If <code>true</code>, specifies that this
                is the primary grandchild insured item.</p>
              <p style="margin-bottom:0;">If <code>false</code>,
                specifies this is not the primary grandchild insured item.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This is an example of input JSON:

```
{
        "rootLineId": "0QL2E0000063VzJWAU",
        "productId": "01t2E00000MyUkbQAF",
        "attributeValues": {
          "autoYear": 2020,
          "autoMake": "Porsche",
          "autoModel": "911"
        }
```

## Output JSON

This service doesn't have output JSON.