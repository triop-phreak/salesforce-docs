---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efd1f6c5dd8f3869affc1313cabe07caa45864eeb9f2c7fcb7d511435217c8b8
title: Turn On the Product Feed for Google
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_google_feed_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd9973a503d378b6754531fa1857d2a75b7e772ec23b9c73e3c37e124f31a13
description: Turn on the daily sync to start generating and uploading your B2C Commerce product feed to Google. Before you turn on the daily sync, rigorously review the default field mappings and make any overrides.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Turn On the Product Feed for Google

Turn on the daily sync to start generating and uploading your B2C Commerce product feed to Google. Before you turn on the daily sync, rigorously review the default field mappings and make any overrides.

Also make sure that you:

- [Meet the Prerequisites](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_prerequisites.htm&release=264.0.0&type=5 "Before configuring a product feed integration, ensure your B2C Commerce site meets the requirements. The channel partner supplies the SFTP credentials that you enter in Business Manager to connect.")
- [Connect to Google](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_connect.htm&release=264.0.0&type=5 "Configure the SFTP connection between B2C Commerce and your channel partner (OpenAI or Google) to allow product feed uploads.")
- [Review and configure field mappings](https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_mapping.htm&release=264.0.0&type=5 "Configure how B2C Commerce product attributes map to Google feed fields using the field mapping interface.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The **Enable Daily Feed Sync** toggle doesn't appear until you connect to Google.

The **Enable Daily Feed Sync** toggle controls whether the Einstein feed generation job generates and uploads your product feed to Google. When turned on, B2C Commerce generates the feed daily and uploads it automatically.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **AI & Social Integrations** | **Google**.
2. Click **Catalog**, and turn on the **Enable Daily Feed Sync** toggle.

When the product feed sync to Google is turned on, the Einstein feed generation job generates your product feed according to its schedule and uploads it to Google via Secure File Transfer Protocol (SFTP).

The Google feed is generated as a single TSV file—Google doesn't support multi-shard uploads. The job writes the feed to the impex folder using the naming pattern `catalog-snapshot-<locale>-<timestamp>.tsv.gz`, where `<locale>` is the feed locale (such as `en_US`) and `<timestamp>` is the feed run time in the format `yyyyMMddHHmmss`. The job also writes a manifest file named `manifest-<locale>-<timestamp>.json` to the same folder that lists the feed file and the total product count.

The job writes the feed file and manifest to the impex folder at /src/feeds/google/<site>/. Delta (incremental) runs write to a delta subfolder in the same location. To view the files, in Business Manager, click App Launcher, select **Administration** | **Site Development** | **Development Setup**, click **Import/Export**, and then open src/feeds/google/<site>/.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The feed file name in the impex folder differs from the file name that Google receives. When the job uploads the feed over SFTP, it renames the file to `sf-<tenant>-<site>-snapshot.shard_001.tsv.gz`, where `<tenant>` is your realm ID. When you review the feed locally, look for the `catalog-snapshot-` file name.

**Manual Review Mode:** To generate and review the feed without uploading it to Google, turn off the **Google Feed SFTP Upload** feature switch. With this switch turned off, the job generates the feed and writes it to the impex folder, but doesn't upload it to Google. Review the `catalog-snapshot-<locale>-<timestamp>.tsv.gz` file and the `manifest-<locale>-<timestamp>.json` file at /src/feeds/google/<site>/. Once you're satisfied with the feed configuration, turn the switch back on to allow uploads.

To access the feature switch, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Feature Switches**. Search for "Google".