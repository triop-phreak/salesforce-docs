---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0495b46e8608b173120e31318fef34eb6c2797a2702c89f4a6dcb38b6160ec9
title: InsPolicyService:removeInsuredItem
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__removeinsureditem.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ed3f69a9f91fed458a5b27c7a353d0be5dd871f78a14e0b007ce06770d36297
description: Use this service to remove an insured item from an existing policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:removeInsuredItem

Use this service to remove an insured item from an existing policy.

This service can be a part of modify policy OmniScripts and Integration Procedures. It works best with other services that form complete policy modification flows. For example, it can come after `getInsuredItems`, and before `createPolicyVersion`.

This service works with Salesforce Financial Services Cloud.

Class: `InsPolicyService`

Method: `removeInsuredItem`

## How It Works

1. The service takes the `insuredItemId` and the `effectiveDate`.
2. Removes the insured item from the policy JSON.
3. Recalculates the premium for the policy and returns the price difference and the modified policy JSON.
    
    If the policy JSON includes taxes and/or fees, the policy JSON includes and updates the `taxesAndFees`, `taxAmount`, `feeAmount`, `totalTaxForTermDiff`, and/or `totalFeeForTermDiff` fields (whichever of these are used).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

All of the remote options used in the [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.") service may also be used here.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65811e138">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65811e144">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>aggByKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p>
                <code> PRODUCT.instanceKey</code>
              </p>
              <p>The service sends this option to a calculation procedure that includes an aggregation step, so that the calculation procedure returns the correct amount.</p>
              <p style="margin-bottom:0;">For example, an auto insurance policy has multiple drivers attached to each insured vehicle. The insured vehicle has a separate instanceKey for each instance in the policy. The aggByKey takes the all the instance keys for the vehicles and creates an array of coverage premiums per instanceKey, and passes them to the calculation procedure so that premiums can be calculated correctly.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>calculateTaxesAndFees</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>Calculates taxes and fees on the target product.</p>
              <p>If set to <code>true</code>, recalculates the taxes and fees for the modified policy.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm78052427361262"><a name="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm78052427361262"><!-- --></a>If you use Salesforce FSC and you set this option to <code>true</code>, you must also specify <code>getDataDRBundleName</code> or <code>getDataCustomClassName</code> option.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p>Required.</p>
              <p><code>“YYYY-MM-DD HH:MM:SS”</code> or <code>%OmniScriptDataElement%</code>
              </p>
              <p>Defaults to today's date.</p>
              <p style="margin-bottom:0;">The date the removal of this insured item will take effect.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p id="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm71610485472254"><a name="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm71610485472254"><!-- --></a>The name of the Omnistudio Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm73220970944506"><a name="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm73220970944506"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p id="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm74831456416758"><a name="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm74831456416758"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm76441941889010"><a name="insurance_inspolicyservice__removeinsureditem__uuid-0cd1381a-de92-9737-65b5-218aeef19f4e_para-idm76441941889010"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataDRBundleName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>includeInputKeys</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p>A string of comma-separated key/value pairs that the service passes into and out of the calculation procedure.</p>
              <p>These key/value pairs are included in the output product object within the <code>CalculatedPriceData</code> object. They're there to help you parse the calculation results.</p>
              <p style="margin-bottom:0;">Only input keys used by the calculation procedure have a value in the results.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>insuredItemId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p>Required.</p>
              <p>
                <code>%theIdYouNeed%</code>
              </p>
              <p style="margin-bottom:0;">The Id of the insured item to be removed from the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p>Required only if you use Salesforce FSC.</p>
              <p style="margin-bottom:0;">The ID of the InsurancePolicy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e138 ">
              <p style="margin-bottom:0;">
                <code>ratingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65811e144 ">
              <p>Determines the rating procedure for repricing the policy. If not provided, pricing is done based on the effective date of the modified policy. </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can't pass a specific time for ratingField as the field type is Date. So, the rating date timestamp defaults to 12:00 am. </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns an output JSON without the removed item records and the recalculated premium information.

For taxes and fees, in particular, the `totalTaxForTermDiff` and `totalFeeForTermDiff` fields are returned and only appear when calculating taxes and fees. They represent the difference between the prorated tax/fee of the target policy and the prorated tax/fee of the modified policy (similar to the `totalPremiumForTermDiff` field).

The following keys and their values are included in the output:

- `priceDiff`
- `totalPremiumForTermDiff`

`"totalSize": 0, "records": [{     "displaySequence": -1,     "Id": "02i1I000001jL2WQAU",     "productId": "01t1I000002fuBoQAI",     "accountId": "0011I00000QknfjQAB",     "policyNumber": "AUTOROOT-000154-2019-",     "productName": "Auto Root",     "EffectiveStart": "2018-08-15",     "EffectiveEnd": "2019-01-29",     "Price": 440,     "PricingFormula__c": "SUM(AutoPremium__autoPremium + rentalTotal + medicalTotal + roadsideTotal + dedWaiverTotal + uninsuredMotoristPDTotal + uninsuredMotoristBITotal)",     "ProductCode": "AUTOROOT",     "term": "Semi-Annual",     "TotalPremiumForTerm__c": 1661.74,     "CalculatedPriceData": {       "2015 Lexus LX250": {         "DRIVER.LN": null,         "DRIVER.FN": null,         "AUTO.instanceKey": "2015 Lexus LX250",         "uninsuredMotoristBITotal": 100,         "uninsuredMotoristPDTotal": 0,         "dedWaiverTotal": 10,         "roadsideTotal": 10,         "medicalTotal": 10,         "rentalTotal": 40,         "comprehensiveTotal": 500,         "ID": "0"       },       "2006 Honda Odyssey": {         ...       },       "2018 530 BMW": {         ...       },       "2016 Camry Toyota": {         ...       }     },     "priceDiff": -1380,     "totalPremiumForTermDiff": -904.32,     "attributeCategories": {       ...     }     "childProducts": {       ...     }`