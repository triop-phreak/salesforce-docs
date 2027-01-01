---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 933c791727e8d2b2c7ad25933e7dff149286907815bb3378761d55b8be78ed6a
title: Generate User Inputs Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_generate_user_inputs_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_generate_user_inputs_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98400ce43f9a99b7f3bc6897bd6ebfa79ca5d999e0e9ba0f7f093e72d410d087
description: Generates user inputs and fact ratings.
products:
  - Insurance
release: "264"
---
# Generate User Inputs Invocable Action

Generates user inputs and fact ratings.

This action is available in API version 59.0 and later.

## Supported REST HTTP Methods

**URI**

`/services/data/vXX.X/actions/standard/generateUserInputs`

**Formats**

JSON

**HTTP Methods**

GET, POST

**Authentication**

`Authorization: Bearer token`

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d299063e93">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d299063e96">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>account</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Account sObject</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The account record that the Omnistudio Data Mapper fetches field values from.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>contractGroupPlanId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>ID</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional.The ID of the group plan record used to get group class contribution details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Date</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The date used to determine which group class contribution details to use to generate user inputs. Required if Add Group Class Contribution is specified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>fscNamespace</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The namespace of the FSC package.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>groupCensus</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Group Census sObject</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The group census record that the Data Mapper fetches field values from.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>groupCensusMembers</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>List</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A collection of group census member records that the Data Mapper can fetch rating facts from.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>groupBenefitPlanProductCategory</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p>Optional. Specifies the product category to use to get the group class contribution details. Valid values include:</p>
              <ul>
                <li>
                  <p>Medical</p>
                </li>

                <li>
                  <p>Dental</p>
                </li>

                <li>
                  <p>Vision</p>
                </li>

                <li>
                  <p>Medical Savings Account</p>
                </li>

                <li>
                  <p>Life</p>
                </li>

                <li>
                  <p>Retirement</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>insuranceRatingRequestId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The ID of the insurance rating request record. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>isAddGroupContribution</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Boolean</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A Boolean value that indicates whether the group class contribution is added to user inputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>isMemberLevelPremium</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Boolean</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A Boolean value that indicates whether to allocate contributions for subscribers and dependents based on group class contribution details. Required if Add Group Class Contribution is specified. The default value is false and group class contributions for dependents are the same as subscribers.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>memberSpecificAttributes</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A JSON string of attributes to be added at the individual group census member level.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>mode</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p>Optional. Identifies the type of flow that is calling the action. Valid values are:</p>
              <ul>
                <li>
                  <p>quote</p>
                </li>

                <li>
                  <p>enrollment</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">Required if Add Group Class Contribution is specified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>product2Id</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The ID of the product2 record to use to get the group class. Required if Add Group Class Contribution is specified.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>ratingFactProduct</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>List</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The product2 record that indicates which DataRaptors are used and that determines the product code prefix used for output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e93 ">
              <code>userInput</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A JSON string of user inputs.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Outputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d299063e590">Output</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d299063e593">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e590 ">
              <code>userInputs</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d299063e593 ">
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A JSON string that includes the generated user inputs and rating facts.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

Sample Request

```json
{
"inputs": [{
   "isAddGroupContribution" : false,
   "ratingFactProducts": [{"Id": "01tDI000000ENBeYAO", 
                            "vlocity_ins__DRBundleName__c": "TransformCensusMemberRatingFactsStd",
                            "ProductCode" : "LG-groupCensus-RF"}],
   "account": {"Id": "001DI000002fpqMYAQ",
               "Name": "Account Name"},
   "groupCensus": {"Id": "0rfDI00000000huYAA", 
                   "Name": "Quote Name"},
   "groupCensusMembers" : [{"Id": "0r6DI000000004tYAA",
                            "Gender": "Male"}],
   "userInput": "{"sampleKey": "sampleValue"}"
   }]
}
```