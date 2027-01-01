---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 349ede94fc7a12c335c022bc9e0c0ee96cb5d8ae0f5ee4025bc7aa8681b20371
title: Get Story Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_story_quick_actions_665874.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_story_quick_actions_665874.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 971f4fb77422584e83863d47b10d518826ec7bb1f28943ff4c9259beff9b2832
description: The Get Story Quick Actions API gets a list of story parent object ID.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Story Quick Actions

The Get Story Quick Actions API gets a list of story parent object ID.

```
GET /v1/storyquickactions/{object ID}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66019e75">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66019e81">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66019e87">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66019e93">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d66019e75 ">
            <p style="margin-bottom:0;">objectID</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66019e81 ">
            <p style="margin-bottom:0;">The parent object ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d66019e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d66019e93 ">
            <p>003o0000002z4uU</p>
            <p style="margin-bottom:0;">(Contact ID)</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66019e152">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66019e158">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d66019e152 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d66019e158 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v1/storyquickactions/{object
              ID}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET
/services/apexrest/vlocity_cmt/v1/storyquickactions/actionlist/0031500001dhTgn
```

**Example result**

```
{
   "result": {
      "records": [{
         "uiStates": {
         },
         "nameResult": {
         },
         "messages": [
         ],
         "fields": {
            "storyObject": {
               "objType": "Event",
               "objName": "Event",
               "isNew": false,
               "isDisplay": true,
               "imageURL": null,
               "fieldValueMap": {
                  "StartDateTime": null,
                  "DurationInMinutes": null,
                  "vlocity_cmt__EventStatus__c": null,
                  "Type": null,
                  "Location": null
            },
            "fieldPickValues": {
               "vlocity_cmt__EventStatus__c": [
                  "Not Started",
                  "In Progress",
                  "Shared"
               ],
               "Type": [
                  "Email",
                  "Meeting",
                  "Other",
                  "Call"
               ],
               "Subject": [
                  "Call",
                  "Email",
                  "Meeting",
                  "Send Letter/Quote",
                  "Other"
              ]
            },
            "fieldNameTypeMap": {
               "StartDateTime": "DATETIME",
               "DurationInMinutes": "INTEGER",
               "vlocity_cmt__EventStatus__c": "PICKLIST",
               "Type": "PICKLIST",
               "Location": "STRING",
               "Subject": "COMBOBOX"
             },
            "fieldNameLabelMap": {
               "StartDateTime": "Start Date Time",
               "DurationInMinutes": "Duration",
               "vlocity_cmt__EventStatus__c": "Event Status",
               "Type": "Type",
               "Location": "Location",
               "Subject": "Subject"
            },
            "fieldList": [
               "Subject",
               "Location",
               "Type",
               "vlocity_cmt__EventStatus__c",
               "DurationInMinutes",
               "StartDateTime"
            ]
         }
      },
      "displaySequence": -1,
      "actions": {
         "saveEvent": {
            "rest": {
               "params": {
                  "objName": null,
                  "fieldNameTypeMap": null,
                  "attMap": null,
                  "storyId": "0031500001dhTgn"
               },
               "method": "POST",
               "link": "/services/apexrest/vlocity_cmt/v1/storyquickactions"
            },
            "remote": {
               "params": {
                  "fieldNameTypeMap": null,
                  "attMap": null,
                  "objName": null,
                  "storyId": "0031500001dhTgn",
                  "methodName": "createNewStory"
               }
            },
            "client": {
            "records": [
            ],
            "params": {
            }
         }
      }
   }
}, {
   "uiStates": {
   },
   "nameResult": {
   },
   "messages": [
   ],
      "fields": {
         "storyObject": {
            "objType": "Task",
            "objName": "Task",
            "isNew": false,
            "isDisplay": true,
            "imageURL": null,
            "fieldValueMap": {
               "Description": null,
               "Type": null,
               "Priority": null,
               "Status": null,
               "ActivityDate": null
         },
         "fieldPickValues": {
            "Type": [
               "Call",
               "Meeting",
               "Other"
         ],
            "Priority": [
               "High",
               "Normal",
               "Low"
         ],
         "Status": [
               "Not Started",
               "In Progress",
               "Completed",
               "Waiting on someone else",
               "Deferred"
         ],
         "Subject": [
               "Call",
               "Send Letter",
               "Send Quote",
               "Other"
         ]
      },
      "fieldNameTypeMap": {
         "Description": "TEXTAREA",
         "Type": "PICKLIST",
         "Priority": "PICKLIST",
         "Status": "PICKLIST",
         "ActivityDate": "DATE",
         "Subject": "COMBOBOX"
      },
      "fieldNameLabelMap": {
         "Description": "Description",
         "Type": "Type",
         "Priority": "Priority",
         "Status": "Status",
         "ActivityDate": "Due Date Only",
         "Subject": "Subject"
      },
      "fieldList": [
      "Subject",
      "ActivityDate",
      "Status",
      "Priority",
      "Type",
      "Description"
      ]
   }
},
   "displaySequence": -1,
   "actions": {
      "saveTask": {
         "rest": {
            "params": {
               "objName": null,
               "fieldNameTypeMap": null,
               "attMap": null,
               "storyId": "0031500001dhTgn"
            },
            "method": "POST",
            "link": "/services/apexrest/vlocity_cmt/v1/storyquickactions"
          },
         "remote": {
            "params": {
               "fieldNameTypeMap": null,
               "attMap": null,
               "objName": null,
               "storyId": "0031500001dhTgn",
               "methodName": "createNewStory"
            }
         },
         "client": {
            "records": [
            ],
            "params": {
            }
         }
      }
   }
}, {
   "uiStates": {
   },
   "nameResult": {
   },
   "messages": [
   ],
      "fields": {
      "storyObject": {
         "objType": "Note",
         "objName": "Note",
         "isNew": false,
         "isDisplay": true,
         "imageURL": null,
         "fieldValueMap": {
            "IsPrivate": false,
            "Body": null,
            "Title": null
         },
         "fieldPickValues": {
         },
         "fieldNameTypeMap": {
            "Body": "TEXTAREA",
            "IsPrivate": "BOOLEAN",
            "Title": "STRING"
         },
         "fieldNameLabelMap": {
            "Body": "Body",
            "IsPrivate": "Private",
            "Title": "Title"
         },
            "fieldList": [
            "Title",
            "IsPrivate",
            "Body"
         ]
      }
   },
"displaySequence": -1,
   "actions": {
      "saveNote": {
         "rest": {
            "params": {
               "objName": null,
               "fieldNameTypeMap": null,
               "attMap": null,
               "storyId": "0031500001dhTgn"
            },
            "method": "POST",
            "link": "/services/apexrest/vlocity_cmt/v1/storyquickactions"
         },
         "remote": {
            "params": {
               "fieldNameTypeMap": null,
               "attMap": null,
               "objName": null,
               "storyId": "0031500001dhTgn",
               "methodName": "createNewStory"
               }
            },
            "client": {
               "records": [
               ],
               "params": {
               }
            }
         }
      }
   }]
}
```