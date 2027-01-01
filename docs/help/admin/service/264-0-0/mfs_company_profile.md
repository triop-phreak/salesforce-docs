---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88e824eb84b8f5edf155da392a1046b4a813e23e1dbf4390c20b8acc316b50f5
title: Add a Profile Tab Background Image in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_company_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_company_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39659e194abebc8c2f22933de149c0051d73972f95da317f94f8c8400833974d
description: Add a background image to customize the Profile Tab in the Field Service Mobile App.
products:
  - Field Service
release: "264"
---
# Add a Profile Tab Background Image in the Field Service Mobile App

Add a background image to customize the Profile Tab in the Field Service Mobile App.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171721e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171721e78 ">To set the company profile image:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171721e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Upload your image as a static resource.
    1. From Setup, enter Static Resources into the Quick Find box and click **Static Resources**.
    2. Click **New**.
    3. Give the static resource a name, like background\_banner. Remember the name, since you need to use it in a later step.
    4. Select an image file for upload. An image sized at 3072 x 819 pixels leads to the best results on large displays such as iPads in landscape mode. However, if your users often encounter slow mobile networks, consider using a smaller image.
    5. Click **Save**.
2. Create a custom attribute to use the static resource on every user’s Profile tab.
    1. From Setup, enter Connected Apps into the Quick Find box, then select **Connected Apps**.
    2. b. Select **Salesforce Field Service for iOS** or **Salesforce Field Service for Android**.
    3. Scroll down to the list Custom Attributes and click **New**.
    4. For the attribute key, enter COMPANY\_PROFILE\_IMAGE\_RESOURCE\_NAME.
    5. For the attribute value, enter the name of the static resource you created surrounded by quotation marks.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note If you named your static resource background\_banner, your attribute value is“background\_banner”.
    6. Click **Save**.

![Company image area for iOS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/profile_arrow.png)

![Company image area for Andriod](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/Android_Profile.png)

#### See Also

- [Brand the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_branding.htm&release=264.0.0&type=5 "Give the Field Service mobile app your company’s look and feel by customizing the colors used in the user interface. Apply your company colors or optimize the color scheme to compensate for the relative brightness of your mobile workforce’s work environments.")
- [In-App Profile Settings in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_in_app_settings.htm&release=264.0.0&type=5 "Click the gear icon in the top right-hand corner of the Profile tab to view pending uploads, manage linked accounts, and provide feedback to Salesforce about the app.")