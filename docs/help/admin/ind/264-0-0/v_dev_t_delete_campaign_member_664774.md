---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af4280d97cc073d2f747d32bc5eccdec3e942d08758cedabb38ce52e76c5bfad
title: Delete Campaign Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_delete_campaign_member_664774.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_delete_campaign_member_664774.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d94f1b2c2a7625123774f257e7cf6b1a4335cab589bb30f2b1c19762e39f3f8
description: Remove the member specified by the member ID from the campaign.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Delete Campaign Member

Remove the member specified by the member ID from the campaign.

```
DELETE campaigns/{campaign ID}/members/{member ID}
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)

**Parameters**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297983e69">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297983e75">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297983e81">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297983e87">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e69 ">
            <p style="margin-bottom:0;">campaignID</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e75 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e81 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e87 ">
            <p style="margin-bottom:0;">701o0000000NnW8</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e69 ">
            <p style="margin-bottom:0;">memberId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e75 ">
            <p style="margin-bottom:0;">ID of the campaign member to remove</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e81 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e87 ">
            <p style="margin-bottom:0;">00vo000000PWjEWAA1</p>
          </td>

        </tr>
      </tbody>
    </table>

**Resource Information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297983e170">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d297983e176">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e170 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d297983e176 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v2/campaigns/{campaign
              ID}/members/{member
              ID}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
DELETE
/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8/members/00vo000000PWjEW
```

**Example result**

```
{
   "result": {
      "records": [{
         "deleted": true,
         "campaignMemberId": "00vo000000PWjEWAA1",
         "displaySequence": -1,
         "messages": []
      }],
      "messages": [],
      "totalSize": 1
   }
}
```