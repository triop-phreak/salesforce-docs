---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c695e24aef39a165dd4693e30bbd2ab1c893bc1a813c3f716c238d77b740861a
title: InsPolicyRevenueScheduleService:cancelRevenueSchedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b59cc77a91c001b26b4bc11a00578200ab5b48f8106f7a9107a85a25a7e54bcf
description: When a policy is canceled, this service adjusts the revenue schedule to calculate revenue until the cancellation date.
products:
  - Insurance
release: "264"
---
# InsPolicyRevenueScheduleService:cancelRevenueSchedule

When a policy is canceled, this service adjusts the revenue schedule to calculate revenue until the cancellation date.

Class: `InsPolicyRevenueScheduleService`

Method: `cancelRevenueSchedule`

## How it works

1. This service looks for the policy (asset) ID, the transaction ID, and the effective date for the cancellation of the policy.
2. Uses `modificationType` to query the transaction table `Type` field to get a list of modifications to the policy. If no `modificationType` is specified, the service uses`Changed/Endorsed` by default.
3. Modifies the revenue schedule, removing future unearned revenue from the policy (asset) object.
4. Returns the policy ID in the output JSON.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241315e102">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241315e108">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e102 ">
              <p style="margin-bottom:0;">
                <code>assetId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e108 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The policy ID of the canceled policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e102 ">
              <p style="margin-bottom:0;">
                <code>transactionId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e108 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The transaction ID that's created when the policy is canceled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e102 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e108 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The policy cancellation date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e102 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e108 ">
              <p id="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153053482104"><a name="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153053482104"><!-- --></a>The name of the Omnistudio Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153054515516"><a name="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153054515516"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e102 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e108 ">
              <p id="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153054622592"><a name="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153054622592"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153055841126"><a name="insurance_inspolicyrevenuescheduleservice__cancelrevenueschedule__uuid-4bfcad1d-746c-a178-8e81-f0bd983050e8_para-idm73153055841126"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataDRBundleName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e102 ">
              <p style="margin-bottom:0;">
                <code>modificationType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241315e108 ">
              <p>Required.</p>
              <p>The type of modifications made to a policy over its term.</p>
              <p style="margin-bottom:0;">If no value is specified, the services uses <code>Changed/Endorsed</code> as the default.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service takes an input JSON.

```
"CancelPolicy": {
	"startDate": "2017-10-31T07:00:00.000Z",
	"endDate": "2018-10-30T07:00:00.000Z",
	"originalPremium": 0,
	"modifyDate": "2018-06-22T07:00:00.000Z",
	"CancelDateValidation": true
},
"PolicyId": "02if200000YfCDEAA3",
}
```

## Output JSON

The service returns the policy ID in the output JSON.

```
{
    "PolicyId": "02if200000YfCDEAA3"
}
```