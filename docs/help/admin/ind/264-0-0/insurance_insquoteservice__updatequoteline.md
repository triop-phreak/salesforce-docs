---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71df578d250aa33e6f9bec95e226aeae53017af65f1b7d8b6954492f6c6768ca
title: InsQuoteService:updateQuoteLine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__updatequoteline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__updatequoteline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1539b663e7e1efb2af8ebb44af2d27d5f3cfc904d162a21cd7bd05ef42a1d4a4
description: Use this service to update items on the quote.
products:
  - Insurance
release: "264"
---
# InsQuoteService:updateQuoteLine

Use this service to update items on the quote.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service isn't supported for guest users.

If a guest user tries to run an OmniScript or Integration Procedure or UI function that uses this service, the service will not run and the guest user will see an error message.

Class: `InsQuoteService`

Method: `updateQuoteLine`

## How It Works

1. The service takes the quoteId, quoteLineId, and attributeValues.
2. Updates the quote.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d415740e90">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d415740e96">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>quoteId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of the quote</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>quoteLineId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Id of QuoteLineItem to update</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>attributeValues </code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Map of attributes to update on the target QuoteLineItem</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>rootItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Root level QuoteLineItem for the target QuoteLineItem</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>rootProductId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Product Id of root level QuoteLineItem</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>attributeValueDecoder</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Map used to decode split attributes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>reprice</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Optional</p>
              <p><code>false</code> or <code>true</code> </p>
              <p>Defaults to <code>false</code> </p>
              <p>If <code>true</code>, the quote is repriced after being updated.</p>
              <p style="margin-bottom:0;">If <code>false</code>, the quote is not repriced after being updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>recalculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Optional</p>
              <p><code>true</code> or <code>false</code> </p>
              <p>Defaults to <code>true</code> </p>
              <p>If <code>true</code>, taxes and fees are recalculated after being updated.</p>
              <p style="margin-bottom:0;">If <code>false</code>, does not recalculate taxes and fees after being updated.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e90 ">
              <p style="margin-bottom:0;">
                <code>runRules</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d415740e96 ">
              <p>Optional</p>
              <p><code>true</code> or <code>false</code> </p>
              <p>Defaults to <code>true</code> </p>
              <p>If <code>true</code>, set value rules are run after being updated.</p>
              <p style="margin-bottom:0;">If <code>false</code>, set value rules are not run after being updated.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This is an example of the input JSON for this service.

```
{
        "quoteId": "0Q02E000004H8KASA0",
        "quoteLineId": "0QL2E0000063VzPWAU",
        "rootItemId": "0QL2E0000063VzJWAU",
        "rootProductId": "01t2E00000MyUkpQAF",
        "attributeValues": {
          "autoMake": "Honda",
          "autoModel": "Odyssey",
          "autoYear": 2008
}
```

## Output JSON

This service returns the following:

- If 'runRules' option is true, 'updatedAttrs' output field is returned, containing a map of attributes that were updated and their new values.
- If 'reprice' options is true, 'calculatedPrice' output field is returned, containing a map of QuoteLineItem ids and their new prices.
- If 'recalculateTaxesAndFees' option is true, 'calculatedTaxesAndFees' output field is returned, containing a map of QuoteLineItem ids and the associated taxes/fees.

