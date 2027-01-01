---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1003090f6116206147b481119564e3a5bc8f670c4ace2de04a779c8ff493cd06
title: Create Home Office Announcements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_create_home_office_announcement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_home_office_announcement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6500e7ca9860fdc177399fbb5af066622ca4a92fe2816625c80593d2f5f82d56
description: Home office announcements are broadcast messages that appear on the home page. Use these announcements to communicate organization-wide updates, reminders, or important information to users. To create a home office announcement, create an app alert and set the Type field to Announcement.
products:
  - Life Sciences
release: "264"
---
# Create Home Office Announcements

Home office announcements are broadcast messages that appear on the home page. Use these announcements to communicate organization-wide updates, reminders, or important information to users. To create a home office announcement, create an app alert and set the Type field to Announcement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42110e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42110e66 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42110e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Prerequisite: Make sure that you have these [object and field permissions](https://help.salesforce.com/s/articleView?id=platform.security_data_access_mgmt.htm&type=5&language=en_US):

- Create and Read access on the App Alert object
    
    (Optional) Edit and Delete access to modify or remove existing alerts
- Read and Edit access on the Type, Message, Additional Message, Image URL, and Valid Until Date fields

1. From the App Launcher, find and select **App Alerts**.
2. Click **New**.
3. [Create an app alert](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_create_alert.htm&type=5&language=en_US), and select **Announcement** as the type.
4. In the Additional Message field, define the JSON content for the announcement on mobile.
    
    In the message attribute of the JSON, you can include these supported HTML tags to customize how the home office announcement appears on the home page:
    
    `<b>, <i>, <u>, <s>, <p>, <br>, <h1>, <h2>, <h3>, <h4>, <h5>, <h6>`
    
    For more information, see [Additional Message Field for App Alerts on Mobile](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_enhance_alerts_additional_message_field.htm&type=5&language=en_US).
5. In the Image URL field, enter the URL of the image to show in the home office announcement. For more information, see [Use Images in Home Office Announcements](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_home_announcement_image.htm&type=5&language=en_US).
6. Save your changes.

- **[Use Images in Home Office Announcements](https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_home_announcement_image.htm&release=264.0.0&type=5)**  
    To show an image in a home office announcement, select an existing image from Salesforce Files or upload an image of your choice to Salesforce Files. Paste the image file’s download URL into the Image URL field of the app alert.