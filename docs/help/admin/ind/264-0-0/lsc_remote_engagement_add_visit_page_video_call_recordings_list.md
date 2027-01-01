---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a809ee2adc3047aec2d5edb232ebc1d10365be7cb99ef9668a589cb7ed00fee
title: Add the Video Call Recordings List to the Visit Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_add_visit_page_video_call_recordings_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_add_visit_page_video_call_recordings_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c797c294c745b82fbac7caeb690a7c807f3b451f25fd56bf39d614826f4baf
description: To make video call recordings for visits available to your users, add a related list to the visit record page.
products:
  - Life Sciences
release: "264"
---
# Add the Video Call Recordings List to the Visit Page

To make video call recordings for visits available to your users, add a related list to the visit record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28255e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e68 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28255e68 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Video call recordings aren't supported for Microsoft Teams. Your users can review recordings only when you use Twilio as the service provider for remote engagement sessions.

1. From the setup menu on a visit record page, select **Edit Page**.
2. Drag the **Video Call Recording List** component to the related lists section of the page.
3. Configure the page properties.
    - **Enable Play Recording Action**: Makes the Play button available for users.
    - **Enable Refresh Recording Link Action**: Supports generating a new link if the current video call link expires.
    - **Enable Copy Recording Link Action**: Makes the Copy Link button available to users.
    - **Enable Toggle Access Action**: Makes the Change Recording Access button available to users.
4. Save your changes and activate the page.