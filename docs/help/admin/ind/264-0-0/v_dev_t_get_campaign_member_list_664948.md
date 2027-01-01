---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cc3a6a011e6eaabf32a2272e454a56f7aa36a3ed3fbf59feb526fb0b23b1610
title: Get Campaign Member List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_campaign_member_list_664948.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_campaign_member_list_664948.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81fbc5f378bf1ecc7fce2c6a66a7b586ac3abb05939d8d706f07209ba319643e
description: Get all of the predefined email templates in the org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Campaign Member List

Get all of the predefined email templates in the org.

```
GET /v2/campaigns/{ID}/members?pageSize={size}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251716e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251716e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251716e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251716e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e79 ">
            <p style="margin-bottom:0;">campaignId</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e85 ">
            <p style="margin-bottom:0;">Campaign ID</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e97 ">
            <p style="margin-bottom:0;">701410000004bVVAAY</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e79 ">
            <p style="margin-bottom:0;">pageSize</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e85 ">
            <p style="margin-bottom:0;">The number of Campaign members to return on one
              page. Default is 10.</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e91 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e97 ">
            <p style="margin-bottom:0;">10</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e79 ">
            <p style="margin-bottom:0;">searchText</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e85 ">
            <p style="margin-bottom:0;">String that the member name contains</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e91 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e97 ">
            <p style="margin-bottom:0;">tim</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e79 ">
            <p style="margin-bottom:0;">sortFields</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e85 ">
            <p style="margin-bottom:0;">Sort the member list by the specified
              field—<strong class="uicontrol">LastName</strong>,
              <strong class="uicontrol">TargetCallDate</strong>, or
              <strong class="uicontrol">Status</strong>.
            </p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e91 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e97 ">
            <p style="margin-bottom:0;">LastName</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e79 ">
            <p style="margin-bottom:0;">filters</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e85 ">
            <p style="margin-bottom:0;">Filter the member list by this comma-separated
              field/value pair.</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e91 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e97 ">
            <p style="margin-bottom:0;">Status:Sent</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251716e269">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251716e275">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e269 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d251716e275 ">
            <p style="margin-bottom:0;">services/apexrest/{<samp class="parmname">namespace</samp>}/v2/campaigns/{<samp class="parmname">campaignId</samp>}/members?pageSize={<samp class="parmname">size</samp>}&amp;searchText={<samp class="parmname">searchText</samp>}&amp;sortFields=LastName&amp;filters={<samp class="parmname">field/value</samp>}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8/members?pageSize=8&searchText=tim&sortFields=LastName&filters=Status:Responded
```

**Example result**

