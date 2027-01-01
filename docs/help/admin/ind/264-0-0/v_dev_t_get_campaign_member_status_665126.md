---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c71e5f88ba948ce1fea4ac7eae7e1b0223dee02eac11056627f1eefab4f58294
title: Get Campaign Member Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_campaign_member_status_665126.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_member_status_665126.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8dd6398c8f715f89785443288bd68af821ce7254f93b8ed7097ca2fab881dd2
description: Get the list of campaign member status values.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Campaign Member Status

Get the list of campaign member status values.

```
GET /v2/campaigns/{campaignId}/memberstatusvalues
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96816e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96816e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96816e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96816e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d96816e79 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96816e85 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d96816e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d96816e97 ">
            <p style="margin-bottom:0;">701o0000000S1AH</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96816e152">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96816e158">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d96816e152 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d96816e158 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v2/campaigns/{<samp class="parmname">campaignId</samp>}/memberstatusvalues</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET
/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000S1AH/memberstatusvalues
```

**Example result**

```
{
   "result": {
      "records": [{
         "IsDefault": {
            "actions": {},
            "dataType": "BOOLEAN",
            "editable": true,
            "fieldName": "IsDefault",
            "hidden": null,
            "label": "Is Default",
            "messages": [],
            "value": true
         },
         "SortOrder": {
            "actions": {},
            "dataType": "INTEGER",
            "editable": true,
            "fieldName": "SortOrder",
            "hidden": null,
            "label": "Sort Order",
            "messages": [],
            "value": 34
         },
         "HasResponded": {
            "actions": {},
            "dataType": "BOOLEAN",
            "editable": true,
            "fieldName": "HasResponded",
            "hidden": null,
            "label": "Responded",
            "messages": [],
            "value": false
         },
         "Label": {
            "actions": {},
            "dataType": "STRING",
            "editable": false,
            "fieldName": "Label",
            "hidden": null,
            "label": "Label",
            "messages": [],
            "value": "Sent"
         },
         "Id": {
            "actions": {},
            "dataType": "ID",
            "editable": false,
            "fieldName": "Id",
            "hidden": null,
            "label": "Campaign Member Status ID",
            "messages": [],
            "value": "01Yo00000018TGSEA2"
         },
         "displaySequence": -1,
         "messages": []
},{
.
.
.
}]
"messages": [],
"totalSize": 4
}
}
```