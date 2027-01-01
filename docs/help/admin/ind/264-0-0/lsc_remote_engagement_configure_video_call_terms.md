---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d73c2347816b8322b829469eaf2b778638ff719dd009310179dab6ae054424c9
title: Configure Video Call Terms and Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_configure_video_call_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_configure_video_call_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62c865c77ac7e8df59098656d418cc1e1b2e37b29f818b5a5e8f2c9c61ec6c2
description: Add terms and conditions that participants must review and accept upon joining a video call.
products:
  - Life Sciences
release: "264"
---
# Configure Video Call Terms and Conditions

Add terms and conditions that participants must review and accept upon joining a video call.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234054e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234054e68 ">To manage video call settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234054e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234054e68 ">To create, edit, or delete library permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234054e68 ">
              <p>Manage Content</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Salesforce CRM Content</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234054e68 ">To create libraries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234054e68 ">
              <p>Create Libraries</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Salesforce CRM Content</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you configure the video call terms and conditions, [create a remote engagement Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_create_experience_cloud_site.htm&release=264.0.0&type=5 "Enable attendees to join video call remote sessions by creating an Experience Cloud site.").

1. From Setup, in the Quick Find box, search for and select **Salesforce CRM Content**.
2. Enable Salesforce CRM.
3. From the App Launcher, find and select **Files**, and then select **Libraries**.
4. Create a library called Terms and Conditions.
5. Open the Terms and Conditions library, and then select **Add Files**.
6. Upload a file that contains your terms and conditions. To use the file for the correct user language, make sure that the file is an .html file and that the file name has the language code appended. For example, for US terms and conditions in English, use `Terms_en_us.html`.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip To support terms and conditions in multiple languages, make sure that the Language Selector component is added to the Experience Cloud site and that the additional terms and conditions files are uploaded to the library.
7. On the Terms and Conditions library page, select **Manage Members**.
8. Grant viewer access to Experience Cloud site users and guest users.
9. Open your Experience Cloud site in Builder, and then edit the video call page.
10. Select the **HCP Remote Platform Conference** component, and in the Enter the Terms and Conditions Base Name field, enter Terms.
11. Save and activate the page.