---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60b379e32b1ade8ed01bf06cce4d394e5256ce7ed8998bcd8b0fc9eaba37eb4f
title: InsCensusServiceStd:deleteMembersWithPlans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd__deletememberswithplans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletememberswithplans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a732504f4b73e1939780afac2b2f4cadc3a8271e1752784c9f2757760ce88998
description: Use this service to delete the group census members and the associated plans.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd:deleteMembersWithPlans

Use this service to delete the group census members and the associated plans.

Class: ​`InsCensusServiceStd​​`

Method: `deleteMembersWithPlans`

## How It Works

The service does the following:

1. The service uses `censusMemberIds` as the input parameter to retrieve the list of `GroupCensusMember` records.
2. Retrieves associated plans from the `GroupCensusMemberPlan`.
3. The service first deletes the plans associated with the members. Then it deletes the dependent members, followed by the deletion of primary members.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Primary members with dependents and plans are not deleted.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202206e95">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202206e101">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d202206e95 ">
              <p style="margin-bottom:0;">
                <code>censusMemberIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d202206e101 ">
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