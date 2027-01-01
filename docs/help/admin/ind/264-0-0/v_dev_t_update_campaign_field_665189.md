---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be362fd94adcf9af2c4189b041e86b76248d5cff2a77d28813920bdc09cb61f1
title: Update Campaign Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_update_campaign_field_665189.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_update_campaign_field_665189.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ddcedf50e4b312544f88b0916d818cb7a62361df8dd4b688e5300da65ccbbb0
description: Update campaign detail fields.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Campaign Field

Update campaign detail fields.

```
PUT /v2/campaigns/{campaignId}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304940e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304940e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304940e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304940e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d304940e79 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304940e85 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d304940e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d304940e97 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304940e152">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304940e158">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d304940e152 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d304940e158 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v2/campaigns/{<samp class="parmname">campaignId</samp>}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
PUT /services/apexrest/vlocity_cmt/v2/campaigns/701o0000000S1AH
{
   "vlocity_cmt__EmailTemplate__c":"MarketingProductInquiryResponse"
}
```

**Example result**

```
{
   "result": {
      "records": [{
         "vlocity_cmt__EmailTemplate__c": "MarketingProductInquiryResponse",
         "campaignId": "701o0000000S1AHAA0",
         "displaySequence": -1,
         "messages": []
      }],
      "messages": [],
      "totalSize": 1
   }
}
```