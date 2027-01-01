---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 266ce08b764e65b7366d4f0ee07dc3add55135e6c4ed50ef3e934425227ca022
title: Get Next Stories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_next_stories_665516.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_next_stories_665516.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0038cf31d943d0ce68a8dfb71f3005293b6fae8b41c91c3941ed975e937479d
description: Get the next page or list of stories for a Contact, Account, or any top-level object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Next Stories

Get the next page or list of stories for a Contact, Account, or any top-level object.

```
GET /v1/story/{object ID}?lastActivityDate={Unix time}&lastObjId={ID}
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88989e75">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88989e81">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88989e87">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88989e93">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e75 ">
            <p style="margin-bottom:0;">objectId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e81 ">
            <p style="margin-bottom:0;">The parent object ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e93 ">
            <p>003o0000002z4uU</p>
            <p style="margin-bottom:0;">(Contact ID)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e75 ">
            <p style="margin-bottom:0;">lastObjId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e81 ">
            <p style="margin-bottom:0;">The last viewed record ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e87 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e93 ">
            <p>00Uo0000000zhSQEAY</p>
            <p style="margin-bottom:0;">(Event ID)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e75 ">
            <p style="margin-bottom:0;">lastActivityDate</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e81 ">
            <p style="margin-bottom:0;">The last viewed record activity date, in UNIX
              date/time format.</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e87 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e93 ">
            <p style="margin-bottom:0;">1404756000</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88989e209">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88989e215">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e209 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d88989e215 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v1/story/{object
              ID}?lastActivityDate={Unix
              time}&amp;lastObjId={ID}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/story/003o0000002z4uU?lastActivityDate=1404756000&lastObjId=00Uo0000000zhSQEAY
```

**Example Response**

```
{
   "title": "4567890",
   "summaryLabelMap": {
      "Title": "Claim Number",
      "Title_Highlight": "Loss Type",
      "Subtitle": "Loss Cause"
   },
   "subtitle": "Glass Claim",
   "ownerValueMap": {
      "Title": "Software Engineer",
      "Photo": "https://c.na17.content.force.com/profilephoto/729o0000000TaVf/T",
      "Owner": "rm2 Lu"
   },
   "owner": "005o0000000TTwXAAW",
   "objType": "Claim",
   "monthNameLastActivityDate": "November 3, 2014",
   "modified": "Last Modified By rm2 Lu on 2014-11-05 01:30:55",
   "longLastActivityDate": "1415001600",
   "LastActivityDate": "2014-11-03T08:00:00.000Z",
   "indicators": {},
   "imageRef": "/resource/1415234134000/Claim",
   "Id": "a11o0000001962rAAA",
   "highlight": "Auto",
   "formatedLastActivityDate": "11/3/2014",
   "filterDummy": "All",
   "detailValueMap": {},
   "detailFieldList": [],
   "activityType": null
}
```

Other results:

- When the `objId` is null, return the 400 status code.
- When `objId` is not a valid ID, return the 500 status code.
- If the Custom Setting Story List Object Configuration is not setup correctly, return the 500 status code.