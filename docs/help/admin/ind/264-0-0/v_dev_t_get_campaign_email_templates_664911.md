---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84873a781d82c7f10d4428b5f592e75c954633010bb35702444fad0924be80ee
title: Get Campaign Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_campaign_email_templates_664911.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_email_templates_664911.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1da00ef37ea4858fe2bcea789e83de1d64a57775f6dfdaa26d5ccd85a7bad97d
description: Get all of the predefined email templates in the org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Campaign Email Templates

Get all of the predefined email templates in the org.

```
GET /v2/emailtemplates
```

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)

**Version**

v1

**Parameters**

None

**Resource Information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d339099e86">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d339099e92">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d339099e86 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d339099e92 ">
            <p style="margin-bottom:0;">/services/apexrest/{<samp class="parmname">namespace</samp>}/v1/emailtemplates</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/emailtemplates
```

**Example result**

```
{
   "result": {
      "records": [{
         "DeveloperName": "MarketingProductInquiryResponse",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SalesNewCustomerEmail",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportCaseAssignmentNotification",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportCaseCreatedPhoneInquiries",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportCaseCreatedWebInquiries",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportCaseResponse",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportEscalatedCaseNotification",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportEscalatedCaseReassignment",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SUPPORTSelfServiceNewCommentNotificationSAMPLE",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportSelfServiceNewLoginandPassword",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SUPPORTSelfServiceNewUserLoginInformationSAMPLE",
         "displaySequence": -1,
         "messages": []
      }, {
         "DeveloperName": "SupportSelfServiceResetPassword",
         "displaySequence": -1,
         "messages": []
       }, {
         "DeveloperName": "SUPPORTSelfServiceResetPasswordSAMPLE",
         "displaySequence": -1,
         "messages": []
      }],
      "messages": [],
      "totalSize": 13
   }
}
```