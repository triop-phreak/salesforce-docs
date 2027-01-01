---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32a0fa3a9d2c2e0e4a86c6104c355ad5048469dea3fe914c16bba75a76e7a7a1
title: Use Images in Home Office Announcements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_home_announcement_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_home_announcement_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2420b00791c87896c00ed29e94cf8f520e1bf0c8ba136356b9632599c46acfed
description: To show an image in a home office announcement, select an existing image from Salesforce Files or upload an image of your choice to Salesforce Files. Paste the image file’s download URL into the Image URL field of the app alert.
products:
  - Life Sciences
release: "264"
---
# Use Images in Home Office Announcements

To show an image in a home office announcement, select an existing image from Salesforce Files or upload an image of your choice to Salesforce Files. Paste the image file’s download URL into the Image URL field of the app alert.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187888e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187888e68 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187888e68 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Files**.
2. Do one of the following:
    - Select an existing image file.
    - Click **Upload Files** and upload your local image file.
3. Click ![Life Sciences Commercial app down arrow icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/sample_dropdown_object_icon.png) next to the image file and select **Public Link**.
4. Set the expiration date, and optionally set the password.
5. Click **Create Link**.
    
    Note: The generated public link points to a file preview page and not the direct image URL required by the Announcement component.
6. Open the Developer Console and run this SOQL query:
    
    ```
    SELECT ContentDownloadUrl, CreatedDate, Name FROM ContentDistribution
    ```
7. Copy the value in the **ContentDownloadUrl** field for the selected image.
    
    Note: Ensure that the URL doesn’t exceed the 255 character limit of the Image URL field.
8. From the **App Launcher**, find and select **App Alerts**.
9. Update your App Alert record by replacing the existing URL in the **Image URL** field with the ContentDownloadURL.
10. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If the image doesn't appear in home announcements, check whether the image URL is from a domain added as a trusted URL. See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US).