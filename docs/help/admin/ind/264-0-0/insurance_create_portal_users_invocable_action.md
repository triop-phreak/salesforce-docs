---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3863f02ddbac9e1d6c48e4cc5f4519b6046e842f5fd8b89969dda277ae6e4e9f
title: Create Portal Users Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_portal_users_invocable_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_portal_users_invocable_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5bb63329b8e1e3b411a2e5db3891a0f88654cf39287c893138d287002f491c9
description: Creates user records with the IsPortalUser property enabled for group census members.
products:
  - Insurance
release: "264"
---
# Create Portal Users Invocable Action

Creates user records with the IsPortalUser property enabled for group census members.

This action is available in API version 59.0 and later.

## Supported REST HTTP Methods

**URI**

`/services/data/vXX.X/actions/standard/creaUsersFromGrpCensusMembers`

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227143e93">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227143e96">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e93 ">
              <code>emailEncodingKey</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The email encoding key to use to
                create the user records. For example, <code>ISO-8859-1</code> or <code>UTF-8</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e93 ">
              <code>groupCensusMembers</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Collection</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection
                of group census member records to create user records for.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e93 ">
              <code>languageLocaleKey</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The language to use to create the user
                records. For example fr for French or zh_Cw for Chinese (Traditional).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e93 ">
              <code>localeSidKey</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The SID key of the locale to use to
                create user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e93 ">
              <code>profileId</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The ID of the profile to use to create
                the user records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e93 ">
              <code>timeZoneSidKey</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e96 ">
              <p>
                <strong>Type</strong>
              </p>
              <p>Text</p>
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">The time zone SID key to use to create
                the user records.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227143e293">Output</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227143e296">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e293 ">
              <code>userIds</code>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d227143e296 ">
              <p>
                <strong>Description</strong>
              </p>
              <p style="margin-bottom:0;">A collection of user IDs created by the action.</p>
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