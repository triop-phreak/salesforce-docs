---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65aa5592c13ed1c59f4a85f7b4b8926fe4509d99f602c1a76876e0aeb4aafab4
title: Reactivate Custom Calendar After Cloning a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_reactivate_custom_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_reactivate_custom_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c37f0cb7ea03073ff3f25aea01ef30840b226eafd85e5335f7fe14c2c5f58145
description: When you create or refresh your sandbox without cloning the data, and if your sales organization has custom calendar and business years, then reactivate the custom calendar on Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Reactivate Custom Calendar After Cloning a Sandbox

When you create or refresh your sandbox without cloning the data, and if your sales organization has custom calendar and business years, then reactivate the custom calendar on Salesforce.

1. [Run SFDatasync](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_overview.htm&release=264.0.0&type=5 "Use SF Data Sync to replicate changed sales org, product, customer, and template data from your Salesforce org to Consumer Goods Cloud Processing Services, as a batch, continuously, or on a schedule.").
2. Deactivate the Cannot\_Change\_Custom\_Calendar validation rule.
    1. In Setup, from the Object Manager, select **Sales Organization**.
    2. Click **Validation Rules**.
    3. Click the **Cannot\_Change\_Custom\_Calendar** validation rule.
    4. Click **view this page in Salesforce Classic**, and then click **Edit**.
    5. Deselect **Active**, and save your changes.
3. Update the sales organization record.
    1. Go to Developer Console.
    2. Run a query for the sales organization record, and the Custom Calendar and Activated Business Years fields.
    3. Update the Activated Business Years value to false, and save your changes.
    4. Delete the entry from the Custom Calendar field, and then save your changes.
4. Reactivate the custom calendar and business year for the sales organization.
    1. From the App Launcher, find and select **Sales Organization**.
    2. Click **Activate Custom Calendar**.
    3. Enter the custom calendar, and click **Confirm**.
    4. Click **Activate Business Year**.
5. Reactivate the Cannot\_Change\_Custom\_Calendar validation rule.
    1. In Setup, from the Object Manager, select **Sales Organization**.
    2. Click **Validation Rules**.
    3. Click the **Cannot\_Change\_Custom\_Calendar** validation rule.
    4. Click **view this page in Salesforce Classic**, and then click **Edit**.
    5. Select **Active**, and save your changes.