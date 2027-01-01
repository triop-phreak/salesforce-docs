---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2cddfc7d15311583fba3a594140c410df6e238f82689cdf4d8d66d37a0a398f
title: Update Campaign Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_update_campaign_member_665252.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_member_665252.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3291ad55b1a5477a5148418186291e9e6aff0b15dbef2527df44dd3f4f6d064e
description: Update the campaign member status or targetCallDate.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Campaign Member

Update the campaign member status or targetCallDate.

```
PUT /v2/campaigns/{ID}/members/{memberID}
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)

**Version**

v2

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75849e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75849e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75849e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75849e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e79 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e85 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e97 ">
            <p style="margin-bottom:0;">701o0000000NnW8</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e79 ">
            <p style="margin-bottom:0;">memberId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e85 ">
            <p style="margin-bottom:0;">Campaign member ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e97 ">
            <p style="margin-bottom:0;">00vo000000K7pBs</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75849e179">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75849e185">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e179 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d75849e185 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v2/campaigns/{<samp class="parmname">campaignId</samp>}/members/{<samp class="parmname">memberId</samp>}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
PUT
/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8/members/00vo000000K7pBs
{
   "memberStatus":"Sent",
   "targetCallDate":"2016-09-28 16:59:41"
}
```

**Example result**

If member status is changed, the result is the new distribution of member counts by status. If the member status has not changed, the result is the member record with the newest target call date.

```
{
   "result": {
      "records": [{
         "value": 11,
         "label": "Call Completed",
         "displaySequence": -1,
         "messages": []
      },{
         "value": 9,
         "label": "New",
         "displaySequence": -1,
         "messages": []
      },{
         "value": 2,
         "label": "Responded",
         "displaySequence": -1,
         "messages": []
      },{
         "value": 1,
         "label": "TestChanged",
         "displaySequence": -1,
         "messages": []
      }],
      "messages": [],
      "totalSize": 23
   }
}
```