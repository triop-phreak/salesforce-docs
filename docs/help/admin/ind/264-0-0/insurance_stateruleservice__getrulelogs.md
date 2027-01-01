---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 902ceee969471c1ec0939b6169d6cc73c320c9f9f9b76a3790d4499d1a89b418
title: StateRuleService:getRuleLogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_stateruleservice__getrulelogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__getrulelogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 487c0b3f8fca6887ea90ef16aa7e2888b8285fa23d51e1a730b2762fa7a738dc
description: Use this service to retrieve rule logs for a target object, sorted by execution date in ascending order.
products:
  - Insurance
release: "264"
---
# StateRuleService:getRuleLogs

Use this service to retrieve rule logs for a target object, sorted by execution date in ascending order.

Class: `StateRuleService`

Method: `getRuleLogs`

## How It Works

1. This service retrieves logs by querying the **ObjectAppliedResult\_\_c** table to see if there are any rows with a **RecordId\_\_c** corresponding to the target object.
2. If such rows exist, the service transforms the rows and returns to the caller in ascending order according to the **AppliedDateTime\_c** field.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74223e87">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74223e93">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e87 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">objectId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e93 ">
              <p style="margin-bottom:0;">Id of the target object for which to retrieve rule logs</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

See the following sample of input JSON.

```
{ 
	"objectId": "02i6g000000I21EAAS"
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

## Results Description

This JSON includes these key/value pairs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74223e168">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74223e174">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">id</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p style="margin-bottom:0;">Id of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">name</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p style="margin-bottom:0;">Name of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">condition</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p style="margin-bottom:0;">Rule condition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">message</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p>Success message if rule condition evaluated true against target
                object</p>
              <p style="margin-bottom:0;">Failure message if rule condition evaluated false
                against target object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">action</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p style="margin-bottom:0;">Name of action executed if rule condition evaluated
                true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">result</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p style="margin-bottom:0;">Result of rule condition evaluation against target
                object</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">details</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d74223e174 ">
              <p style="margin-bottom:0;">Map of information associated with the target object</p>
            </td>

          </tr>
        </tbody>
      </table>