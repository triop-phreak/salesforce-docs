---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccb73294ab99bd1e0909e2cafb3ab375277bdffcdba0bcd2bdc26cfd9160293b
title: Set Up Voice to Record Edit for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_voice_to_record_edit_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_voice_to_record_edit_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a7b6c84a61dcf885e0023fec7003dddaeb1216c8d8841821697ea96030c8b6e
description: Set up Voice to Record Edit to allow your Field Service mobile users to efficiently edit records using voice input, powered by Einstein Generative AI.
products:
  - Field Service
release: "264"
---
# Set Up Voice to Record Edit for the Field Service Mobile App

Set up Voice to Record Edit to allow your Field Service mobile users to efficiently edit records using voice input, powered by Einstein Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important

To access the Field Service mobile app, users need the Field Service Mobile User license. To use Voice to Record Edit users need the Einstein for Field Service license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182055e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182055e78 ">To use Voice to Record Edit and Field Service Einstein features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182055e78 ">Einstein Field Service User</td>

          </tr>
        </tbody>
      </table>

Before you begin the setup process, make sure the following conditions are met:

- Complete all the steps outlined in [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
- Mobile workers must have the Summer '25 version of the Field Service Mobile App or later.
- Assign Einstein Field Service User permissions to all users.

To use Voice to Record Edit on the mobile app, mobile workers tap the microphone icon on the Record Edit screen and speak. The system intelligently captures information and populates the correct fields.

![Voice to Record Edit mobile screen with microphone icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_voicetoform_image1.png)