---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc965b41724eae7e50d337eb05ff0bf28c742628d2a5d8c2d5b94eea481bec49
title: Create Custom Fields on the Request for Proposal Summary Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_create_object_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_create_object_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3edaaf816ff58ab0ed15104102c0795060e7bc92e31d55d41fa798c46e9a5fc
description: Create a field on the Request for Proposal Summary Version object for each data point you want AI to extract. The field is the destination that extraction writes to.
products:
  - Media
release: "264"
---
# Create Custom Fields on the Request for Proposal Summary Object

Create a field on the Request for Proposal Summary Version object for each data point you want AI to extract. The field is the destination that extraction writes to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud — Growth and Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58405e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58405e60 ">To create custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58405e60 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before the AI can extract data into a specific location, that location must exist in Salesforce. Create one custom field for each new data point, such as target audience or target geography.

1. From Setup, go to **Object Manager**.
2. Select the **Request for Proposal Summary Version** object.
3. Go to **Fields & Relationships** and click **New**.
4. Select the data type you want, and then click **Next**.
    
    For extracted text, a data type such as Long Text Area works well.
5. Enter a field label, such as **Target Audience** or **Target Geography**.
6. Note the API name that Salesforce generates for the field, for example `Target_Audience__c`.
    
    You need the API name when you add the field to the AI prompt and when you reference it in flow logic.
7. Save the field.

The custom field is available on the Request for Proposal Summary Version object and is ready to receive extracted data. Repeat these steps for each data point you want to extract.