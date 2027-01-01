---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71e1fab3378cf24dab08f2908d45ae3a4b5c3b57d0ef17702a711ff4f0941140
title: "InsEnrollmentService: getEnrolleePolicies"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservice__getenrolleepolicies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__getenrolleepolicies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3975c6cad8aae6740392f703aa1950ab2d43269a1758ccd359233d4a8444382
description: Use this service to allow a user to search for the policies of a given set of enrolled clients.
products:
  - Insurance
release: "264"
---
# InsEnrollmentService: getEnrolleePolicies

Use this service to allow a user to search for the policies of a given set of enrolled clients.

Class:`InsEnrollmentService`

Method:`getEnrolleePolicies`

## How It Works

1. The service receives the parsed JSON.
    
    - If the input does not contain an accountId, an error is returned.
    - If the input does not contain a valid list of contact ids, an error is returned.
2. The service retrieves a list of contacts for each contactId.
3. The service retrieves a list of policies and map them to each contact retrieved, as long as their group is the given account id.
    
    - If the input contains an effectiveDate, only policies with the same effective date are retrieved.
    - If the input contains a productType, only policies with the same productType are retrieved.
    - If the input sets includeExpiredPolicies to true, even expired policies are retrieved.
4. The Product details for retrieved policies are also retrieved, including the list of dependents registered for a given policy.
5. The retrieved enrollee list with all assigned policy details is returned in the `data` node.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185802e133">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d185802e139">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e133 ">
              <p style="margin-bottom:0;">
                <code>contactIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e139 ">
              <p style="margin-bottom:0;">List of contact Ids who own the assets to be retrieved.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e133 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e139 ">
              <p style="margin-bottom:0;">Id of the account used to filter retrieved enrollments.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e133 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e139 ">
              <p>Optional</p>
              <p>String</p>
              <p style="margin-bottom:0;">Date string used to filter
                the list of retrieved enrollments based on when the Policy came into
                effect.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e133 ">
              <p style="margin-bottom:0;">
                <code>productType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e139 ">
              <p>Optional</p>
              <p>String</p>
              <p style="margin-bottom:0;">Filters the list of
                retrieved enrollments based on the product type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e133 ">
              <p style="margin-bottom:0;">
                <code>includeExpiredPolicies</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d185802e139 ">
              <p>Optional</p>
              <p>Boolean</p>
              <p style="margin-bottom:0;">Determines if the service
                should include contacts with expired policies</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

JSON format:

```json
{
  "contactIds": [ContactId],
  "accountId": accountId,
  "effectiveDate": Date,
  "productType": productType,
  "includeExpiredPolicies": Boolean
}
```

Sample data output:

```json
{
    "contactIds": [ "0035w000034kiVwAAI" ],
    "accountId": "0015w00002ADHiPAAX",
    "effectiveDate": "6/12/2020",
    "productType": "Medical",
    "includeExpiredPolicies": true
}
```

## Output JSON

JSON format:

```json
{
  "data": [
    {
      "enrollments": [
        {
          "dependents": [
            {
              "partyId":Id,
              "contactId": Id,
              "relationshipType": String,
              "LastName": String",
              "FirstName": String,
              "Id": Id
            }
          ],
          "EffectiveEnd": Date,
          "EffectiveStart": Date,
          "Name": String,
          "productName": String,
          "primaryMemberContactId": Id,
          "policyNumber": String,
          "accountId": Id,
          "productId": Id,
          "Id": Id
        }
      ],
      "AccountId": Id,
      "Id": Id,
      "LastName": String,
      "FirstName": String,
      "Name": String
    }
  ],
  "error": "OK"
}
```

Sample data output:

```json
{
  "data": [
    {
      "enrollments": [
        {
          "dependents": [
            {
              "partyId": "a0z3h0000036sJiAAI",
              "contactId": "0033h00000BBybMAAT",
              "relationshipType": "Dependent",
              "LastName": "C1P1",
              "FirstName": "D1",
              "Id": "a4B3h000000IdiMEAS"
            },
            {
              "partyId": "a0z3h0000036sJjAAI",
              "contactId": "0033h00000BBybNAAT",
              "relationshipType": "Dependent",
              "LastName": "C1P1",
              "FirstName": "D2",
              "Id": "a4B3h000000IdiNEAS"
            }
          ],
          "EffectiveEnd": null,
          "EffectiveStart": "2020-06-12",
          "Name": "Policy1",
          "productName": "MedPlan A",
          "primaryMemberContactId": "0033h00000BBybLAAT",
          "policyNumber": null,
          "accountId": "0013h00000Gx5UqAAJ",
          "productId": "01t3h000002T4JmAAK",
          "Id": "02i3h00000037xxAAA"
        }
      ],
      "AccountId": "0013h00000Gx5UqAAJ",
      "Id": "0033h00000BBybLAAT",
      "LastName": "C1P1",
      "FirstName": "P1",
      "Name": "P1 C1P1"
    },
    {
      "enrollments": [
        {
          "dependents": [
            {
              "partyId": "a0z3h0000036sJlAAI",
              "contactId": "0033h00000BBybPAAT",
              "relationshipType": "Dependent",
              "LastName": "C1P2",
              "FirstName": "D1",
              "Id": "a4B3h000000IdiOEAS"
            },
            {
              "partyId": "a0z3h0000036sJmAAI",
              "contactId": "0033h00000BBybQAAT",
              "relationshipType": "Dependent",
              "LastName": "C1P2",
              "FirstName": "D2",
              "Id": "a4B3h000000IdiPEAS"
            }
          ],
          "EffectiveEnd": null,
          "EffectiveStart": "2020-06-12",
          "Name": "Policy2",
          "productName": null,
          "primaryMemberContactId": "0033h00000BBybOAAT",
          "policyNumber": null,
          "accountId": "0013h00000Gx5UqAAJ",
          "productId": null,
          "Id": "02i3h00000037xyAAA"
        }
      ],
      "AccountId": "0013h00000Gx5UqAAJ",
      "Id": "0033h00000BBybOAAT",
      "LastName": "C1P2",
      "FirstName": "P2",
      "Name": "P2 C1P2"
    }
  ],
  "error": "OK"
}
```