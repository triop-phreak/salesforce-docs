---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de7f9c9d604b70e0c9442511e6806d99c466a7a70f80b3e7e561d62d315934bf
title: InsPolicyService:getPaymentSchedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__getpaymentschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getpaymentschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4b7cf74021668fe54cd078fac69c3f2a23b4251bfcc1c8d07798593f561e657
description: The InsPolicyService:getPaymentSchedule service returns the payment schedule of the InsurancePolicy. The Policy (Asset) object is not supported.
products:
  - Insurance
release: "264"
---
# InsPolicyService:getPaymentSchedule

The InsPolicyService:getPaymentSchedule service returns the payment schedule of the InsurancePolicy. The Policy (Asset) object is not supported.

Class: InsPolicyService

Method: getPaymentSchedule

## How It Works

The service retrieves the `InsurancePolicyPaymentScheduleEntry__c` records of the InsurancePolicy Id.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406211e63">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d406211e69">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e63 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e69 ">
              <p>Optional.</p>
              <p>The custom class used to retrieve the payment schedule.</p>
              <p style="margin-bottom:0;">Default is <strong class="uicontrol">GetInsurancePolicyPaymentSchedule</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e63 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e69 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Omnistudio Data Mapper used to retrieve the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e63 ">
              <p style="margin-bottom:0;">
                <code>policyId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e69 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the <strong class="uicontrol">InsurancePolicy</strong> for which this service retrieves the payment schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e63 ">
              <p style="margin-bottom:0;">
                <code>returnSObject</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d406211e69 ">
              <p>Optional.</p>
              <p>True if the <code>InsurancePolicyPaymentScheduleEntry__c</code> field name should be used, otherwise, a generic field name is returned.</p>
              <p style="margin-bottom:0;">Default is <code>false</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

```json
{
    "policyId": "0YT5w000000UPFWGA4",
    "returnSObject": false,
    "getDataCustomClassName": "GetInsurancePolicyPaymentSchedule"
}
```

## Output JSON

```json
{
  "output": {
    "policyId": "0YT5w000000UPFWGA4",
    "result": [
      {
        "feeAmount": 10.12,
        "Id": "a5u5w0000005u9ZAAQ",
        "insTransaction": {
          "additionalInfo": null,
          "amount": null,
          "feeAmount": null,
          "Id": "a5t5w000002iF4mAAE",
          "name": null,
          "postDate": null,
          "taxAmount": null,
          "totalAmount": null,
          "transactionDate": null,
          "transactionNumber": null,
          "type": null
        },
        "premiumAmount": 1042.88,
        "scheduleDate": "2020-07-15",
        "taxAmount": 104.29,
        "toDelete": null,
        "totalAmount": 1157.29
      },
      {
        "feeAmount": 1.92,
        "Id": "a5u5w0000005u9aAAA",
        "insTransaction": null,
        "premiumAmount": 192.64,
        "scheduleDate": "2020-07-30",
        "taxAmount": 19.2,
        "toDelete": null,
        "totalAmount": 213.76
      },
      ...
    ],
    "errorCode": "INVOKE-200",
    "error": "OK"
  }
}
```