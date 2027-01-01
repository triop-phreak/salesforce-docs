---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99607e20ed6c819b6596cdc62213690b96391f50aa9a42d397c4fc9e168b14b8
title: InsPolicyService:createPaymentSchedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createpaymentschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpaymentschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70eebe86135bc86b3fbdb5b7de87ba0d0c669c12c620325c2cf2371011891860
description: The InsPolicyService:createPaymentSchedule service creates a payment schedule (and optionally an initial payment transaction) for the target policy. This applies to Insurance Policy object only. The Policy (Asset) object is not supported.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createPaymentSchedule

The InsPolicyService:createPaymentSchedule service creates a payment schedule (and optionally an initial payment transaction) for the target policy. This applies to Insurance Policy object only. The Policy (Asset) object is not supported.

Class: InsPolicyService

Method: createPaymentSchedule

## How It Works

1. The service takes an InsurancePolicy ID and creates a payment schedule using the policy's information and the optional parameters.
2. If the policy's **Original Policy Id** already has an existing payment schedule, the service returns an error message.
3. If there's an initial payment, an **Insurance Policy Transaction** is created.
4. When saving the payment schedule, the records are linked to the policy's **Original Policy Id**.
5. The payment schedule is added to the JSON result.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194163e101">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194163e107">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <code>coolingOffPeriod</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional</p>
              <p>The number of days you can delay the first payment schedule entry. ​ ​</p>
              <p>With cooling off period, the first payment schedule date of the policy is calculated as the effective date + the number of days. </p>
              <p>For example, there is a monthly payment frequency where the effective date is Jan 5, and the first payment schedule date is Jan 5. If we apply a cooling off period of 14 days, the first payment schedule entry changes from Jan 5 to Jan 19. The remaining monthly payment schedule dates remain unchanged. </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Cooling off period must be in range of 1 to 28 days from the start date of the policy.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>The custom class to use to retrieve the Insurance Policy record.</p>
              <p style="margin-bottom:0;">Default is&nbsp;<strong class="uicontrol">GetInsurancePolicy</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Omnistudio Data Mapper used to retrieve the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentRule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The payment rule used for the initial payment. Example: Days, Months or Percentage.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentTransactionName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>The transaction name.</p>
              <p style="margin-bottom:0;">Default is to use the same value as <code>initialPaymentTransactionType</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentTransactionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>The transaction type.</p>
              <p style="margin-bottom:0;">Default is <strong class="uicontrol">Premium Charge</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentValue</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>The <strong class="uicontrol">Percentage</strong> value, or the number of <strong class="uicontrol">Months</strong> or <strong class="uicontrol">Days</strong>.</p>
              <p style="margin-bottom:0;">Required if&nbsp;<code>initialPaymentRule</code>&nbsp;is used.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>paymentCalculationMethod</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Overrides the policy's <strong class="uicontrol">Premium Calculation Method</strong> value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>paymentFrequency</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Overrides the policy's <strong class="uicontrol">Premium Frequency</strong> value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>paymentStartDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>The date of the first payment schedule entry.</p>
              <p style="margin-bottom:0;">Default is the policy's effective date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>paymentType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Overrides the policy's<strong class="uicontrol"> Premium Payment Type</strong> value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the InsurancePolicy used to create the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>postPaymentDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>The custom class to use to save the payment schedule.</p>
              <p style="margin-bottom:0;">Default is&nbsp; <strong class="uicontrol">PostInsurancePolicyPaymentSchedule</strong>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>postPaymentDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Data Mapper used to save the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e101 ">
              <p style="margin-bottom:0;">
                <code>postPaymentSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e107 ">
              <p>Optional.</p>
              <p>True if the payment schedule records will be saved.</p>
              <p style="margin-bottom:0;">Default is <code>True</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Outputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194163e510">
              <p style="margin-bottom:0;">Output</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d194163e516">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e510 ">
              <p style="margin-bottom:0;">
                <code>paymentSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d194163e516 ">
              <p style="margin-bottom:0;">The list of&nbsp;<strong class="uicontrol">Insurance Policy Payment Schedule Entry</strong> records.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```json
{
    "policyId": "0YT5w000000UHv6GAG",
    "paymentFrequency": "Monthly",
    "paymentCalculationMethod": "Daily",
    "paymentType": "Advanced",
    "paymentStartDate": "1/1/2020",
    "initialPaymentRule": "Percentage",
    "initialPaymentValue": "10",
    "initialPaymentTransactionType": "Premium Charge",
    "initialPaymentTransactionName": "",
    "postPaymentSchedule": "true"
}
```

## Output JSON

```json
{
  "output": {
    "paymentSchedule": [
      {
        "totalAmount": 571.5,
        "toDelete": null,
        "taxAmount": 51.5,
        "scheduleDate": "2020-06-21",
        "premiumAmount": 515,
        "insTransaction": {
          "type": "Premium Charge",
          "transactionNumber": null,
          "transactionDate": null,
          "totalAmount": 571.5,
          "taxAmount": 51.5,
          "postDate": null,
          "name": "Premium Charge",
          "Id": null,
          "feeAmount": 5,
          "amount": 515,
          "additionalInfo": null
        },
        "Id": null,
        "feeAmount": 5
      },
      {
        "totalAmount": 2578.79,
        "toDelete": null,
        "taxAmount": 232.38,
        "scheduleDate": "2020-09-21",
        "premiumAmount": 2323.85,
        "insTransaction": null,
        "Id": null,
        "feeAmount": 22.56
      },
      {
        "totalAmount": 1268.27,
        "toDelete": null,
        "taxAmount": 114.29,
        "scheduleDate": "2020-12-21",
        "premiumAmount": 1142.88,
        "insTransaction": null,
        "Id": null,
        "feeAmount": 11.1
      },
      {
        "totalAmount": 1296.44,
        "toDelete": null,
        "taxAmount": 116.83,
        "scheduleDate": "2021-03-21",
        "premiumAmount": 1168.27,
        "insTransaction": null,
        "Id": null,
        "feeAmount": 11.34
      }
    ],
    "errorCode": "INVOKE-200",
    "error": "OK"
  }
}
```