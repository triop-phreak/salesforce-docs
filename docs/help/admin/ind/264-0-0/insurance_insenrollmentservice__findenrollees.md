---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28781ffcfb608d94f23092c66ca2bec61d0152abe2d1b58f62c4da1ab5cabde9
title: InsEnrollmentService:findEnrollees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservice__findenrollees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__findenrollees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b702c74b11a238d9134b4ec8f8cd4d2e6664daaeb1d516a188b79950eec71390
description: Use this service to allow a user to search for a list of enrolled clients.
products:
  - Insurance
release: "264"
---
# InsEnrollmentService:findEnrollees

Use this service to allow a user to search for a list of enrolled clients.

Class:`InsEnrollmentService`

Method:`findEnrollees`

## How It Works

1. The service receives the parsed JSON.
2. If the parsed object has a searchKey parameter, it retrieves a list for Contacts with First Name, Last Name, or Member ID that starts with the given searchKey.
    
    - By default, the service does not return contacts with expired policies.
    - If the parsed object has a productType parameter, the list of Contacts retrieved are filtered further by policy product type.
    - If the parsed object has an includeExpiredPolicies parameter, Contacts are retrieved regardless of their policy’s expiry date
3. The service retrieves a list of policies and maps them to each contact retrieved, as long as their group is the given account id.
    
    - If the input contains an effectiveDate, only policies with the same effective date are retrieved.
    - If the input contains a productType, only policies with the same productType are retrieved.
    - If the input sets includeExpiredPolicies to true, even expired policies are retrieved.
4. The retrieved enrollee list with all assigned policy details is returned in the data node.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239639e130">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239639e136">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d239639e130 ">
              <p style="margin-bottom:0;">
                <code>searchKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239639e136 ">
              <p>Optional</p>
              <p>String</p>
              <p style="margin-bottom:0;">Used to check FirstName,
                LastName, or MemberId of the contacts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d239639e130 ">
              <p style="margin-bottom:0;">
                <code>productType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239639e136 ">
              <p>Optional</p>
              <p>String</p>
              <p style="margin-bottom:0;">Product type used to filter
                the list of members by their policies’ types</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d239639e130 ">
              <p style="margin-bottom:0;">
                <code>includeExpiredPolicies</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d239639e136 ">
              <p>Optional</p>
              <p>Boolean</p>
              <p style="margin-bottom:0;">Used to determine if the
                service should include contacts with expired policies</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

JSON input formatted as follows:

```json
{
  "searchKey": String,
  "productType": productType,
  "includeExpiredPolicies": Boolean
}
```

Sample JSON input with data:

```json
{
    "searchKey": "Adam",
    "productType": "Medical",
    "includeExpiredPolicies": true
}
```

## Output JSON

The JSON output is a list of enrollees, with the following properties under the `fields` node:

```json
{
  "data": {
    "records": [
      {
        "fields": {
          "Id": "0035w000039SsoSAAS",
		  "AccountId": "0015w00002ADHiPAAX",
          "LastName": "C2P1",
          "FirstName": "P1",
		  "Name": "C2P1 P1"
        }
      }
    ]
  }
}
```

Sample JSON output with data:

```json
{
  "data": [
    {
      "AccountId": "0013h00000Gx5UqAAJ",
      "Id": "0033h00000BBybMAAT",
      "LastName": "C1P1",
      "FirstName": "D1",
      "Name": "D1 C1P1"
    },
    {
      "AccountId": "0013h00000Gx5UqAAJ",
      "Id": "0033h00000BBybPAAT",
      "LastName": "C1P2",
      "FirstName": "D1",
      "Name": "D1 C1P2"
    },
    {
      "AccountId": "0013h00000Gx5UrAAJ",
      "Id": "0033h00000BBybSAAT",
      "LastName": "C2P1",
      "FirstName": "D1",
      "Name": "D1 C2P1"
    }
  ],
  "error": "OK"
}
```