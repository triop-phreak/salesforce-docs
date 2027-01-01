---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03fc5d9abeb5c98be1d15048527988c239a83c40f9f6dbbd00893a84cc6556b7
title: Set Up Google Meet Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/video_meet_setup_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.video_meet_setup_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e5fbd2fc29ae432e07c5ee7559625890db8e3f2bd46a30e45dd39c66cb45421
description: Turn on Google Meet integration for your Salesforce org. Accept the terms of service and enable video integration.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Google Meet Integration

Turn on Google Meet integration for your Salesforce org. Accept the terms of service and enable video integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22635e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22635e79 ">To enable Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22635e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Google Meet Video Setup, and then select **Google Meet Video Setup**.
2. Accept the terms of service.
3. Optionally, [add excluded email addresses and domains](https://help.salesforce.com/s/articleView?id=sales.video_zoom_setup_excluded_addresses.htm&type=5&language=en_US). Meetings with attendees on the excluded lists aren’t recorded.
4. Turn on Google Meet integration.
    
    To improve speaker identification, we recommend turning on [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&type=5&language=en_US). Einstein Conversation Insights can use Einstein Activity Capture calendar integration to match call participants with existing contact records.

After video recording providers are enabled at the org level, users need to [connect their accounts](https://help.salesforce.com/s/articleView?id=sales.video_meet_setup_user.htm&type=5&language=en_US) to use them with Einstein Conversation Insights. Google Meet accounts can be connected to a single user only, and users can connect to only one Google Meet account at a time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note For orgs using Vendor Transcript Processing, Google Meet supports transcription in English, French, German, Italian, Japanese, Korean, Portuguese, and Spanish. For the most up-to-date list of supported languages, visit [Google Meet Help](https://support.google.com/meet/answer/12849897).