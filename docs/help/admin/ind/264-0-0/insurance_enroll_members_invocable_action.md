---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0f8ade0b409bafc65751d3382b7ce8e845b66521f9e779566bedbe79b319d31
title: Enroll Members Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_enroll_members_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_enroll_members_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f6dcbec784ddef0a617d01bd3c7e67b802df4c8091193fbf1905857a90fd017
description: Creates insurance policies for specified primary members and their dependents by enrolling them into subscribed plans.
products:
  - Insurance
release: "264"
---
# Enroll Members Invocable Action

Creates insurance policies for specified primary members and their dependents by enrolling them into subscribed plans.

This action is available in API version 59.0 and later.

## Supported REST HTTP Methods

**URI**

`/services/data/vXX.X/actions/standard/enrollMembers`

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d383608e93">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d383608e96">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>contractGroupPlanId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The ID of the contract group
                plan used to get product and coverage details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>contractId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. The ID of the contract
                record that contains the available plans for group census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>fscNamespace</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The namespace of the FSC
                package.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>groupCensusMembers</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>List</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection of group census member
                records to be enrolled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>insNameSpace</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The namespace of the Insurance
                package.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>insuranceRatingRequestId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The ID of the insurance rating request
                record used to retrieve the insurance rating output record for the specified
                product and group census members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>isNewHire</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Boolean</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A Boolean value that
                indicates whether the enrollment is for a new hire employee.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>isSaveMemberPremium</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Boolean</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">Optional. A Boolean value that
                indicates whether both total premium and member premium data is captured for a
                subscriber with dependents. The default value is false and only total premium data
                is captured.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e93 ">
              <code>productId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>String</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The ID of the plan record to enroll
                the group census members in.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d383608e368">Output</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d383608e371">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e368 ">
              <code>insurancePolicyIds</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d383608e371 ">
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection of the insurance policy record IDs created by the
                action.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

Sample Request

```json
{
  "groupCensusMembers": [
    {"Id": "0r6xx00000003dpAAA"},
    {"Id": "0r6xx00000003fRAAQ"}
  ],
  "profileId": "00exx000000mzzxAAA",
  "timezoneSidKey": "America/New_York",
  "emailEncodingKey": "UTF-8",
  "localeSidKey": "en_US",
  "languageLocaleKey": "en_US"
}
```