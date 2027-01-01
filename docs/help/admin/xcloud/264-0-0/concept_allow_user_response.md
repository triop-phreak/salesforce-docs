---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3587a59ef6b0b86fe661eaab77213509fb2062456b00834a195fba1c2dd74dfb
title: Assign Permissions to Respond to Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_allow_user_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_allow_user_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d0898395f3ddf12220d47e45e10a9eda286eb89773b617eba4f8057464b21ee
description: Give your users the object permissions they need to respond to surveys.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Assign Permissions to Respond to Surveys

Give your users the object permissions they need to respond to surveys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8262e71">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8262e71 ">To give users permissions to respond to surveys:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8262e71 "> System Administrator profile</td>

        </tr>
      </tbody>
    </table>

 
| Object | Permissions |
| --- | --- |
| Surveys | Read |
| Survey Invitations | Read |
| Survey Responses | Read AND Create |