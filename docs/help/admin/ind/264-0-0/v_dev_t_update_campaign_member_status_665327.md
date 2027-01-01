---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afca2ee15b18cdf8626678aeefe6384651eb8b8e71df94920b38425b3e7c605a
title: Update Campaign Member Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_update_campaign_member_status_665327.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_member_status_665327.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f7452757c5f28387ac8aff9dbf2eb645dc067608ee5c8e061b11c89030fe0b8
description: Add or modify a list of campaign member status values.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Campaign Member Status

Add or modify a list of campaign member status values.

```
PUT campaigns/{campaign ID}/memberstatusvalues
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129644e69">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129644e75">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129644e81">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129644e87">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d129644e69 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d129644e75 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d129644e81 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d129644e87 ">
            <p style="margin-bottom:0;">701o0000000tauL</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129644e143">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129644e149">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d129644e143 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d129644e149 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v2/campaigns/{campaign
              ID}/memberstatusvalues</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
PUT 
/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000tauL/memberstatusvalues
{
   "customStatus": [{
      "statusLabel": "New",
      "isDefault": true,
      "hasResponded": false
   },{
      "statusLabel": "Call Completed",
      "isDefault": false,
      "hasResponded": false
   },{
      "statusLabel": "Responded",
      "isDefault": false,
      "hasResponded": false
   }]
}
```

**Example result**

```
{
   "result": {
      "messages": [{
         "actions": {},
         "code": "CampaignMemberStatus_200",
         "message": "2 customMemberStatus inserted successfully.",
         "messageId": null,
         "severity": "INFO"
      }, {
         "actions": {},
         "code": "CampaignMemberStatus_200",
         "message": "1 customMemberStatus updated successfully.",
         "messageId": null,
         "severity": "INFO"
      }, {
         "actions": {},
         "code": "CampaignMemberStatus_200",
         "message": "CampaignMemberStatus Sent is deleted successfully.",
         "messageId": null,
         "severity": "INFO"
      }],
      "totalSize": 4
   }
}
```