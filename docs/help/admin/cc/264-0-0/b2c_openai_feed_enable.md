---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1df8e314dc583890496af03d1f4dd601e526e6730aa2a7fe87404042e78d77c1
title: Turn On the Product Feed for OpenAI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_openai_feed_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_openai_feed_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6d9fbef10883ea73af5b6f50ff93e943995e14dd6c3ef0dc85c1d1b1d7096d2
description: Turn on the daily sync to start generating and uploading your B2C Commerce product feed to OpenAI. Before you turn on the daily sync, rigorously review the default field mappings and make any overrides.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Turn On the Product Feed for OpenAI

Turn on the daily sync to start generating and uploading your B2C Commerce product feed to OpenAI. Before you turn on the daily sync, rigorously review the default field mappings and make any overrides.

Also make sure that you:

- [Meet the Prerequisites](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_prerequisites.htm&release=264.0.0&type=5 "Before configuring a product feed integration, ensure your B2C Commerce site meets the requirements. The channel partner supplies the SFTP credentials that you enter in Business Manager to connect.")
- [Connect to OpenAI](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_connect.htm&release=264.0.0&type=5 "Configure the SFTP connection between B2C Commerce and your channel partner (OpenAI or Google) to allow product feed uploads.")
- [Review and configure field mappings](https://help.salesforce.com/s/articleView?id=cc.b2c_openai_feed_mapping.htm&release=264.0.0&type=5 "Configure how B2C Commerce product attributes map to OpenAI feed fields using the field mapping interface.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The **Enable Daily Feed Sync** toggle doesn't appear until you connect to OpenAI.

The **Enable Daily Feed Sync** toggle controls whether the Einstein feed generation job generates and uploads your product feed to OpenAI. When turned on, B2C Commerce generates the feed daily and uploads it automatically.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **AI & Social Integrations** | **OpenAI**.
2. Click **Catalog**, and turn on the **Enable Daily Feed Sync** toggle.

When the product feed sync to OpenAI is turned on, the Einstein feed generation job generates your product feed according to its schedule and uploads it to OpenAI via Secure File Transfer Protocol (SFTP).

The job writes the feed to the impex folder as one or more shard files, where each shard contains up to 500,000 products. There's no limit on the number of shards. In the impex folder, the shard files use the naming pattern `catalog-snapshot-<locale>-<timestamp>.shard_<nnn>.csv.gz`, where `<locale>` is the feed locale (such as `en_US`), `<timestamp>` is the feed run time in the format `yyyyMMddHHmmss`, and `<nnn>` is the three-digit shard number (`001`, `002`, and so on). The job also writes a manifest file named `manifest-<locale>-<timestamp>.json` to the same folder that lists every shard file and the total product count.

The job writes the feed files and manifest to the impex folder at /src/feeds/openai/<site>/. Delta (incremental) runs write to a delta subfolder in the same location. To view the files, in Business Manager, click App Launcher, select **Administration** | **Site Development** | **Development Setup**, click **Import/Export**, and then open src/feeds/openai/<site>/.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The feed file names in the impex folder differ from the file names that OpenAI receives. When the job uploads the feed over SFTP, it renames each shard to `sf-<tenant>-<site>-snapshot.shard_<nnn>.csv.gz` and adds an empty `__COMPLETE` marker file to indicate that all shards are uploaded. When you review the feed locally, look for the `catalog-snapshot-` file names.

**Manual Review Mode:** To generate and review the feed without uploading it to OpenAI, turn off the **Enable OpenAI Feed SFTP Upload** feature switch. With this switch turned off, the job generates the feed and writes it to the impex folder, but doesn't upload it to OpenAI. Review the `catalog-snapshot-<locale>-<timestamp>.shard_<nnn>.csv.gz` shard files and the `manifest-<locale>-<timestamp>.json` file at /src/feeds/openai/<site>/. Once you're satisfied with the feed configuration, turn the switch back on to allow uploads.

To access the feature switch, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Feature Switches**. Search for "OpenAI".