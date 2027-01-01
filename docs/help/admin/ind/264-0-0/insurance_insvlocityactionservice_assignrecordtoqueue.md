---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd0b23d3789d6cb28413a45c26fbf8e01599be427c04098c52737b8f05fed20c
title: InsVlocityActionService:assignRecordToQueue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insvlocityactionservice_assignrecordtoqueue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insvlocityactionservice_assignrecordtoqueue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b8ad9256090a855119d112d5412a659ee84cb0a8455bc6bdfacb690afbfc945
description: Use this service to assign a record to a specified Salesforce queue.
products:
  - Insurance
release: "264"
---
# InsVlocityActionService:assignRecordToQueue

Use this service to assign a record to a specified Salesforce queue.

Class: `InsVlocityActionService`

Method: `assignRecordToQueue`

## How It Works

1. Takes the Id of a record and retrieves that record.
2. Using the queue name from `invokeMethodInput`, the service searches for an instance of User Group (type=`Queue`).
3. The retrieved queue is assigned as the owner of the record (`OwnerId` field value = `Salesforce queue`).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If the Salesforce queue is configured to receive email notifications, Salesforce sends the emails to the members of the queue.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110014e99">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110014e105">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d110014e99 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110014e105 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the record for any object
                type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d110014e99 ">
              <p style="margin-bottom:0;">
                <code>invokeMethodInput</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110014e105 ">
              <p>The <code>InvokeMethodInput__c</code> value set in the Vlocity
                Action instance is passed on at runtime during the execution of the
                Vlocity State Model.</p>
              <p>The value must be in JSON format, with a
                single key-value pair. Set the key as 'queueName'. The value must be set
                with the name of the Salesforce
                queue.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{'queueName': 'Application Reviewers'}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here is the format for the input JSON:

```
{ 
   "Id": <Application__c Id>,
   "invokeMethodInput": {"queueName": <name of user queue>}
}
```

And here's a real-life example:

```
{ 
   "Id": "a046g00000FGItyAAH",
   "invokeMethodInput": {"queueName": "Application Reviewers"}
}
```