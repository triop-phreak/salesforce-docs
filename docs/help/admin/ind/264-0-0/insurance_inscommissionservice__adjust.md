---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 127a9b67bd72ad39dc41ba7b46a49e526ba55e0e70b51ea6b278132531d123f4
title: InsCommissionService:adjust
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscommissionservice__adjust.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__adjust.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adbb4ac32e4ff4322ab3e53882c5bce01f124e21642c39bc15fabf1dd6b48d7f
description: Use this service to adjust a Producer Commission amount.
products:
  - Insurance
release: "264"
---
# InsCommissionService:adjust

Use this service to adjust a Producer Commission amount.

Class: `InsCommissionService`

Method: `adjust`

## Description

This service uses an existing Producer Commission record and Commission Schedule to adjust a commission amount for a producer.

## How it Works

To adjust a commission, this service:

1. Accepts `commissionId` input and retrieves the corresponding Producer Commission record.
    
    If a commission has already been adjusted, the service requires the `commissionId` for the most recent adjustment.
2. If the `useOriginalSchedule` is true, uses the Commission Schedule specified in the retrieved Producer Commission record for the calculation.
    
    If the `useOriginalSchedule` is false, the service uses `productionCode`, `producerId`, `productId`, `commissionableEvent`, `context`, and `effectiveDate` inputs to determine which Commission Schedule to use.
3. Calculates the commission based on the Commission Schedule.
4. Evaluates the commission to determine whether it's a chargeback (a returned commission amount).
    
    - If the commissionable amount is negative, the service treats the commission as a chargeback.
    - If the commission isn't a chargeback, the service compares the calculated commission amount to minimum and maximum commission amounts. If the calculated amount it too low or too high, the service returns the minimum or maximum amount instead of the calculated amount.
5. Returns the commission amount, the ID of the commission schedule used to calculate it, and the minimum and maximum amounts that apply to this commission.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346079e158">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d346079e164">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>commissionId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">ID of the Producer Commission to
                adjust.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>useOriginalSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>When set to
                <code>true</code>, the service uses the Commission Schedule specified in
                the retrieved Producer Commission record for the
                calculation.
              </p>
              <p style="margin-bottom:0;">When set to <code>false</code>, the service uses
                other inputs to determine which Commission Schedule to use. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>productionCode</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The production code name, not the ID, for the
                processing producer. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>producerId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p id="insurance_inscommissionservice__adjust__uuid-9e262b3e-808c-60cf-2c7f-6630c2600128_para-idm3303244156986656"><a name="insurance_inscommissionservice__adjust__uuid-9e262b3e-808c-60cf-2c7f-6630c2600128_para-idm3303244156986656"><!-- --></a>Optional.</p>
              <p style="margin-bottom:0;">The ID of the processing producer.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>productId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p>Required if <code>useOriginalSchedule</code> is
                <code>false</code>.
              </p>
              <p style="margin-bottom:0;">The ID of the product for which the
                commission is paid.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>commissionableEvent</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p id="insurance_inscommissionservice__adjust__uuid-9e262b3e-808c-60cf-2c7f-6630c2600128_para-idm3303244157003900"><a name="insurance_inscommissionservice__adjust__uuid-9e262b3e-808c-60cf-2c7f-6630c2600128_para-idm3303244157003900"><!-- --></a>Optional.</p>
              <p style="margin-bottom:0;">The event or transaction that triggers a commission
                calculation (for example, Quote, Sold Policy, or Changed/Endorsed).
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">The effective date of the adjustment. If
                null, the service uses today's date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>context</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p>Required.</p>
              <p>Field name and value pairs for the record on
                which commission is calculated. You must: </p>
              <ul>
                <li>
                  <p>Include a namespace in the API name if one exists. </p>
                </li>

                <li>
                  <p>Include <code>objectId</code>, that is, the ID of the record for
                    which the commission is calculated. </p>
                </li>

              </ul>
              <p>Format without lookup field: </p>
              <p>
                <code>{
                            objectAPI.fieldAPI : fieldValue }</code>
              </p>
              <p>Format with lookup
                field: </p>
              <p>
                <code>{ objectAPI.relationshipAPI.fieldAPI :
                            fieldValue }</code>
              </p>
              <p style="margin-bottom:0;">You can specify up to two levels of
                fields if you format the input with a lookup field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e158 ">
              <p style="margin-bottom:0;">
                <code>commissionableAmount</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d346079e164 ">
              <p id="insurance_inscommissionservice__adjust__uuid-9e262b3e-808c-60cf-2c7f-6630c2600128_para-idm3303244157040060"><a name="insurance_inscommissionservice__adjust__uuid-9e262b3e-808c-60cf-2c7f-6630c2600128_para-idm3303244157040060"><!-- --></a>Optional.</p>
              <p style="margin-bottom:0;">The amount on which the commission calculation is
                based.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's how to format input JSON.

```json
{
   "commissionId": ProducerCommission.Id,
   "useOriginalSchedule": true,
   "productionCode": ProductionCode.Name,
   "producerId": Producer.Id,
   "product2Id": Product2.Id,
   "commissionableEvent": event type,
   "commissionableAmount": amount of the transaction,
   "context": {
      "objectId": ID of applicable object used,
	  "objectAPI.fieldAPI" : value
   }
}
```

This sample adjusts a commission issued for an endorsement, using the same commission schedule that was used originally.

```json
{
   "commissionId": apwe045asx,
   "useOriginalSchedule": true,
   "productionCode":AX001,
   "producerId":ay001jh002,
   "product2Id":az011jh022,
   "commissionableEvent":"Endorsement",
   "commissionableAmount":500,
   "context":{
      "Quote.vlocity_ins__TotalPremiumforTerm__c":100,
      "QuoteLineItem.vlocity_ins__GroupClassId__r.vlocity_ins__ClassCode__c":"Managers",
      "QuoteLineItem.vlocity_ins__FeeAmount__c":5,
      "objectId":ax003jh001
   }
}
```

## Output JSON

Here's the format of output JSON.

```
{
   "commissionAmount": amount,
   "commissionScheduleId": ID of the commission schedule used,
   "minCommissionAmount": CommissionScheduleAssignment.MinCommissionAmount,
   "maxCommissionAmount": CommissionScheduleAssignment.MaxCommissionAmount
}
```

Here's sample output that shows the calculated amount ($167) is within the range defined by minimum and maximum values ($100-$500).

```
{
   "commissionAmount":167,
   "commissionScheduleId":"ab001od002",
   "minCommissionAmount":100,
   "maxCommissionAmount":500
}
```