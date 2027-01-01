---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c629b9f33987ba9347818b6b9cc86a63ce96cab6546bd28322b40a968403aad8
title: Post Deployment Steps for Program Management Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_complete_post_deployment_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_complete_post_deployment_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e1504c2f1898c929cf0744b2c6364bfe226ff49539c40ef36d2e4a93908ad61
description: After you deploy the metadata to your org, complete these post deployment steps before you use Program Management Console.
products:
  - Energy and Utilities
release: "264"
---
# Post Deployment Steps for Program Management Console

After you deploy the metadata to your org, complete these post deployment steps before you use Program Management Console.

1. Set Admin User as the default flow user.
    1. From Setup, in the Quick Find box, enter Process Automation, and then select **Process Automation Settings**.
    2. In Default Workflow User, select **Admin User**.
    3. Save your changes.
2. Clone and activate the Process Approved Application flow.
    1. From Setup, in the Quick Find box, enter Flow , and then select **Flows**.
    2. From the list, click the managed version of **Process Approved Application**.
    3. To clone the flow, in the Flow Builder toolbar, click **Save As**.
    4. Enter a label, API name, and description for the cloned flow and click **Save**.
        
        The cloned flow opens in Flow Builder.
    5. Activate your flow.
3. (Optional) If the unmanaged version of the **Process Approved Application** flow exists in your org, deactivate or delete it.
    1. From Setup, in the Quick Find box, enter Flow , and then select **Flows**.
    2. From the list, click **Process Approved Application**.
    3. From the Flow Builder, click **Deactivate** in the button bar, and then save your changes.
4. (Optional) Create sample data for Program Management Console.
    1. Deploy the `EUProgramSampleData` and `EUProgramCreateSampleData` Apex classes.
    2. To upload images to the Salesforce Files section in your org from the file [EnergyCPImages.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/EnergyCPImages.zip), from the App Launcher, click **Files**, and then click **Upload Files**. See [Upload Files](https://help.salesforce.com/s/articleView?id=experience.collab_files_uploading.htm&type=5&language=en_US).
    3. For products, use the product code as the image name.
    4. For programs, use the program name without the special characters and spaces as the image name.
    5. Run the `EUFlowCreateSampleData.createRecords()` Apex code in an anonymous window in Developer Console.See [Executing Anonymous Apex Code](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_execute_anonymous.htm&type=5&language=en_US).
5. Allow customers to view product images
    1. From the App Launcher, click **Programs**.
    2. Click the program for which you want to allow customers to view the image.
    3. Click the Related tab.
    4. In Notes & Attachments, to preview the image, click the image name.
    5. Click **Share**.
    6. To allow customers to view this image, under Who Can Access, set Customer Access to On, and then save your changes.