---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c982131f1e98217a707358eba202b7074539b7c42ccaf295c541fdbfbf00333d
title: Get Campaign Member Stats
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_campaign_member_stats_665054.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_member_stats_665054.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 030791fc53e9040615869c24268c6abbb5532b706da8b681c6ed7176b49c0c2c
description: Get campaign detail information and optional member statistics, such as member counts distribution by member status.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Campaign Member Stats

Get campaign detail information and optional member statistics, such as member counts distribution by member status.

```
GET /v2/campaigns/{campaignId}?include=memberStats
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106511e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106511e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106511e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106511e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e79 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e85 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e97 ">
            <p style="margin-bottom:0;">701o0000000S1AH</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e79 ">
            <p style="margin-bottom:0;">include</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e85 ">
            <p style="margin-bottom:0;">Campaign properties</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e91 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e97 ">
            <p style="margin-bottom:0;">memberStats</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106511e179">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106511e185">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e179 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d106511e185 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v2/campaigns/{<samp class="parmname">campaignId</samp>}?include=memberStats</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET
/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000S1AH?include=memberStats
```

**Example result**

```
{
   "result": {
      "records": [{
         "memberStats": {
            "records": [{
               "value": 1,
               "label": "Responded",
               "displaySequence": -1,
               "messages": []
            },{
               "value": 11,
               "label": "Sent",
               "displaySequence": -1,
                "messages": []
            }],
            "messages": [],
            "totalSize": 12
         },
         "vlocity_cmt__MassEmailContent__c": "Test Content new",
         "vlocity_cmt__MassEmailSubject__c": "Test Subj new",
         "CampaignName": "Test Campaigns 4",
         "campaignId": "701o0000000S1AHAA0",
         "displaySequence": -1,
         "messages": []
      }],
      "messages": [],
      "totalSize": 1
   }
}
```