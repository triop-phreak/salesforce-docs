---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b5a3d054bcbda41a4772403d75aa128ca742e13f250f064caaa8cb1ac3b95b1
title: Set Up Video Appointments in Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_set_up_video_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_set_up_video_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d719a88fa244dd9916f9fc6710763d03ae4fc1564b9dbe01b218a468b304f9c1
description: Let your portal users book video appointments with service resources.
products:
  - Financial Services
release: "264"
---
# Set Up Video Appointments in Financial Services Client Portal

Let your portal users book video appointments with service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where Financial Services Cloud license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d321679e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d321679e54 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d321679e54 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign video call permissions to service resources. See [Assign Video Call User Permission to Service Resources](https://help.salesforce.com/s/articleView?id=platform.ls_assign_video_call_user_perm_to_srvc_resources.htm&type=5&language=en_US).
2. Enable video calling so that your portal users can set up video appointments. See [Enable Video Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_enable.htm&language=en_US).
3. Create a page on the Financial Services Client Portal to add the video call component. When a portal user initiates a video call, the face-to-face conversation between the portal user and the service resource takes place on this page.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Next to your Experience Cloud portal, click **Builder**.
    3. Open the Pages menu on the top toolbar, and then click **New Page**.
    4. Click **Standard Page**, and then click **New Blank Page**.
    5. Select a layout, and then click **Next**.
    6. Enter a name, such as Video and a URL, such as video-calls.
    7. Enter an API Name, such as Video\_Calls\_c, and then click **Create**.
        
        Make a note of the API name to use it when you configure video calls.
    8. In the Builder, click **Components**, and then drag the **Video Call** component onto your page.
    9. Preview and publish your changes.
4. Create a named credential for virtual calls for connecting to a video call service provider. See [Create a Named Credential for Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_create_a_named_credential.htm&language=en_US).
5. Configure video appointments. See [Configure Video Calls](https://help.salesforce.com/s/articleView?id=platform.ls_configure_video_calls.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When configuring the video call configuration values, for **Experience Cloud Page API Name**, enter the API name of the page that you created earlier.