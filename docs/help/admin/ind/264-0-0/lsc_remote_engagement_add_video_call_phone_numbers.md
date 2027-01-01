---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1e9146f826079da43bca24f64a245c04af7152009e59eb817187dfa61201b4
title: Add Video Call Phone Numbers for Twilio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_add_video_call_phone_numbers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_add_video_call_phone_numbers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef7df854009702a0327502b57774ade250b068bb37483586da4bf9c28d939c29
description: To allow users to join remote sessions from their phones, define dial-in options for Twilio.
products:
  - Life Sciences
release: "264"
---
# Add Video Call Phone Numbers for Twilio

To allow users to join remote sessions from their phones, define dial-in options for Twilio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103522e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103522e66 ">To manage video call phone numbers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103522e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Remote Engagement**, and then select **Twilio Dial-In Settings**.
3. Select **New**.
4. Enter the name, country, and phone number for dial-in users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure that you enter the phone number exactly as it appears in Twilio, including the country code. For example, for a phone number with the country code "1," format it as: +17775555454.
5. If applicable, select **Toll Free**.
6. If needed, enter messages to show to participants. All messages support speech-to-text.
    - Welcome Message
    - Error Message
    - Timeout Message
    - Room Not Started Message
7. Save your changes.
8. Select **Activate** from the dropdown for the dial-in setting.