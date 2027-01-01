---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ec969d093a3b88fcc2dd2e433984759a118a18d50da7d144aec46fe79f157c7
title: Create Contacts Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_contacts_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_contacts_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 825f6bbb99d3c0f9d6874d5cee51456d8db4fb649f245f4f2f6ffe61bfbce128
description: Creates contact records for group census members.
products:
  - Insurance
release: "264"
---
# Create Contacts Invocable Action

Creates contact records for group census members.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip To prevent the creation of duplicate records, use the matchingKeysList input.

This action is available in API version 59.0 and later.

## Supported REST HTTP Methods

**URI**

`/services/data/vXX.X/actions/standard/creaContactsFromGrpCensMembers`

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240802e96">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240802e99">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e96 ">
              <code>genderFieldName</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e99 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The full name of the Gender field to
                use to create the contact records, including the namespace. For example,
                vlocity_ins__Gender__c.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e96 ">
              <code>groupCensusMembers</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e99 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Collection</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection
                of group census member records to create contacts for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e96 ">
              <code>matchingKeysList</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e99 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A comma-delimited list of Contact
                object fields to use to detect duplicate account records. If an existing record has matching keys, the action skips the creation of a new record</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240802e208">Output</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d240802e211">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e208 ">
              <code>contactIds</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d240802e211 ">
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection of IDs of contact records created by the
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
  "matchingKeysList": "FirstName,LastName,Email",
  "genderFieldName": "vlocity_ins__Gender__c"
}
```