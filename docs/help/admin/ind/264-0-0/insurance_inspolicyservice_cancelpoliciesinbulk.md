---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3596a957e7dfb14f592061881e3b65a059a78b6c9823db473fa87933e0155bc1
title: InsPolicyService:cancelPoliciesInBulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice_cancelpoliciesinbulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_cancelpoliciesinbulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bc6671df2febf7bb5261f7fc891765403edc2677ab864d4cfcee0ed2e2e27ed
description: Use this service to cancel policy records (InsurancePolicy) in bulk. The service uses InsPolicyService:cancelPolicy service and Vlocity batch Framework to process the cancellation of multiple policies asynchronously.
products:
  - Insurance
release: "264"
---
# InsPolicyService:cancelPoliciesInBulk

Use this service to cancel policy records (InsurancePolicy) in bulk. The service uses InsPolicyService:cancelPolicy service and Vlocity batch Framework to process the cancellation of multiple policies asynchronously.

This service uses Contract Group Plan and is specific to the Group Benefits feature.

Class: `InsPolicyService`

Method: `cancelPoliciesInBulk`

## How It Works

The service takes a list of policy details (policyId and effectiveDate) and then creates batch job to cancel policies in bulk. The batchSize is provided as an input parameter in options. If no value is provided, the service takes 12 as the default batch size. The service only processes valid policy details from the list and returns the invalid ones in output. A policy is considered invalid for cancellation if the policyId or effectiveDate is null/empty.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The maximum batch size supported by the service is 12. Any batch size over 12 will throw an error.

## Input Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182720e71">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182720e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e71 ">
              <code>policyId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e74 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The ID of policy to be canceled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e71 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e74 ">
              <p>Required</p>
              <p style="margin-bottom:0;">The date on which policy cancellation becomes effective. The supported format is
                <code>"YYYY-MM-DD HH:MM:SS"</code> or
                <code>%OmniScriptDataElement%</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e71 ">
              <code>batchSize</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e74 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">The size of batches to be processed. The maximum batch size supported is 12.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182720e163">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182720e169">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e163 ">
              <code>batchSize</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d182720e169 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The size of batches to be processed. The maximum batch size supported is 12. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Sample Input and Output JSON Format

Use case 1: When user provides invalid policy details, the service returns the invalid policy details in output.

**Input JSON**

```json
inputs : 

{
	"policies": [
           {
               "policyId" : "0YTR00000000000000",
               "effectiveDate" : "12/22/2022"
           },
           {
               "policyId" : "0YTR00000000000001",
               "effectiveDate" : "12/22/2022"
           },
           {
               "policyId" : null, //invalid policy detail
               "effectiveDate" : "12/22/2022"
           },
        ]
}

options : 
{
       "batchSize" : 1
}
```

**Output JSON**

```json
{
    "invalidPolicies" : [
            {
               "policyId" : null, //invalid policy detail
               "effectiveDate" : "12/22/2022"
            }
        ]
}
```

Use case 2: When batchSize is greater than 12, the service throws an error.

**Input JSON**

```json
inputs : 
{
    "policies": [
           {
               "policyId" : "0YTR00000000000000",
               "effectiveDate" : "12/22/2022"
           },
           {
               "policyId" : "0YTR00000000000001",
               "effectiveDate" : "12/22/2022"
           },
           {
               "policyId" : null, //invalid policy detail
               "effectiveDate" : "12/22/2022"
           },
        ]
}
options : 
{
       "batchSize" : 13
}
```

**Output JSON**

```json
{
  "error": "batchSize should not be greater than 12/null/non-zero"
}
```