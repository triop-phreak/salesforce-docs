---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f39cb2a30eeee85248bb11bb841b5c80dea28035930e303002dc6a75c041328a
title: Create Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_create_campaign_664534.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_create_campaign_664534.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 022e168c40ce3dcea98edeb548087a463364eaf06b271a149f50f91732ac396e
description: Create a campaign. Create a custom campaign member status. Return campaign members with default status and a campaign content document, if provided. The primary content document is also stamped at the campaign level.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Campaign

Create a campaign. Create a custom campaign member status. Return campaign members with default status and a campaign content document, if provided. The primary content document is also stamped at the campaign level.

```
POST /v1/campaign/
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Parameters**

None

**Resource information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202373e83">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202373e89">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d202373e83 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d202373e89 ">
            <p style="margin-bottom:0;">services/apexrest/{namespace}/v1/campaign</p>
          </td>

        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
POST  
services/apexrest/vlocity_cmt/v1/campaign
{
   "campName": "Test Rest API in Workbench1",
   "customStatus": [{
      "statusLabel": "New",
      "isDefault": true,
      "hasResponded": false
   },{
      "statusLabel": "Call Completed",
      "isDefault": false,
      "hasResponded": false
   }],
   "contactIds": [
      "003o00000069JvI",
      "003o00000069JvQ"
   ],
   "contentId": "068o00000011cbDAAQ"
}
```

**EXAMPLE RESULT**

```
{
   "CampaignId" : "701o0000000Zd3ZAAS"
}
```