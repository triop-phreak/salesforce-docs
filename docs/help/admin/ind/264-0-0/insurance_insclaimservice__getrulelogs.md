---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fa17dfe8d8a55dbe188b6f3c97df12d2a21473817cf3bd977b711ade773dd7b
title: InsClaimService:getRuleLogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimservice__getrulelogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__getrulelogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15c857c838a018234b5091c2aded5470fcc830d3c673213b79686d4a7d171f08
description: Use this service to retrieve rule logs for a claim, sorted by execution date in ascending order.
products:
  - Insurance
release: "264"
---
# InsClaimService:getRuleLogs

Use this service to retrieve rule logs for a claim, sorted by execution date in ascending order.

Method: `InsClaimService`

Class: `getRuleLogs`

## How It Works

1. This service retrieves logs by querying the **ObjectAppliedResult\_\_c** table to see if there are any rows with a **RecordId\_\_c** corresponding to the target object.
2. If such rows exists, the service transforms the rows and returns to the caller in ascending order according to the **AppliedDateTime\_c** field.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358835e84">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358835e90">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e84 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">claimId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e90 ">
              <p style="margin-bottom:0;">Id of target claim</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

See the following sample of input JSON.

```
{ 
	"claimId": "02i6g000000I21EAAS"
}
```

## Output JSON

See the following sample of output JSON.

```
{
    "result": [{
        "id": "a1a6g00000087E9AAI",
        "objectId": "02i6g000000I21EAAS",
        "stateTransitionId": "a1Z6g000000HzX1EAK",
        "stateTransitionName": "Draft to Submit",
        "executionDate": "2020-01-01T00:00:00.000Z",
        "results": [{
            "id": "a5Q6g0000005vSPEAY",
            "name": "Check Auto Year",
            "condition": "Auto.Year > 1990",
            "message": "Auto year is greater than 1990",
            "action": null,
            "result": true,
            "details": {
                "instanceKey": "2002 Toyota Camry"
            }
        }]
    }, {
        "id": "a1a6g00000087E9AAL",
        "objectId": "02i6g000000I21EAAS",
        "stateTransitionId": "a1Z6g000000HzX1EAP",
        "stateTransitionName": "Submit to Underwriting",
        "executionDate": "2020-01-05T00:00:00.000Z",
        "results": [{
            "id": "a5Q6g0000005vSPEAZ",
            "name": "Check Auto Make",
            "condition": "Auto.Make == 'Lexus'",
            "message": "Auto is a Lexus",
            "action": "Move to Underwriting",
            "result": false,
            "details": {
                "instanceKey": "2002 Toyota Camry"
            }
        }]
    }]
}
```

## Rules Description

This JSON includes the following key/value pairs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358835e165">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d358835e171">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">id</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p style="margin-bottom:0;">Id of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">name</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p style="margin-bottom:0;">Name of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">condition</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p style="margin-bottom:0;">Rule condition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">message</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p>Success message if rule condition evaluated true against target
                object</p>
              <p style="margin-bottom:0;">Failure message if rule condition evaluated false
                against target object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">action</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p style="margin-bottom:0;">Name of action executed if rule condition evaluated
                true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">result</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p style="margin-bottom:0;">Result of rule condition evaluation against target
                object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e165 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">details</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d358835e171 ">
              <p style="margin-bottom:0;">Map of information associated with the target object</p>
            </td>

          </tr>
        </tbody>
      </table>