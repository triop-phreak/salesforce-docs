---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1178f794e4899e51d84dda7b76fd145b4ff0cc4fd63f923bb003d23cbdfd84d
title: InsGroupClassService:getGroupClassesByAccount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insgroupclassservicegetgroupclassesbyaccount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservicegetgroupclassesbyaccount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a09fe4d19d2dfab2b99255e590fb70a8c05b52cb0ac0b3ff85c5ce22a5e24c
description: Fetch the GroupClasses associated with the given AccountId.
products:
  - Insurance
release: "264"
---
# InsGroupClassService:getGroupClassesByAccount

Fetch the GroupClasses associated with the given AccountId.

Class: `InsGroupClassService`

Method: `getGroupClassesByAccount`

## How It Works

1. The service fetches all the group classes associated with the given accountId which have an Effective Start Date less than or equal to effectiveDate and Effective End Date greater than or equal to effectiveDate.
2. If effectiveDate isn't passed to the service, the service uses today's date as the effectiveDate.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353453e72">Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353453e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e72 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e75 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of the account associated with the GroupClasses being retrieved.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e72 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e75 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Date used to determine which GroupClasses to retrieve.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353453e131">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d353453e134">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e131 ">
              <code>accountId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e134 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of the account associated with the GroupClasses being retrieved.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e131 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d353453e134 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Date used to determine which GroupClasses to retrieve.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

```json
{
    "accountId":"001B000001UGEaRIAX",
    "effectiveDate":"dd/mm/yyyy"
}
```

## Output JSON

Here's the sample output JSON:

```json
{
    "accountId": "001B000001UGEaRIAX",
    "groupClasses":[
                {
                    "Id":"0rEB00000004CSGMA2",
                    "Name":"Manager",
                    "Code":"code01"
                },
                {
                    "Id":"0rEB00000004CO5MAM",
                    "Name":"Executive",
                    "Code": "code02"
                }
     ]
      
}
```