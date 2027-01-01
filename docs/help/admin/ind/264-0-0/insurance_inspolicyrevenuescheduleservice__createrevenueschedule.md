---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4618bfb6c72cfb38b772aa14bc7c30d2265b61a220b8e474b74d8a8b85bd6f7e
title: InsPolicyRevenueScheduleService:createRevenueSchedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyrevenuescheduleservice__createrevenueschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__createrevenueschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66a4a924eebceeebb00bcc7c657c4d5ec10ac2277763278298c6015b9a718e29
description: This service creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date of the policy term.
products:
  - Insurance
release: "264"
---
# InsPolicyRevenueScheduleService:createRevenueSchedule

This service creates a monthly revenue schedule for a policy, starting on the effective date of the policy and ending on the expiration date of the policy term.

This service supports Salesforce Financial Services Cloud.

Class: `InsPolicyRevenueScheduleService`

Method: `createRevenueSchedule`

## How It Works

1. The service looks for the policy Id (`assetId`) and the `transactionId` that recorded the sale of the policy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If you're using this service on an org that uses Salesforce Financial Services Cloud, you must use `getDataDRBundleNames` or `getDataCustomClassName` as input in addition to these options.
2. Creates a list of revenue schedule entries for the policy. Each entry contains the following information:
    
    - Date: The end of each month, starting with the effective date of the policy and ending the last month of the policy term.
    - Total Earned Revenue: Total revenue you have earned for this policy by this date.
    - Total Unearned Revenue: Revenue you have not yet earned for this policy by this date.
    - Period Earned Revenue: The revenue you earn for this policy during this month.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If you're using this service on an org that uses Salesforce Financial Services Cloud, you must use `postDataDRBundleName` or `postDataCustomClassName` to post the revenue schedule to the FSC.
3. Returns the total policy revenue to be earned, if the policy is not canceled or modified, in the output JSON.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224308e149">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224308e155">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e149 ">
              <p style="margin-bottom:0;">
                <code>assetId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e155 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of this policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e149 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e155 ">
              <p id="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73153054779396"><a name="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73153054779396"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73153055765640"><a name="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73153055765640"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataDRBundleName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e149 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e155 ">
              <p id="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73153042645626"><a name="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73153042645626"><!-- --></a>The name of the Omnistudio Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73152053751992"><a name="insurance_inspolicyrevenuescheduleservice__createrevenueschedule__uuid-2fc6ef7a-88ef-cfe1-249c-b48f461a4256_para-idm73152053751992"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e149 ">
              <code>postDataCustomClassName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e155 ">
              <p>The name of the custom class this service uses to save the new policy version.</p>
              <p style="margin-bottom:0;">If you're using Salesforce FSC, you must specify either this option or <code>postDataDRBundleName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e149 ">
              <code>postDataDRBundleName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e155 ">
              <p>The name of the Data Mapper this service uses to save the new policy version. </p>
              <p style="margin-bottom:0;">If you're using Salesforce FSC, you must specify either this option or <code>postDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e149 ">
              <p style="margin-bottom:0;">
                <code>transactionId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d224308e155 ">
              <p style="margin-bottom:0;">The ID of the transaction associated with the creation of the policy.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't use an input JSON.

## Output JSON

The service returns the total revenue you will earn for this policy (if it isn't canceled or modified).

```
{
    "totalEarned": 533.8
}
```