```
{
    "result": {
        "calculatedTaxesAndFees": {
            "0QL2E0000063VzLWAU": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzdWAE": {
                "feeAmount": 5,
                "taxAmount": 0.625
            },
            "0QL2E0000063VzcWAE": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzbWAE": {
                "feeAmount": 5,
                "taxAmount": 2.5
            },
            "0QL2E0000063VzaWAE": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzZWAU": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzYWAU": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzPWAU": {
                "feeAmount": 220,
                "taxAmount": 3.125
            },
            "0QL2E0000063VzNWAU": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzkWAE": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzpWAE": {
                "feeAmount": 5,
                "taxAmount": 0.625
            },
            "0QL2E0000063VzoWAE": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VznWAE": {
                "feeAmount": 5,
                "taxAmount": 2.5
            },
            "0QL2E0000063VzmWAE": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzlWAE": {
                "feeAmount": null,
                "taxAmount": null
            },
            "0QL2E0000063VzRWAU": {
                "feeAmount": 220,
                "taxAmount": 3.125
            },
            "0QL2E0000063VzJWAU": {
                "feeAmount": 540,
                "taxAmount": 156.25
            }
        },
        "calculatedPrice": {
            "0Q02E000004H8KASA0": "{"2016 Camry Toyota":{"AUTO.instanceKey":"2016 Camry Toyota","totalPrice":7500.00,"stateTotal":6250.00,"alanTotal":0.00,"collisionTotal":250.00,"comprehensiveTotal":1000.00,"liabilityTotal":0.00,"totalLimitTotal":0.00,"perAccidentalTotal":0.00,"perPersonTotal":0.00,"ID":"0"},"2018 530 BMW":{"AUTO.instanceKey":"2018 530 BMW","totalPrice":6000.00,"stateTotal":5000.00,"alanTotal":0.00,"collisionTotal":500.00,"comprehensiveTotal":500.00,"liabilityTotal":0.00,"totalLimitTotal":0.00,"perAccidentalTotal":0.00,"perPersonTotal":0.00,"ID":"3"},"2006 Honda Odyssey":{"AUTO.instanceKey":"2006 Honda Odyssey","totalPrice":7500.00,"stateTotal":6250.00,"alanTotal":0.00,"collisionTotal":250.00,"comprehensiveTotal":1000.00,"liabilityTotal":0.00,"totalLimitTotal":0.00,"perAccidentalTotal":0.00,"perPersonTotal":0.00,"ID":"1"},"2015 Lexus LX250":{"ID":"2","perPersonTotal":100.00,"perAccidentalTotal":250.00,"totalLimitTotal":1000.00,"liabilityTotal":1350.00,"comprehensiveTotal":500.00,"collisionTotal":500.00,"alanTotal":0.00,"stateTotal":11750.00,"totalPrice":14100.00,"AUTO.instanceKey":"2015 Lexus LX250"},"2006  Odyssey":{"AUTO.instanceKey":"2006  Odyssey","totalPrice":7500.00,"stateTotal":6250.00,"alanTotal":0.00,"collisionTotal":250.00,"comprehensiveTotal":1000.00,"liabilityTotal":0.00,"totalLimitTotal":0.00,"perAccidentalTotal":0.00,"perPersonTotal":0.00,"ID":"1"},"2018  BMW":{"AUTO.instanceKey":"2018  BMW","totalPrice":33000.00,"stateTotal":27500.00,"alanTotal":0.00,"collisionTotal":2500.00,"comprehensiveTotal":3000.00,"liabilityTotal":0.00,"totalLimitTotal":0.00,"perAccidentalTotal":0.00,"perPersonTotal":0.00,"ID":"11"},"2020 Porsche 911":{"AUTO.instanceKey":"2020 Porsche 911","totalPrice":14100.00,"stateTotal":11750.00,"alanTotal":0.00,"collisionTotal":500.00,"comprehensiveTotal":500.00,"liabilityTotal":1350.00,"totalLimitTotal":1000.00,"perAccidentalTotal":250.00,"perPersonTotal":100.00,"ID":"12"},"2008 Honda Odyssey":{"AUTO.instanceKey":"2008 Honda Odyssey","totalPrice":7500.00,"stateTotal":6250.00,"alanTotal":0.00,"collisionTotal":250.00,"comprehensiveTotal":1000.00,"liabilityTotal":0.00,"totalLimitTotal":0.00,"perAccidentalTotal":0.00,"perPersonTotal":0.00,"ID":"1"}}",
            "0QL2E0000063VzkWAE": 0,
            "0QL2E0000063VzpWAE": 250,
            "0QL2E0000063VzoWAE": 0,
            "0QL2E0000063VznWAE": 1000,
            "0QL2E0000063VzmWAE": 0,
            "0QL2E0000063VzlWAE": 0,
            "0QL2E0000063VzZWAU": 0,
            "0QL2E0000063VzaWAE": 0,
            "0QL2E0000063VzbWAE": 1000,
            "0QL2E0000063VzcWAE": 0,
            "0QL2E0000063VzdWAE": 250,
            "0QL2E0000063VzYWAU": 0,
            "0QL2E0000063VzPWAU": 0,
            "0QL2E0000063VzRWAU": 0,
            "0QL2E0000063VzKWAU": 0,
            "0QL2E0000063VzLWAU": 0,
            "0QL2E0000063VzMWAU": 0,
            "0QL2E0000063VzNWAU": 0,
            "0QL2E0000063VzJWAU": 15000
        },
        "updatedAttrs": {
            "COMP_COVERAGE.COMPREHENSIVE": 1000
        },
        "0QL2E0000063VzbWAE": true,
        "0QL2E0000063VzPWAU": true
    },
    "errorCode": "INVOKE-200",
    "error": "OK"
}
```