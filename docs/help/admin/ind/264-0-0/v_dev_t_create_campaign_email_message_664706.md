---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53a809174870de7bee26ee27ed1d4453b6090c9736f06b80d4a16804522c8423
title: Create Campaign Email Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_create_campaign_email_message_664706.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_create_campaign_email_message_664706.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 106e50d6b25c108379c31f60c99931fbb546b768ad055fae512aaadfd9d19623
description: Send an email message associated with a campaign.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Campaign Email Message

Send an email message associated with a campaign.

```
POST /v2/campaigns/{campaignId}/email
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184308e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184308e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184308e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184308e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d184308e79 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d184308e85 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d184308e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184308e97 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184308e152">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184308e158">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d184308e152 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d184308e158 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v2/campaigns/{<samp class="parmname">campaignId</samp>}/email</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

```
POST
   /services/apexrest/vlocity_cmt/v2/campaigns/701o0000000S1AH/email
```

Request body example using a template:

```
{
   "recipientId": "00Qo0000002zTb8",
   "recipientType":"Lead",
   "campaignEmailTemplate":"MarketingProductInquiryResponse",
   "useTemplate":true
}
```

Request body example without using a template:

```
{
   "subject": "test",
   "message": "test",
   "recipientEmailAddress":"bzhan@vlocity.com",
   "recipientId": "003o00000068X1Y",
   "recipientType":"Contact",
   "attachmentIds":"00Po000000Hss0h,00Po000000HsrVQ"
}
```

**Example result**

```
{
   "recipientId":<contactId/leadId>
   "recipientemailaddress":<email>  
//(required if not use template)
   "subject":<subject> 
//(required if not use template)
   "message":<messagebody>  
//(required if not use template)
   "campaignId": <campaignId>
   "recipientType":<recipientType>
   "campaignEmailTemplate":"MarketingProductInquiryResponse",   
//(required if use template)
   "useTemplate":true 
//(required if use template)
}
```