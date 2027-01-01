---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 219f696f574efe4d365b1b5c0e2ddcc0fa648736d997ab5f75f853a7cf8914fd
title: InsCensusService:deleteMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__deletemembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__deletemembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c40ca3bf2f837625e56e21f4961869de005a297d36c6d0c87692789045d9bd4
description: Use this service to delete the members from a census.
products:
  - Insurance
release: "264"
---
# InsCensusService:deleteMembers

Use this service to delete the members from a census.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsCensusServiceStd:deleteMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletemembers.htm&release=264.0.0&type=5 "Use this service to delete the group census members.") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

Class: `InsCensusService`

Method: `deleteMembers`

## How It Works

- The service takes the members in an input JSON and deletes them from the given census Id.
- Works for both `getMembers` and `getMembersWithPlans` in an OmniScript.
- Guest user access is enabled for this service.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68295e100">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68295e106">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d68295e100 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68295e106 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">ID of the census with members to
                delete.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d68295e100 ">
              <p style="margin-bottom:0;">
                <code>census</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68295e106 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Input JSON of the members to be
                deleted.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The input JSON includes `headers`, which lists the Group Census Member fields, and the list of members that must be deleted. Id field is the required field for both headers and members.

```
{
    "headers": [
        {
            "type": "STRING",
            "label": "Id",
            "fieldId": "",
            "name": "Id"
        }
    ],
    "members": [
        {
            "Id": "12345678"
        },
        {
            "Id": "12345679"
        },
        {
            "Id": "12345677"
        }
}
```

## Output JSON

The service does not return an output JSON.