```
{
   "result": {
      "records": [{
         "OwnerId": {
            "actions": {},
            "dataType": "REFERENCE",
            "editable": null,
            "fieldName": "Contact.OwnerId",
            "hidden": null,
            "label": "Owner ID",
            "messages": [],
            "value": "005o0000000TXOPAA4"
         },
         "Title": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "Contact.Title",
            "hidden": null,
            "label": "Title",
            "messages": [],
            "value": "SVP, Administration and Finance"
         },
         "Phone": {
            "actions": {},
            "dataType": "PHONE",
            "editable": null,
            "fieldName": "Contact.Phone",
            "hidden": null,
            "label": "Business Phone",
            "messages": [],
            "value": "(312) 596-1000"
         },
         "Email": {
            "actions": {},
            "dataType": "EMAIL",
            "editable": null,
            "fieldName": "Contact.Email",
            "hidden": null,
            "label": "Email",
            "messages": [],
            "value": "barr_tim@grandhotels.com"
         },
         "Name": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "Contact.Name",
            "hidden": null,
            "label": "Full Name",
            "messages": [],
            "value": "Tim Barr"
         },
         "Salutation": {
            "actions": {},
            "dataType": "PICKLIST",
            "editable": null,
            "fieldName": "Contact.Salutation",
            "hidden": null,
            "label": "Salutation",
            "messages": [],
            "value": "Mr."
         },
         "FirstName": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "Contact.FirstName",
            "hidden": null,
            "label": "First Name",
            "messages": [],
            "value": "Tim"
         },
         "LastName": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "Contact.LastName",
            "hidden": null,
            "label": "Last Name",
            "messages": [],
            "value": "Barr"
         },
            "Company": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "Contact.AccountId",
            "hidden": null,
            "label": "Company",
            "messages": [],
            "value": "Grand Hotels & Resorts Ltd"
         },
         "vlocity_cmt__EmailTemplate__c": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "CampaignMember.vlocity_cmt__EmailTemplate__c",
            "hidden": null,
            "label": "Email Template",
            "messages": [],
            "value": "MarketingProductInquiryResponse"
         },
         "vlocity_cmt__CampaignOmniScriptURL__c": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "CampaignMember.vlocity_cmt__CampaignOmniScriptURL__c",
            "hidden": null,
            "label": "Campaign OmniScript URL",
            "messages": [],
            "value": "/apex/%nsp%OmniScriptUniversalPage?layout=lightning&id=00vo000000K7y4Q&campaignId=701o0000000NnW8#/OmniScriptType/Campaign/OmniScriptSubType/Default/OmniScriptLang/English/ContextId/00vo000000K7y4Q/PrefillDataRaptorBundle//false"
         },
         "LeadId": {
            "actions": {},
            "dataType": "REFERENCE",
            "editable": null,
            "fieldName": "CampaignMember.LeadId",
            "hidden": null,
            "label": "Lead ID",
            "messages": [],
            "value": null
         },
         "ContactId": {
            "actions": {},
            "dataType": "REFERENCE",
            "editable": null,
            "fieldName": "CampaignMember.ContactId",
            "hidden": null,
            "label": "Contact ID",
            "messages": [],
            "value": "003o00000068X1RAAU"
         },
         "vlocity_cmt__CampaignType__c": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "CampaignMember.vlocity_cmt__CampaignType__c",
            "hidden": null,
            "label": "Type",
            "messages": [],
            "value": "Advertisement"
         },
         "Status": {
            "actions": {},
            "dataType": "PICKLIST",
            "editable": null,
            "fieldName": "CampaignMember.Status",
            "hidden": null,
            "label": "Status",
            "messages": [],
            "value": "Responded"
         },
         "vlocity_cmt__TargetCallDate__c": {
            "actions": {},
            "dataType": "DATETIME",
            "editable": null,
            "fieldName": "CampaignMember.vlocity_cmt__TargetCallDate__c",
            "hidden": null,
            "label": "Target Call Date",
            "messages": [],
            "value": null
         },
         "vlocity_cmt__CampaignStatus__c": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "CampaignMember.vlocity_cmt__CampaignStatus__c",
            "hidden": null,
            "label": "Campaign Status",
            "messages": [],
            "value": "Planned"
         },
         "vlocity_cmt__CampaignName__c": {
            "actions": {},
            "dataType": "STRING",
            "editable": null,
            "fieldName": "CampaignMember.vlocity_cmt__CampaignName__c",
            "hidden": null,
            "label": "Campaign Name",
            "messages": [],
            "value": "Test Campaign"
         },
         "Id": {
            "actions": {},
            "dataType": "ID",
            "editable": null,
            "fieldName": "CampaignMember.Id",
            "hidden": null,
            "label": "Campaign Member ID",
            "messages": [],
            "value": "00vo000000K7y4QAAR"
         },
         "CampaignId": {
            "actions": {},
            "dataType": "REFERENCE",
            "editable": null,
            "fieldName": "CampaignMember.CampaignId",
            "hidden": null,
            "label": "Campaign ID",
            "messages": [],
            "value": "701o0000000NnW8AAK"
         },
         "displaySequence": -1,
         "actions": {
            "sendEmail": {
               "client": {
                  "params": {}
               },
               "remote": {
                  "params": {
                     "methodName": "sendEmail",
                     "subject": null,
"message": null,
                     "recipientId": "003o00000068X1RAAU",
                     "campaignId": "701o0000000NnW8AAK",
                     "recipientEmailAddress": "barr_tim@grandhotels.com",
                     "recipientType": "Contact",
                     "attachmentIds": null,
                     "campaignEmailTemplate": "MarketingProductInquiryResponse"
                  }
               },
               "rest": {
                  "link": "/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8AAK/email",
                  "method": "POST",
                  "params": {
                     "subject": null,
                     "message": null,
                     "recipientId": "003o00000068X1RAAU",
                     "recipientEmailAddress": "barr_tim@grandhotels.com",
                     "recipientType": "Contact",
                     "attachmentIds": null,
                     "campaignEmailTemplate": "MarketingProductInquiryResponse"
                  }
               }
            },
            "deleteMember": {
               "client": {
                  "params": {}
               },
               "remote": {
                  "params": {
                      "methodName": "deleteCampaignMember",
                      "campaignMemberId": "00vo000000K7y4QAAR"
                  }
            },
            "rest": {
               "link": "/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8AAK/members/00vo000000K7y4QAAR",
               "method": "DELETE",
               "params": {}
            }
         },
         "updateMember": {
            "client": {
               "params": {}
            },
            "remote": {
               "params": {
                  "methodName": "updateMember",
                  "campaignMemberId": "00vo000000K7y4QAAR",
                  "campaignId": "701o0000000NnW8AAK"
            }
         },
         "rest": {
            "link": "/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8AAK/members/00vo000000K7y4QAAR",
            "method": "PUT",
            "params": {
               "campaignId": "701o0000000NnW8AAK"
            }
         }
      }
   },
   "messages": []
   }],
   "actions": {
      "getSearchMemberList": {
         "client": {
            "params": {}
         },
         "remote": {
            "params": {
               "methodName": "getMemberListByCampaign",
               "campaignId": "701o0000000NnW8AAK",
                  "pageSize": "8",
                  "searchText": "tim",
                  "sortFields": "LastName",
                  "filters": "Status:Responded"
               }
            },
            "rest": {
              "link": "/services/apexrest/vlocity_cmt/v2/campaigns/701o0000000NnW8AAK/members",
               "method": "GET",
               "params": {
                  "pageSize": "8",
                  "searchText": "tim",
                  "sortFields": "LastName",
                  "filters": "Status:Responded"
               }
            }
         }
      },
   "messages": [],
   "totalSize": 1
   }
}
```