---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4da5d3baa78853b7f62f727c39a3245f1c91d24a099c6e59ab7bee4b91ce1a4
title: InsCensusServiceStd:deleteMembers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__deletemembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletemembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e065dc0d8927275577bd3f2c75a10c22e7047626c2a7c191c0bbd11f49dc9cb
description: Use this service to delete the group census members.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:deleteMembers

Use this service to delete the group census members.

Class: ​`InsCensusServiceStd​​`

Method: `deleteMembers`

## How It Works

The service uses `censusMemberIds` as the input parameter to retrieve the list of `GroupCensusMember` records and delete these records from the given census Id. It first deletes all the dependent members and then deletes the primary members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Primary members with dependents are not deleted.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360596e68">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d360596e74">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d360596e68 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d360596e74 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">List of <code>GroupCensusMember</code> record Ids which must be deleted.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the sample input JSON:

IDs of `GroupCensusMember` records

```json
{      
    "censusMemberIds": [
        "0r6RO0000000430YAA",
        "0r6RO000000042vYAA"
    ]
}
```

Ids of `Contact` records

```json
{    
    "accountIds": [
        "003RO000002yi8iYAA",
        "003RO000002yi8dYAA"
    ]
}
```

## Output JSON

The service doesn't returns an output JSON. It deletes the group census member records as per the specified input.