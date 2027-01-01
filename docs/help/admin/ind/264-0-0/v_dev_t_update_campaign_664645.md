---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09e883ad68f9e3d1d5fd338f1f9fa1dcec01f39c7c6fd5480635b3d83021d993
title: Update Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_update_campaign_664645.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_664645.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e3465370c416708ce37a7a9053146aa51b80e46e3cd33d40a92c84d09cf25b1
description: Given a campaign, a user can update member status, contacts, and content documents associated with the campaign.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Campaign

Given a campaign, a user can update member status, contacts, and content documents associated with the campaign.

```
PUT /v1/campaign/{ID}
```

**Description**

The request supplies the final list of member status in the desired Order, Contacts, and content documents (with primary as specified) at the end of the update.

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Version**

v1

**parameters**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122629e94">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122629e100">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122629e106">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122629e112">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d122629e94 ">
            <p style="margin-bottom:0;">ID</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122629e100 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d122629e106 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d122629e112 ">
            <p style="margin-bottom:0;">701o0000000Za81</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122629e167">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122629e173">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d122629e167 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d122629e173 ">
            <p style="margin-bottom:0;">services/apexrest/{<samp class="parmname">namespace</samp>}/v1/campaign/{<samp class="parmname">ID</samp>}</p>
          </td>

        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
POST  
services/apexrest/vlocity_cmt/v1/campaign/701o0000000Za81
{
   "customStatus":
   [
      {"statusLabel": "New",
         "isDefault": true,
         "hasResponded": false}
      {"statusLabel": "Call Completed",
         "isDefault": false,
         "hasResponded": false},
      {"statusLabel": "Responded",
         "isDefault": false,
         "hasResponded": false}
      ],
      "contactIds":
[
         "003o00000069JvQ",
         "003o000000IP9lr",
         "003o000000IP9ls"
      ],
      "contents": {
         "068o00000011kkrAAA": true,
         "068o00000011kksAAA": false
      }
}
```