---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e3dad3c2024bed47fa0a95dd5e83f98f4f98df501c0f28ee423ef1197db4035
title: Publish a Mobile Personalization Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbc304727fe06bfe841534221eb386d362ebf20eaf8607724d001b6e8f77ac37
description: After confirming that an experience renders correctly in the preview, publish it to make it available to all customers in your mobile app.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Publish a Mobile Personalization Experience

After confirming that an experience renders correctly in the preview, publish it to make it available to all customers in your mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7200e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7200e38 ">To activate personalization experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7200e38 ">Personalization user</td>

          </tr>
        </tbody>
      </table>

Make sure that the experience renders correctly in the QR code preview. See [Preview a Mobile Personalization Experience with a QR Code](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_preview.htm&release=264.0.0&type=5 "Before you publish, preview a personalization experience in your mobile app by scanning a QR code. The QR code opens the experience directly in your app so you can confirm the rendering is correct.").

1. Set **State** to **Active**.
2. Select **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Changes aren't published until you set the state to Active and select Save. Both steps are required.

The experience is live in your mobile app for all customers. To pause a live experience, set State to Inactive, and then select Save.

#### See Also

- [Preview a Mobile Personalization Experience with a QR Code](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_preview.htm&release=264.0.0&type=5 "Before you publish, preview a personalization experience in your mobile app by scanning a QR code. The QR code opens the experience directly in your app so you can confirm the rendering is correct.")
- [Create a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_create.htm&release=264.0.0&type=5 "Create a personalization experience to deliver personalized content to customers in your mobile app. An experience connects a personalization point, an experience template, and a content zone, and specifies where the content appears.")