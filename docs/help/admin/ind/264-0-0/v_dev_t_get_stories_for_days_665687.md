---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 836f0361b2b060a200f58ed26b39a87ac446d4a91edd4906f615cdfe2219c5c0
title: Get Stories for Days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_stories_for_days_665687.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_stories_for_days_665687.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6092c57e1ab5305b66d06320c8fcda01c067a52a851557e6c6e8eaa3c43f8c9
description: Get a list of stories for a user or an Account, Contact, or any top-level object. If days is a negative number, such as -7, get the stories between Today-7 and Today—past stories.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Stories for Days

Get a list of stories for a user or an Account, Contact, or any top-level object. If `days` is a negative number, such as -7, get the stories between Today-7 and Today—past stories.

```
GET /v1/story/{object ID}?days={days}
```

If `days` is a positive number, such as 7, get the stories between Today and Today+7—future stories.

You can also use the `days` parameter with other optional parameters, such as `storyType`.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225841e94">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225841e100">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225841e106">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225841e112">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e94 ">
            <p style="margin-bottom:0;">objectId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e100 ">
            <p style="margin-bottom:0;">The parent object ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e106 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e112 ">
            <p>003o0000002z4uU</p>
            <p style="margin-bottom:0;">(the
              ID of a contact, account, or user)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e94 ">
            <p style="margin-bottom:0;">days</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e100 ">
            <p style="margin-bottom:0;">The number of days offset from today</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e106 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e112 ">
            <p style="margin-bottom:0;">
              <code>-7</code>, <code>7</code>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225841e203">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d225841e209">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e203 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d225841e209 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v1/story/{object
              ID}?days=7</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET
/services/apexrest/vlocity_cmt/v1/story/003o0000005Rjgp?days=7
```

**Example result**

```
"Stories":[{
   "title":"4567890",
   "summaryLabelMap":{
      "Title":"Claim Number",
      "Title_Highlight":"Loss Type",
      "Subtitle":"Loss Cause"
   },
   "subtitle":"Glass Claim",
   "ownerValueMap":{
      "Title":"Software Engineer",
      "Photo":"https://c.na17.content.force.com/profilephoto/729o0000000TaVf/T",
      "Owner":"rm2 Lu"
   },
   "owner":"005o0000000TTwXAAW",
   "objType":"Claim",
   "monthNameLastActivityDate":"November 3, 2019",
   "modified":"Last Modified By rm2 Lu on 2019-11-05 01:30:55",
   "longLastActivityDate":"1415001600",
   "LastActivityDate":"2019-11-03T08:00:00.000Z",
   "indicators":{},
   "imageRef":"/resource/1415234134000/Claim",
   "Id":"a11o0000001962rAAA",
   "highlight":"Auto",
   "formatedLastActivityDate":"11/3/2019",
   "filterDummy":"All",
   "detailValueMap":{},
   "detailFieldList":[],
   "activityType":null
}
```

Other results:

- Return 400 status code when object ID is null.
- Return 500 status code when object ID is not a valid ID.
- Returns 500 status code if the Custom Setting Story List Object Configuration is not set up correctly.