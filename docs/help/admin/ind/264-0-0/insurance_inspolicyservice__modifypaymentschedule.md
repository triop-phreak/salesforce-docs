---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29ecac64e9a3cb6e9650c617332cf60de3f7ee9fe3ddf5913f79694daf50b892
title: InsPolicyService:modifyPaymentSchedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__modifypaymentschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__modifypaymentschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 304128df63f5b548c42039275077682326c9ffe813f566f9790a22c87bffd892
description: Use this service to modify an existing payment schedule based on a new Premium Frequency.
products:
  - Insurance
release: "264"
---
# InsPolicyService:modifyPaymentSchedule

Use this service to modify an existing payment schedule based on a new Premium Frequency.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service works with the Salesforce FSC InsurancePolicy object, not the Vlocity Policy (Asset) object.

Class: InsPolicyService

Method: modifyPaymentSchedule

## How It Works

1. The service accepts an insurance policy ID and the effective date of the policy's payment schedule change.
2. If the policy's **Original Policy Id** has no existing payment schedule, the service returns an error message.
    
    To create a payment schedule, use `InsPolicyService: createPaymentSchedule`.
3. The service uses the policy's **Premium Calculation Method**, **Payment Type**, **Standard Premium**, **Standard Fee**, and **Standard Tax** to generate a modified payment schedule. If `paymentFrequency` isn't provided as input, the service uses the policy's **Premium Frequency**.
4. When saving the payment schedule, the service links records to the policy's **Original Policy Id**.
5. The service adds the payment schedule to the JSON result.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d276057e133">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d276057e139">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The date the modification takes effect.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p>Optional.</p>
              <p>The custom class that retrieves the Insurance Policy record.</p>
              <p style="margin-bottom:0;">Default is <code>GetInsurancePolicy</code>.&nbsp;</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Omnistudio Data Mapper that retrieves the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>paymentFrequency</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p style="margin-bottom:0;">The new <strong class="uicontrol">Premium Frequency</strong> value for the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p style="margin-bottom:0;">The ID of the <strong class="uicontrol">InsurancePolicy</strong> with the payment schedule to modify.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>postPaymentDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p>Optional.</p>
              <p>The custom class that saves the payment schedule.</p>
              <p style="margin-bottom:0;">The default value is <code>PostInsurancePolicyPaymentSchedule</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>postPaymentDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Data Mapper that saves the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e133 ">
              <p style="margin-bottom:0;">
                <code>postPaymentSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276057e139 ">
              <p>Optional.</p>
              <p><code>True</code> to save the payment schedule records. </p>
              <p style="margin-bottom:0;">The default value is <code>True</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```json
{
    "policyId": "0YT6g000000MEPEGA4",
    "effectiveDate": "3/1/2021",
    "paymentFrequency": "Quarterly",
    "postPaymentSchedule": "false"
}
```

## Output JSON

```json
{
  "output": {
    "paymentSchedule": [
      {
        "totalAmount": 298.53,
        "toDelete": null,
        "taxAmount": 26.75,
        "scheduleDate": "2021-01-01",
        "premiumAmount": 267.53,
        "insTransaction": null,
        "Id": "a606g000000R1s7AAC",
        "feeAmount": 4.25
      },
      {
        "totalAmount": 269.64,
        "toDelete": null,
        "taxAmount": 24.16,
        "scheduleDate": "2021-02-01",
        "premiumAmount": 241.64,
        "insTransaction": null,
        "Id": "a606g000000R1s8AAC",
        "feeAmount": 3.84
      },
      {
        "totalAmount": 433.36,
        "toDelete": null,
        "taxAmount": 38.84,
        "scheduleDate": "2021-03-15",
        "premiumAmount": 388.36,
        "insTransaction": null,
        "Id": null,
        "feeAmount": 6.16
      },
      ...
    ],
    "errorCode": "INVOKE-200",
    "error": "OK"
}
```