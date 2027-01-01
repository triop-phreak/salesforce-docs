---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08d17f9955e7458f669d5e505f41e433ba4edb65d142019f4856c22d5c7f0d8
title: refreshGroupMSMessage Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_refreshgroupmsmessage_method_215182.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_refreshgroupmsmessage_method_215182.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e23ece7653c31de07676274f284c21de8abbee026930d9d63418bc738dd90a
description: Regenerates all the messages of a group.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# refreshGroupMSMessage Method

Regenerates all the messages of a group.

## Class

## Input Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d337161e44">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d337161e50">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d337161e56">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d337161e44 ">
              <p style="margin-bottom:0;">groupId</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d337161e50 ">
              <p style="margin-bottom:0;">Required</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d337161e56 ">
              <p style="margin-bottom:0;">Group ID for the message that needs to be populated.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Output Parameters

This method has no return data other than error messages.

## Example Input Data

```
{"groupId": "a3W5g000000LNyxEAG"}
```

## Example Output Data

```
{"errorCode":"INVOKE-200", "error": "OK"}
```