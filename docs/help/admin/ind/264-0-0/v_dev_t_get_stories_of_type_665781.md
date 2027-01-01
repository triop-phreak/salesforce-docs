---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8c34525bdfc121c1839a44f3e17c995979974db3d783aa18b026bafba883071
title: Get Stories of Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_stories_of_type_665781.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_stories_of_type_665781.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd57a3366f270d2b5e0fea4bbe451b56da0953dc2fc82d7ccc29b1af41d5bc80
description: Get a list of stories for a specified story object associated with a Contact, an Account, or any parent object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Stories of Type

Get a list of stories for a specified story object associated with a Contact, an Account, or any parent object.

```
GET /v1/story/{object ID}?storyType={object name}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198145e75">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198145e81">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198145e87">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198145e93">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e75 ">
            <p style="margin-bottom:0;">objectId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e81 ">
            <p style="margin-bottom:0;">The parent object ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e93 ">
            <p>
              <code>003o0000002z4uU</code>
            </p>
            <p style="margin-bottom:0;">(Contact ID)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e75 ">
            <p style="margin-bottom:0;">objectType</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e81 ">
            <p style="margin-bottom:0;">The object API name</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e87 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e93 ">
            <p style="margin-bottom:0;">
              <code>Event</code>, <code>Task</code>,
              <code>Opportunity</code>, <code>Campaign</code>, <code>Case</code>,
              <code>Note</code>, <code>InsuranceClaim__c</code>,
              <code>Policy__c</code>
            </p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198145e207">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198145e213">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e207 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d198145e213 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v1/story/{object
              ID}?storyType={object
              name}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/story/003o0000005Rjgp?storyType=vlocity_ins_d__InsuranceClaim__c
```

**Example Result**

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
- If the Custom Setting (Story List Object Configuration) is not setup correctly, return the 500 status code.