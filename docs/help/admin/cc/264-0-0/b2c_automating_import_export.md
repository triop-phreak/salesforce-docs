---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01b1c552a98a4394399437c3289ba5afaf80d8d6904f6221e1f3de98547ef600
title: Automate Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_automating_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d23ea2c11ad7bdc41b7bcfe8d9639352ffdb904c4c38d927070d379c6d537624
description: Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Automate Import/Export in B2C Commerce

Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you start automation, decide on your file naming convention for import files. We recommend that you use a regular expression to name your import files and include a date signifier. This approach makes it easier to check whether the correct files reached the instance and to archive files. Also decide how you want to archive your files and the naming convention for archived files.

After the storefront goes live, exporting data is as important as importing it. Regular exports keep the merchant's database and B2C Commerce in sync.

B2C Commerce provides import and export job steps for most business objects, such as ImportCatalog, ImportPriceBook, and ExportCatalog. For the full list of job steps and their parameters, see the [B2C Commerce Job Step API](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/jobstepapi/html/index.html).

## Create an Automatic Import Feed

1. Configure your backend system to produce XML files required by the feed schema.
2. Transfer the import files to the Impex/src folder on the instance, for example, by using a file transfer script that runs in a scheduled job.
    
    See [Automating File Transfer Through Scripts in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_file_transfer_through_scripts.htm&release=264.0.0&type=5 "Use B2C Commerce scripts to pull files into the cartridge.").
3. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**, and create a job for the import.
    
    See [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.").
4. Add the import job step for the type of data you're importing, such as ImportCatalog for catalog data.
    
    In the job step, set the working folder that contains the import files and a file name pattern that matches your naming convention. Also set the import mode and what happens to each file after the import, such as archiving it. See [Add Flows and Steps for B2C Commerce Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_add_job_flows_and_steps.htm&release=264.0.0&type=5 "B2C Commerce jobs run steps that execute various tasks. A flow controls the sequence in which B2C Commerce executes job steps.").
5. Schedule the job.
6. Create a user with the privileges to run the job.
    
    See [Business Manager Import and Export Privileges in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_import_export_privileges.htm&release=264.0.0&type=5 "Give B2C Commerce users the Business Manager permissions that they need for Site Import/Export, the Import/Export modules, WebDAV access, and import/export jobs.").
7. If necessary, use data replication to transfer the data from the staging instance to the production instance.
    
    To replicate as part of the job, add the ExecutePreconfiguredDataReplicationProcess job step. It runs a data replication process that you create on the staging instance with the activation set to Job Step. See [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.").

## Create an Automatic Export Feed

To export a file, you have two options:

- Use an approach similar to importing: Export business objects in the B2C Commerce standard format by using an export job step, and then translate the data into your format.
- Get the set of business objects by using a custom job step and write to your format directly. See [Create Custom Job Steps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-job-steps.html).

1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Operations** | **Jobs**, and create a job and add an export job step, such as ExportCatalog. To create custom export files, use a custom job step instead.
    
    All exported dates use Greenwich Mean Time (GMT) as the time zone.
2. Create your export file.
    
    In the export job step, enter an export file name, or a file name prefix that B2C Commerce adds a timestamp to.
3. Run the job.
    
    See [Run a B2C Commerce Job Manually](https://help.salesforce.com/s/articleView?id=cc.b2c_run_job_manually.htm&release=264.0.0&type=5 "Execute a B2C Commerce job manually as needed.").
4. Configure your backend system to get the export file from the instance.