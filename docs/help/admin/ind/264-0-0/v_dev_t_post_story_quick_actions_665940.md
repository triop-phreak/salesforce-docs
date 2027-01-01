---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4266f41ca4a316c5ba0276e59c5b46b61483aafa267837a6b68144be2d76a950
title: Post Story Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_post_story_quick_actions_665940.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_post_story_quick_actions_665940.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f6916bb81c07773a03bf235a27800be4367a2a8ba80a9eb61b58df50a773f66
description: Create a story object for a parent object ID.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post Story Quick Actions

Create a story object for a parent object ID.

```
POST /v1/storyquickactions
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134761e85">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134761e91">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134761e97">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134761e103">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d134761e85 ">
            <p style="margin-bottom:0;">request body</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134761e91 ">
            <p style="margin-bottom:0;">Fields and field values, object name</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d134761e97 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d134761e103 ">
            <p>{</p>
            <p>"storyId":"00v41000000IzUW",</p>
            <p>"attMap":{"Title":"NoteTitle23","Body":"TestNote23","IsPrivate":false},</p>
            <p>"fieldNameTypeMap":{</p>
            <p>"Body":"TEXTAREA",</p>
            <p>"IsPrivate":"BOOLEAN",</p>
            <p>"Title":"STRING"</p>
            <p>},</p>
            <p>"objName":"Note"</p>
            <p style="margin-bottom:0;">}</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134761e186">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134761e192">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d134761e186 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d134761e192 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v1/storyquickactions</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
POST
/services/apexrest/daily/v1/storyquickactions
{
   "storyId":"00v41000000IzUW",
   "attMap":{
      "Title":"NoteTitle23"
      "Body":"TestNote23"
      "IsPrivate":false
   },
   "fieldNameTypeMap":{
      "Body":"TEXTAREA",
      "IsPrivate":"BOOLEAN",
      "Title":"STRING"
   },
   "objName":"Note"
}
{
   "storyId":"00v41000000IzUW",
   "attMap":{
      "Description":"TestTask",
      "Type":"Call",
      "Priority":"High",
      "Status":"In Progress",
      "ActivityDate":"2016-08-01"
   },
   "fieldNameTypeMap":     
      {"Description":"TEXTAREA",
      "Type":"PICKLIST",
      "Priority":"PICKLIST",
      "Status":"PICKLIST",
      "ActivityDate":"DATE",
      "Subject":"COMBOBOX"
   },
   "objName":"Task"
}
{
   "storyId":"00v41000000IzUW",
   "attMap":{
      "StartDateTime":"2016-08-01 23:09:10",
      "DurationInMinutes":60,
      "EventStatus__c":"Completed",
      "Location":"San Mateo"},
      "fieldNameTypeMap":{
      "StartDateTime":"DATETIME",
      "DurationInMinutes":"INTEGER",
      "EventStatus__c":"PICKLIST",
      "Location":"STRING",
      "Subject":"COMBOBOX"},
      "objName":"Event"
}
```

**Example result**

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

```
"00T1500001yieR8EAI"   
```

newly created story ID