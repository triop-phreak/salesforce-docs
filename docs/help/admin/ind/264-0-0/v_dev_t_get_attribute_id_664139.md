---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b732b9e0c9aa1191bfbbe86b343aab91ce70060e18627084818c4ea2ca9bdba
title: Get Attribute ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_attribute_id_664139.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_attribute_id_664139.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb379f2d3e74bf5c72f136b421d6f7f0d2dc12caadd6f63c7dfac518d13062c3
description: Get the attribute assignment for the given ID where the ID could be an Account or a Contact ID.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Attribute ID

Get the attribute assignment for the given ID where the ID could be an Account or a Contact ID.

```
GET /v1/segment/assignment/{ID}
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Version**

v1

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93317e85">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93317e91">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93317e97">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93317e103">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d93317e85 ">
            <p style="margin-bottom:0;">ID</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d93317e91 ">
            <p style="margin-bottom:0;">Contact ID or Account ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d93317e97 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d93317e103 ">
            <p style="margin-bottom:0;">ATTRIBUTE-255</p>
          </td>

        </tr>
      </tbody>
    </table>

**Resource information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93317e158">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93317e164">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d93317e158 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d93317e164 ">
            <p style="margin-bottom:0;">services/apexrest/{namespace}/v1/segment/assignment/{ID}</p>
          </td>

        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
GET 
services/apexrest/vlocity_cmt/v1/segment/assignment/ATTRIBUTE-255
```

**EXAMPLE RESULT**

```
[{
   "UIType": "On-Off",
   "SegmentValue": null,
   "SegmentData": null,
   "SegmentCode": null,
   "RemovedStory": null,
   "RemovedFlag": null,
   "RemovedDate": null,
   "Name": "Interests",
   "LockedFlg": false,
   "DispSequence": 1,
   "Color": null,
   "ChildSegmentElements": [{
      "UIType": "On-Off",
      "SegmentValue": null,
      "SegmentData": null,
      "SegmentCode": "ATTRIBUTE-017",
      "RemovedStory": null,
      "RemovedFlag": null,
      "RemovedDate": null,
      "Name": "Basketball",
      "LockedFlg": false,
      "DispSequence": 1,
      "Color": null,
      "ChildSegmentElements": null,
      "CategoryName": "Interests",
      "CategoryCode": "INT",
      "Assigned": true,
      "AddedStory": null,
      "AddedDate": "2015-08-10T21:18:57.000Z",
      "ActionCode": null
   }],
   "CategoryName": "Interests",
   "CategoryCode": "INT",
   "Assigned": null,
   "AddedStory": null,
   "AddedDate": null,
   "ActionCode": null
},{
   "UIType": "3-state",
   "SegmentValue": null,
   "SegmentData": null,
   "SegmentCode": null,
   "RemovedStory": null,
   "RemovedFlag": null,
   "RemovedDate": null,
   "Name": "Service Lines",
   "LockedFlg": false,
   "DispSequence": 3,
   "Color": null,
   "ChildSegmentElements": null,
      "CategoryName": "Service Lines",
      "CategoryCode": "SL",
      "Assigned": null,
      "AddedStory": null,
      "AddedDate": null,
      "ActionCode": null
},{
   "UIType": "TextComment",
   "SegmentValue": null,
   "SegmentData": null,
   "SegmentCode": null,
   "RemovedStory": null,
   "RemovedFlag": null,
   "RemovedDate": null,
   "Name": "Family",
   "LockedFlg": false,
   "DispSequence": 2,
   "Color": null,
   "ChildSegmentElements": [{
      "UIType": "TextComment",
      "SegmentValue": "35",
      "SegmentData": null,
      "SegmentCode": "ATTRIBUTE-116",
      "RemovedStory": null,
      "RemovedFlag": null,
      "RemovedDate": null,
      "Name": "Wife",
      "LockedFlg": false,
      "DispSequence": 2,
      "Color": null,
      "ChildSegmentElements": null,
      "CategoryName": "Family",
      "CategoryCode": "FAM",
      "Assigned": true,
      "AddedStory": null,
      "AddedDate": "2015-08-10T21:19:04.000Z",
      "ActionCode": null
   }],
   "CategoryName": "Family",
   "CategoryCode": "FAM",
   "Assigned": null,
   "AddedStory": null,
   "AddedDate": null,
   "ActionCode": null
}]
```