---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33bc449b2cb39472765da83fec02d646544b665bf62ed72f946baf07324cc7a5
title: Get Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_campaign_664573.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_664573.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7776c57b96ebddb1fd21a8623c8808ff4c06a3450fa56d270bf4e132caaf6a09
description: Given the content document and the owner, return a list of campaign IDs and campaign names that already have content documents attached.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Campaign

Given the content document and the owner, return a list of campaign IDs and campaign names that already have content documents attached.

```
GET /v1/campaign/campaigns?contentId={content_ID}&ownerId={owner_ID}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361237e75">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361237e81">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361237e87">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361237e93">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e75 ">
            <p style="margin-bottom:0;">contentId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e81 ">
            <p style="margin-bottom:0;">Content version ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e93 ">
            <p style="margin-bottom:0;">068o00000011kkrAAA</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e75 ">
            <p style="margin-bottom:0;">ownerId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e81 ">
            <p style="margin-bottom:0;">Owner ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e93 ">
            <p style="margin-bottom:0;">005o0000000wA9zAAE</p>
          </td>

        </tr>
      </tbody>
    </table>

**Resource information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361237e176">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361237e182">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e176 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d361237e182 ">
            <p style="margin-bottom:0;">services/apexrest/{namespace}/v1/campaign/campaigns/contentId={content_ID}&amp;ownerId={owner_ID}</p>
          </td>

        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
GET  
/services/apexrest/vlocity_cmt/v1/campaign/campaigns?contentId=068o00000011kkrAAA&ownerId=005o0000000wA9zAAE
```

**EXAMPLE RESULT**

```
701o0000000ZYwkAAG: Test Rest API in Workbench1
```