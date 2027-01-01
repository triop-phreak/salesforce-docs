---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d3bd451ea6961ce29c42518882b724443343b9500b339014c6faaefabd547d3
title: Add a Logo for an Occasion Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_occasion_static_resource_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasion_static_resource_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1cfe9b690995e8f639e40fa1adf7feee75f9b513249addb00ddf63b0779eb07
description: You can add an image to the included static resource for an Occasion Setting. Images can include graphical elements such as a company logo or other images to enhance or customize the form’s appearance. Adding a logo or other image to the Occasion Setting is optional.
products:
  - Salesforce Platform
release: "264"
---
# Add a Logo for an Occasion Setting

You can add an image to the included static resource for an Occasion Setting. Images can include graphical elements such as a company logo or other images to enhance or customize the form’s appearance. Adding a logo or other image to the Occasion Setting is optional.

To add a logo to an Occasion Setting, complete these steps.

1. Log in as an admin.
2. From Setup, in the Quick Find box, enter Custom Code, and then select **Static Resources**.
3. Find and click the static resource named **HealthVerificationFormLogos**.
4. To download the zip file, click **View file**.
5. Extract the contents of the zip file to show a folder containing all the logos.
6. Add your image to the extracted HealthVerificationFormLogos folder.
7. Zip up the HealthVerificationFormLogos folder.
8. Back in the HealthVerificationFormLogos static resource page, click **Edit.**
9. Click **Choose File**, and upload the updated zip file.
10. From the App Launcher, type Occasion Settings, and then select Occasion Settings.
11. Find the Occasion Setting to which you want to upload the static resource folder, and from the dropdown, select **Edit**.
    
    ![Screenshot showing the Edit option being selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/vaccine_cloud/images/safety_cloud_img_edit_occasion_setting.png)
12. In the Event Logo URL field, enter the path to the image file relative to the HealthVerificationFormLogos folder.
    
    Enter the path using this format.
    
    ```
    /ImageFileName
    ```
    
    For example, /KickoffLogo.png.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/images/icon_note.png)
    
    Note You can upload an image into the Event Logo URL field using the URL of a publicly available image. For example:
    
    ```
    
    https://www.salesforce.com/content/dam/web/en_us/www/images/events/singapore-events-card-768x432.png
    ```
13. Save your changes.
    
    ![Screenshot showing summary information of uploaded static resource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/vaccine_cloud/images/safety_cloud_img_static_res_info.png)