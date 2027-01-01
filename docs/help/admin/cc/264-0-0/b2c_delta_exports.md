---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7764ffd1a1aace56e6d95e5e0fabdc6556714c8b41bcd5408880f43a821803bf
title: Delta Exports in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_delta_exports.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_delta_exports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ce058a1ac7f5388d6bf81a5e47100cdf479df56960de54a640c47ee23e5e2e0
description: Delta exports contain only the data that changed since the previous export, including deletions. That way, downstream systems such as Order Management don't process full datasets.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Delta Exports in B2C Commerce

Delta exports contain only the data that changed since the previous export, including deletions. That way, downstream systems such as Order Management don't process full datasets.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Delta exports are available for catalog data exported to Order Management. Each delta export includes all changes since B2C Commerce generated the previous export data file, including object deletions. If changes occur during an export, the next export includes them. To export the data to multiple consumers, specify multiple WebDAV paths.

To enable this feature, contact Salesforce Support to activate its feature switch.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Delta Exports feature requires the Change Log feature to be active, which can cause a slight (<5%) database performance penalty. This penalty affects update and delete transactions on any entity types that you can select for delta exports (not only the types selected).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To include changes that reach production through replication, also activate the Change Log Replication feature switch. Activate the Delta Exports, Change Log, and Change Log Replication switches in both staging and production.

## Available Business Entity Types

B2C Commerce delta exports are available only for these business entity types:

- Global stageable types, with deltas for a specific container:
    - Catalogs
    - Shared Libraries
    - Price Books
    - Global Metadata
- Site-specific stageable types, with deltas for a specific site:
    - Stores
    - Campaigns and Promotions
    - Coupons
- Transactional types:
    - Customer Lists
    - Custom Objects

## Delta Export Limitations

- The initial run of a delta export job only includes changes that occurred since you activated the change log. It isn’t a full data export.
- Delta export data is always in the standard B2C Commerce export format. B2C Commerce names each exported data file xxxxxx.zip. The xxxxxx is a 6-digit number that starts at 000001 and increments with each successful run of the export job. B2C Commerce also creates a matching metadata file, xxxxxx.meta. You don’t need the metadata file.
- You can configure delta exports only for entity types and containers (for example, products that belong to a particular catalog). You can’t configure them for a subset of a type (for example, products with certain characteristics).
- When you configure delta exports for a specific container, the delta doesn’t include deletion of that container. For example, suppose you export deltas for the contents of a price book, and then you delete that price book. The next delta export file doesn’t include any data about that price book or its contents. Delta export data does include other entity deletions.
- Delta export data depends on the change log. Because the default retention time for the change log is 7 days, configure delta exports to occur at least one time every 7 days. If more than 7 days elapse between delta exports, then you miss any changes older than 7 days.
- B2C Commerce doesn't track whether consumers read the exported data. To know whether the data was read, check on the consumer side.

## Delta Export Job Details

The B2C Commerce Delta Exports page lists all delta export jobs with this information:

- Name: The name of the delta export job.
- Profile: The number of entities included in the export data.
- Consumers: A list of all consumers receiving the export data.
- Enabled/Next Run: If the job is enabled, the date and time of the next scheduled run. If it isn’t enabled, "No."
- Last Run: The date and time of the most recent run.

To open the Details form for a job, click the job name. You can edit any field except the job name. The form includes these tabs:

- General: The consumers and entities assigned to the job.
- Schedule: The job schedule and status, as well as the **Enabled** checkbox.
- History: A list of the 20 most recent runs of the job. The list leaves out runs that B2C Commerce skipped because nothing changed since the previous run. To open the standard Job History page, click **Full History**.
- Consumer: name: A link to the WebDAV folder that contains data files for the consumer. A separate tab appears for each consumer of the job.
- Status: The 10 most recent log messages for the job.

#### See Also

- [Set Up Partial Syncs for B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_set_up_delta_feeds.htm&language=en_US)

## Configure Delta Exports in B2C Commerce

Configure delta exports in Business Manager to export changed entities as deltas rather than as full datasets.

Ask Salesforce Support to activate the Delta Exports and Change Log feature switches. To include changes from data replication, also ask for Change Log Replication.

1. From the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), find and select **Administration** | **Site Development** | **Delta Exports**.
    
    The page shows a list of all existing configured delta exports.
2. Click **New**.
3. In **Name**, enter a name for the job, and click **Create**.
    
    B2C Commerce uses the name in the WebDAV paths for the export files, so don't use special characters. The name can be up to 22 characters.
    
    The job's General, Schedule, History, and Status tabs appear.
4. In **Consumers**, enter one or more consumer names, separated by commas.
    
    B2C Commerce creates one export data file for each consumer. The consumer names become part of the WebDAV paths for the export files, so don't use special characters. This field accepts up to 22 characters, including commas.
5. **Optional:** To include the base product and all its variations when a variation changes, select **Export Full Base Products**.
    
    By default, when you change or delete a variation product, the delta export data includes only that variation product. This setting affects only product entities.
6. Select one or more entity types to include in the delta export, and click **Apply**.
    
    The form gains a tab for each consumer.
7. Select the **Schedule** tab.
8. Set a start date and time by using the **From** and **at** controls.
9. Set a recurrence frequency by using the **Every** controls.
    
    Schedule the delta export job to run at least one time every 7 days, or it misses older changes. If the associated entities haven’t changed since the previous run, B2C Commerce skips that run.
10. Select **Enabled**.
11. Click **Apply**.
    
    B2C Commerce sets the job schedule.
12. **Optional:** To queue the job to run one time now, click **Run Now**.