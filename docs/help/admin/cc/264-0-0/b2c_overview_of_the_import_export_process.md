---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f525e126376dbbb1d308f1e986e716e9a106f8105243b0328507f556606c2aaa
title: Overview of the Import/Export Process in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_overview_of_the_import_export_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_overview_of_the_import_export_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2cccf4cba37931c5b550b5ff63e78158edb99f3e088cbff0e2f04c3e5c514a4
description: Follow a set of basic steps to import data into and export data from a B2C Commerce instance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Overview of the Import/Export Process in B2C Commerce

Follow a set of basic steps to import data into and export data from a B2C Commerce instance.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

For recurring imports and exports, configure batch jobs for both the file transfer and the import or export. See [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.").

## Basic Steps for Import

First, create an XML file that conforms to the B2C Commerce schema for that type of system object. See the [Import/Export Object Cheatsheet](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_object_cheatsheet.htm&release=264.0.0&type=5 "Learn about and access B2C Commerce object type-specific import and export capabilities.") for a list of all B2C Commerce objects and the schema files used to import them.

Second, transfer the XML file from the merchant backend system to a B2C Commerce instance. For staging or production instances, also set up a secure connection for the file transfer. Sandboxes don't require a secure connection.

Third, import the XML file into the instance database. Import the file manually in Business Manager, or create a job that uses an import job step. B2C Commerce provides import job steps for most standard imports. To load business objects into B2C Commerce, use the standard import job steps instead of custom logic in a custom job step. The standard import job steps handle large datasets, are fast and reliable, and use system resources efficiently.

## Basic Steps for Export

First, export the database objects to an XML file. The export file uses the same schema definition as the import file. Export manually in Business Manager, or create a job that uses an export job step. To automate data exports, schedule the job. B2C Commerce provides export job steps for most exports. Export job steps sometimes offer more precise object selection than Business Manager.

Second, transfer files from the instance to the merchant backend system. Use a secure connection when a standard such as the Payment Card Industry Data Security Standard (PCI DSS) or another backend system requires one.

#### See Also

- [Import/Export Methods in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_methods.htm&release=264.0.0&type=5 "B2C Commerce offers several ways to add data to or extract data from your instance database.")
- [Business Manager Import and Export Privileges in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_business_manager_import_export_privileges.htm&release=264.0.0&type=5 "Give B2C Commerce users the Business Manager permissions that they need for Site Import/Export, the Import/Export modules, WebDAV access, and import/export jobs.")
- [Import/Export Checklist in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_checklist.htm&release=264.0.0&type=5 "Plan, build, and maintain B2C Commerce import and export feeds through design, development on each instance type, and deployment.")

## Import/Export for Sandboxes

During B2C Commerce site development, each developer works in a separate sandbox. Configure one sandbox as a template, and then use Site Import/Export to copy its configuration and data to the other sandboxes. Import moves data only, not code.

You transfer data files from your local machine to the instance before you import them into the instance database. To push import files manually, use WebDAV or FTP to copy them to the Impex/src folder on the instance. See [Manually Add Files to Sandbox Instances in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_transferring_files_to_an_instance.htm&release=264.0.0&type=5 "Since primary instance group instances require WebDAV to use authentication, use WebDAV to move files manually on sandbox instances. The WebDAV interface supports binary files (plain XML) and compressed files."). To pull files onto the instance automatically, run a B2C Commerce file transfer script from a scheduled job. See [Automating File Transfer Through Scripts in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_file_transfer_through_scripts.htm&release=264.0.0&type=5 "Use B2C Commerce scripts to pull files into the cartridge.").

After you move the import files to your instance, use Business Manager to import them into the instance database. Set up your first sandbox with the configuration and data that your development team needs. Then use Site Export to export the site contents and configuration, and download the export to your developer machine.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can import some objects only by using Site Import/Export. Make sure that these objects exist before you run Site Import/Export. See [Site Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&release=264.0.0&type=5 "The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods)."). Don't export the users or permission settings of the site. Importing them overwrites the user and password information in the sandboxes that you're importing into.

Any other sandbox can then use Site Import to get the configuration and contents of the exported site. Use this process to create the initial sandboxes and to create a sandbox whenever you branch your code.

During development, import new product and price feeds directly into each sandbox by using the Import/Export feature. Each sandbox uses the same import files, but you import the files into each sandbox separately. To automate data imports, create jobs that use import job steps. These jobs prepare you for automatic data imports on staging and production instances. See [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.").

## Import/Export for Staging and Production

In the B2C Commerce primary instance group, scheduled jobs move data over a secure connection between backend systems and the staging and production instances. Import infrequent feeds into staging and replicate them to production. Import frequent feeds, such as price and inventory, into both instances.

Import infrequent feeds only into the staging instance, and then replicate them to the production instance. Use this approach to protect your production instance from any problems with the imported data. Some feeds need manual additions in Business Manager, such as web-only descriptions or other information. Make these additions in the staging instance, and then replicate the data to production. See [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.").

Staging and replicating data that changes frequently isn't practical. Instead, import frequent feeds directly into staging and production at the same time so that the instances stay in sync.

During development, import files manually in Business Manager. Later, automate file imports and exports by using jobs. For a production instance, which can have pricing or inventory changes as often as every 10 minutes, automation is often essential. Automate import and export feeds by using scheduled jobs that run import and export job steps. See [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.").

Add steps to your import job to add values to your import file, update search indexes automatically, or archive the import file. For business logic that the standard job steps don't cover, use a custom job step.

You can also export files from B2C Commerce for your backend systems. Export feeds that use the same B2C Commerce schema files as the import feeds, or create custom feeds by using a custom job step. Export data from your production instance to third-party or backend systems. Custom job steps can also change the export file format, add values, or process the file in other ways.

## Import/Export for Development Instances

B2C Commerce development instances typically don't use import or export because they're testing environments for production instances. Initially, run a Site Import/Export from the staging instance to the development instance. After the initial import/export, use data replication and code replication to update data and code in the development instance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To do the initial Site Import, use a job with the ImportSiteArchive job step. You can't initiate a Site Import from a Business Manager module.

For more about the import and replication methods, see [Site Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&release=264.0.0&type=5 "The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods).") and [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.").