---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42dcd5f251e906de26c8554c0632bd59ef97657d10532b7186e7c7e8ff6029b1
title: Upload Images in your Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_upload_images_in_your_salesforce_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_upload_images_in_your_salesforce_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8e24529bc07d8bbe9e6ff58c062cb0bf045e18e5df23fbf6373b625639a7b44
description: You can store the images in Static Resources, the Files, the Documents tab, or the Notes and Attachments of an object. You can store the images in any location. You must ensure that all the images that you want to render in the same generated document must be stored in a single repository.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Upload Images in your Salesforce Org

You can store the images in Static Resources, the Files, the Documents tab, or the Notes and Attachments of an object. You can store the images in any location. You must ensure that all the images that you want to render in the same generated document must be stored in a single repository.

1. \[Option 1\] Upload an image to Files.
    
    When you upload images to the Files home, they’re private (visible only to you) until you share them. Only file owners and users with the View All Data permission can see private files. You can use the Owned by Me filter to view the files you own. For more information about images in Salesforce, see [Upload and File Sharing Overview](https://help.salesforce.com/s/articleview?id=experience.collab_files_uploading.htm&type=5).
    
    1. From the App Launcher, open Files.
    2. Click **Upload Files** from Owned by Me.
    3. Choose an image, and click **Open**.
    4. Click **Done** after the file gets uploaded.
    5. Add the image to the **Vlocity Document Template Library**. The image must be added to the library so that all the users have access to the image. Files you upload to a library inherit the sharing settings of that library.
    6. Click **Libraries**, select the **Vlocity Document Template Library**, and then click **Add Files**.
    7. Select the image that you uploaded to Files in the previous step, and then click **Add**.
2. \[Option 2\] Upload an image to Static Resources.
    
    Static resources allow you to upload content that you can reference in a Visualforce page, including archives (such as .zip and .jar files), images, style sheets, JavaScript, and other files. Static resources can be used only within your Salesforce org. For more information, see [Defining Static Resources](https://help.salesforce.com/s/articleview?id=platform.pages_static_resources_create.htm&type=5).
    
    1. From Setup, in the Quick Find box, enter Static Resources.
    2. Click **New**.
    3. In the Name text box, enter a text to identify the resource. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, can't include spaces, can't end with an underscore, and must not contain two consecutive underscores.
    4. Click **Choose File** and select the image that you want to add.
    5. Click **Save**.
3. \[Option 3\] Upload an image to Documents.
    
    Documents is a file repository. You can store web resources (such as logos) and Visualforce page content (such as images, style sheets, and other files).
    
    1. In the upper-right corner, click your profile name and select **Switch to Salesforce Classic**.
    2. In All Tabs, click **Documents**.
    3. Click **New**.
    4. In the Document Name text box, enter a text to identify the resource.
    5. In Folder, select **Vlocity Document Uploads**.
    6. Click **Choose File** and choose the image that you want to add.
    7. Click **Save**.
4. \[Option 4\] Upload an image to Notes & Attachments.
    
    You can attach images in the Notes & Attachments section of a contract.
    
    1. Scroll to the Notes & Attachments section of a contract, and click **Upload Files**.
    2. Click **Choose File** and select the image that you want to add.
    3. Click **Done** after the file gets uploaded.