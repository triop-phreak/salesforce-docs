---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b0575334d51b6b8a05da5de70838297e2259cde4fbb09f0dfbc320094ae65a3
title: InsQuoteService:updateQuotePlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__updatequoteplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ee8a1863560a13d8e52fe30fbf32af0897e2f13af87a7a392c20810dcfce676
description: Use this service in an OmniScript to add, update, or upsert (add and update) either coverages or attributes for one or more Group Benefit plans across a quote. This service is designed to process only coverages under root products.
products:
  - Insurance
release: "264"
---
# InsQuoteService:updateQuotePlans

Use this service in an OmniScript to add, update, or upsert (add and update) either coverages or attributes for one or more Group Benefit plans across a quote. This service is designed to process only coverages under root products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `updateQuotePlans`

## How It Works

For example, if a coverage has an attribute with the attribute code `cat1_copay_inn`, and the input data map contains a partial attribute code copay, there would be a match, since `cat1_copay_inn` contains the string `copay`, and the attributes on this coverage would be updated.

1. The service takes the `quoteId` to find the target quote.
2. Uses the `inputKey` to locate the input data (coverages, attributes).
3. Modifies coverages or attributes in a quote, based on `operationScope` (coverages or attributes) and `operationType` (insert, updates, upserts).

- If `operationScope` is _coverages_, the input coverages on the target plans are inserted, updated, or upserted in the target quote, based on the `operationType`.
- If `operationScope` is _attributes_, the coverage attributes in the target quote are updated, based on which coverages contain attributes whose code contains one of the partial attribute codes as listed in the input data map.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

NOTE: If planIds are provided, the coverage will be updated only if it belongs to one of the planIds in the list, even if there is a match.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

NOTE: To insert a new root product coverage, you need at least one child quote line item under the root product.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306138e163">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d306138e169">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e163 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e169 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of target Quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e163 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e169 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Key for where in the inputs map the input data
                (such as coverages) is specified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e163 ">
              <p style="margin-bottom:0;">
                <code>operationScope</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e169 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Scope of what is updated on the plans.
                Possible values are <em>coverages</em> and
                <em>attributes</em> (that is, either coverages
                or attributes can be updated).
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e163 ">
              <p style="margin-bottom:0;">
                <code>operationType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e169 ">
              <p>Required when the operationScope is <em>coverages</em> and ignored when the <code>operationScope
                          </code>is <em>attributes</em>.</p>
              <p style="margin-bottom:0;">Type
                of operation performed: insert, update, or upsert.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e163 ">
              <p style="margin-bottom:0;">
                <code>identifiers</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d306138e169 ">
              <p>String value list of planIds.</p>
              <p style="margin-bottom:0;">Required when
                operationScope is <em>coverages</em>, optional
                when operationScope is <em>attributes</em>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Options MAP

Here are sample options map variables, as used in a card, when the `operationScope` is _coverages_:

```
{
  'quoteId': '0Q0000000000000000',
  'inputKey': 'inputJson',
  'operationScope': 'coverages',
  'operationType': 'insert',
  'identifiers': planId1, planId2'
}
```

Here are sample options map variables, as used in a card, when the `operationScope` is _attributes_:

```

{
  'quoteId': '0Q0000000000000000',
  'inputKey': 'inputJson',
  'operationScope': 'attributes',
  'identifiers': '0QLf4000000SX3tGAG, 0QLf4000000SX3rGAG'
}
```

## Input JSON

If the `operationScope` is _coverages_, input data must contain a JSONResult object (or a map that can be parsed as a JSONResult object) which contains the coverages to insert or update (Coverage 1, Coverage 2, etc.):

```

{
  'inputJson': {
    'records': [{
      'productName': 'Coverage 1',
      'attributeCategories': [...],
      ...
    }, {
      'productName': 'Coverage 2',
      'attributeCategories': [...],
      ...
    }]
  }
}
```

If the `operationScope` is _attributes_, the input data must contain a map of partial attribute codes and their updated values, as shown in this example:

```
{
  'inputJson': {
    'copay': 20,
    'covered': '90%'
  }
}
```

## Example Usage

Let’s say you wanted to change the copay attribute value across the attribute category `ChirOffiProf`.

Assuming a standard naming convention of:

`attributeCategory_attributeCode_inNetwork/outOfNetwork`

With the following in-network and out-of-network copay attributes:

- `ChirOffiProf_copay_inn`
- `ChirOffiProf_copay_oon`

You would configure the `updateQuotePlans` service with the following inputs and options:

Inputs

Map of partial codes and their values (i.e., copay returns any attribute name with copay in the string.) The partial code in this case would be the attributeCode portion of the template:

```
{
    'copay': 20,
    'covered': 75
}
```

Options

- quoteId
- planId (QuoteLineItem Id)

The service will search for all of the coverages within the specified planIds that have an attribute which contains the partial attribute code (in this case, copay) and update those attributes with the new value (in this case, 20).

If no planId is specified, all coverages that have an attribute which contains the `attributeCode` partial being passed are updated.