---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28947c814ff8caea270a58ed4c6a0ccbd0a3b22b02c2c48e3b767f80c6f0cb07
title: Offline Feed Files Configuration and Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_feed_file_configuration_and_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_configuration_and_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af2e399a5fda44e67e8667779f01c1bd0210c8a575709e8ee39ba31ac7ade532
description: Enable store pricing and schedule jobs and logs to your offline product feeds so that you can access them later in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Offline Feed Files Configuration and Setup

Enable store pricing and schedule jobs and logs to your offline product feeds so that you can access them later in Point of Sale CMS.

## Enabling Store Pricing Offline Feeds

1. In CMS, go to **Store Management \\> Offline Configuration**.
2. Turn on **Enable Store Pricing** in Offline Product Feeds.
3. Save your changes.

## Job Scheduler

After you've enabled store pricing offline feeds, [Export Jobs](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_export_jobs.htm&release=264.0.0&type=5 "Use export jobs to extract data from Point of Sale by using Secure File Transfer Protocol (SFTP). Configure and schedule these jobs in CMS to automate data extraction, and monitor their progress in the Export Logs for timely, efficient data retrieval.") will be automatically created for both Full Product and Delta Product. To access them:

1. In CMS, go to **Feeds \\> Export Jobs**.
2. Jobs for **Offline Full Product** and **Offline Delta Product** will appear.
3. To change their scheduled time, hover over them, and select **Edit**.

## Logs

After an Export Job has run, you can view their logs, which include the number of exports and status. To access them:

1. In CMS, go to **Feeds \\> Export Logs**.
2. Under **Export Type**, select either **Offline Full Product** or **Offline Full Delta** to view their respective logs.

## Historical Offline Pricing

For app builds 9.0.1 and later, an additional price will be available in the offline file, which will be the lowest price for that store in the last \*X\* days. This will be a single value for each SKU at the specified store.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The lowest price in the last \*X\* days is for a given store and not across all stores of a given merchant.