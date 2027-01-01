---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e491165dd2c79c4385924dfcddb16dbff473eb4c2cdaf03c1ade50aa9fa12e95
title: Get Interest Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_interest_attributes_664285.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_interest_attributes_664285.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d23b92dbf6acb6fa3afea6d722f4046ffd778466ba659449797359f3eda6a572
description: Get uniquely tagged target objects, such as an account or a contact, for another object, such as a content document or product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Interest Attributes

Get uniquely tagged target objects, such as an account or a contact, for another object, such as a content document or product.

```
GET /v1/segment/interests/{object type}?ID={ID1},{ID2},{ID3}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20969e75">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20969e81">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20969e87">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20969e93">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e75 ">
            <p style="margin-bottom:0;">ObjectType</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e81 ">
            <p style="margin-bottom:0;">Object type</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e93 ">
            <p style="margin-bottom:0;">
              <code>Account</code>,
              <code>Contact</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e75 ">
            <p style="margin-bottom:0;">ID</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e81 ">
            <p style="margin-bottom:0;">Target objects IDs</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e87 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e93 ">
            <p style="margin-bottom:0;">
              <code>objectId</code>
            </p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20969e185">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20969e191">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e185 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d20969e191 ">
            <p style="margin-bottom:0;">GET
              services/apexrest/{namespace}/v1/segment/interests/{object
              type}?ID={ID1},{ID2},{ID3}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/segment/interests/Contact?ID=0681a000000D8fPAAS
```

**Example Result**

```
{
   "0681a000000D8fPAAS": {
      "segments": [{
         "UIType": "On-Off",
         "SegmentValue": null,
         "SegmentData": null,
         "SegmentCode": "ATTRIBUTE-293",
         "RemovedStory": null,
         "RemovedFlag": null,
         "RemovedDate": null,
         "Name": "Litigation",
         "LockedFlg": false,
         "DispSequence": 45,
         "Color": null,
         "CategoryName": "Noted Concerns",
         "CategoryCode": "NC",
         "AddedStory": null,
         "AddedDate": null,
         "ActionCode": null
      },{
         "UIType": "3-state",
         "SegmentValue": null,
         "SegmentData": null,
         "SegmentCode": "ATTRIBUTE-334",
         "RemovedStory": null,
         "RemovedFlag": null,
         "RemovedDate": null,
         "Name": "Commercial Liability",
         "LockedFlg": false,
         "DispSequence": 30,
         "Color": null,
         "CategoryName": "Service Lines",
         "CategoryCode": "SL",
         "AddedStory": null,
         "AddedDate": null,
         "ActionCode": null
      }],
      "interestId": [
         "0031a000001trrjAAA",
         "0031a000001trroAAA",
         "0031a000001trwtAAA",
         "0031a000001trs3AAA",
         "0031a000001trrpAAA",
         "0031a000001trscAAA",
         "0031a000001trrRAAQ",
         "0031a000002X7pqAAC"
      ],
      "id": "0681a000000D8fPAAS"
   }
}
```