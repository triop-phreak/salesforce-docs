---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ed22088404efec1f83c7cff38e4faa119d065d6fc3a8381516f643683b983c
title: Create Accounts Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_accounts_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_accounts_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1869de63b98dca2c1bc07a55221fdda6dd3ef90a4c981a79fd1083ee57a9b8bb
description: Create person account records of the specified type for group census members.
products:
  - Insurance
release: "264"
---
# Create Accounts Invocable Action

Create person account records of the specified type for group census members.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip To prevent the creation of duplicate records, use the matchingKeysList input.

This action is available in API version 59.0 and later.

Enable person accounts for Carrier Admin or other roles. To learn how to enable person account, see [Enable Person Accounts](https://help.salesforce.com/s/articleview?id=sales.account_person_enable.htm&type=5).

## Supported REST HTTP Methods

**URI**

`services/data/vXX.X/actions/standard/creaPersAccountsFromGrpCensMbr`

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d173644e103">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d173644e106">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e103 ">
              <code>groupCensusMembers</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e106 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Collection</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection
                of group census member records to create accounts for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e103 ">
              <code>matchingKeysList</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e106 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A comma-delimited list of Account
                object fields to use to detect duplicate account records. If an existing record has matching keys, the action skips the creation of a new record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e103 ">
              <code>recordTypeName</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e106 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The name of the record type to use to
                create the person accounts.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d173644e216">Output</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d173644e219">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e216 ">
              <code>accountIds</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d173644e219 ">
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection of account IDs created by the action.</p>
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
  "matchingKeysList": "FirstName,LastName,PersonEmail",
  "recordTypeName": "SamplePersonAccountType"
}
```