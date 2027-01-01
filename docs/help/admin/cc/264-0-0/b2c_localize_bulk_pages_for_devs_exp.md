---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ebe5b0f21765a08e7c8acb87648ceaaa3d13c4f2a35cc2fd0b40667a284127c
title: Export Elements for Bulk Localization for Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_localize_bulk_pages_for_devs_exp.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_exp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec2e7f47365ed9886f857f2cef7cd282da932cf3c03eef83fed74f9d13584c7e
description: To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Export Elements for Bulk Localization for Page Designer

To speed up the localization process, export the localizable elements of one or more B2C Commerce Page Designer pages with custom jobs.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Before you export elements for localization, define which pages you want to localize. For shared prerequisites and locale information, see [Bulk Localization of Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5 "Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.").

To define pages for localization, assign them to a dedicated content folder in Business Manager. Before you start, [create a folder](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_a_library_folder.htm&release=264.0.0&type=5 "Use Business Manager to define or edit a hierarchical folder structure for your content assets.") for the pages you want to localize. Then complete these steps for each page.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Content** | **Pages**.
2. Click the arrow at the end of the page's line to open the action menu.
3. Click **Assign to Folder**.
4. Select the folder for translation, and click **Next**. Then click **Save & Close**.

You can also define pages in other ways, such as by manually creating a file that contains the page IDs in JSON string format.

1. To create a job in Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Jobs**, and click **New Job**.
2. Click the newly created job, and click the **Schedule and History** tab. Set the necessary interval you want the job to run.

## Run the Export Job and Provide the Content for Localization

Run the export job, and provide the exported content to your localization team.

1. Click the **Job Steps** tab.
    
    This job has four steps:
    
    - FindPages: Finds all the pages in the folder that you created for localization and generates two output files used in the bulk localization process.
    - ExportPageLocalization: Creates the export page file.
        
        Configure the ExportPageLocalization export set with the file name of the file created by the custom job step.
        
        We recommend that you use a Resource file type, but coordinate with your localization team to determine which file type to use.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note If you set a locale, the export uses data from that locale. If no locale is set, B2C Commerce uses your default locale.
    - ImportPageUnassignments: Imports content. Set ImportMode to merge.
    - FtpUpload: A custom job step that uploads the content to be localized.
2. To run the job manually, click **Run Job**, or coordinate with your merchandisers and localization team to schedule it.
    
    B2C Commerce exports the pages in a .zip file that contains one file for each page.
3. Provide the content to your organization's localization team. You can automate this process with a custom job step.
    
    Keep in mind that the text in the files doesn’t necessarily appear in the order it does on the page. We recommend that you attach a URL, screenshot, or other method of providing context when handing off the files.
4. Localize the content using your organization’s localization process.

#### See Also

- [Localize Content in Page Designer (Video)](https://salesforce.vidyard.com/watch/rUNxBuzePGa1cN2n6T385B)
- [Bulk Localization of Page Designer Pages](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages.htm&release=264.0.0&type=5 "Export the localizable elements of many B2C Commerce Page Designer pages at once, and import the translated content when it's ready. You configure this process with two custom jobs in Business Manager.")
- [Import Elements for Bulk Localization for Page Designer](https://help.salesforce.com/s/articleView?id=cc.b2c_localize_bulk_pages_for_devs_imp.htm&release=264.0.0&type=5 "To speed up the localization process, import the localized elements of one or more B2C Commerce Page Designer pages with custom jobs.")
- [Organize Page Designer Pages in Folders](https://help.salesforce.com/s/articleView?id=cc.b2c_page_designer_folders.htm&release=264.0.0&type=5 "Assign B2C Commerce Page Designer pages to one or more content library folders.")