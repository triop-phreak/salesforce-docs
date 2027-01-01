---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0e4e7bb5c025147fa42dec7b65f2343154b879164e7ccc0a6cd3a6fdc92b43c
title: InsPolicyService:getRuleLogs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__getrulelogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getrulelogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e078916fb9cadbad2b268b1245fdbbec24e305d849f2a0d317d94855185e232c
description: This service retrieves rule logs for a target policy, sorted by execution date in ascending order.
products:
  - Insurance
release: "264"
---
# InsPolicyService:getRuleLogs

This service retrieves rule logs for a target policy, sorted by execution date in ascending order.

Class: `InsPolicyService`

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86740e87">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86740e93">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e87 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">policyId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e93 ">
              <p style="margin-bottom:0;">Id of target policy for which to retrieve rule logs</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

See the following sample of input JSON.

```
{ 
	"policyId": "02i6g000000I21EAAS"
}
```

## Output JSON

See the following sample of output JSON.

```
{
    "result": [{
        "id": <Id>,
        "objectId": <Id>,
        "stateTransitionId": <Id>,
        "stateTransitionName": <String>,
        "executionDate": <Datetime>,
        "results": [{
            "id": <Id>,
            "name": <String>,
            "condition": <String>,
            "message": <String>,
            "action": <String>,
            "result": <Boolean>,
            "details": {
                <String>: <String>
            }
        }]
    }]
}
```

## Results Description

This JSON includes these key/value pairs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86740e168">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86740e174">
              <p style="margin-bottom:0;">Values</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">id</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p style="margin-bottom:0;">Id of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">name</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p style="margin-bottom:0;">Name of rule</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">condition</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p style="margin-bottom:0;">Rule condition</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">message</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p>Success message if rule condition evaluated true against target
                policy</p>
              <p style="margin-bottom:0;">Failure message if rule condition evaluated false
                against target policy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">action</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p style="margin-bottom:0;">Name of action executed if rule condition evaluated true</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">result</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p style="margin-bottom:0;">Result of rule condition evaluation against target
                policy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e168 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">details</strong>
              </p>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d86740e174 ">
              <p style="margin-bottom:0;">Map of information associated with the target policy</p>
            </td>

          </tr>
        </tbody>
      </table>