---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82f818fc2fe694f73eb5d79f0aa537c67ac46b727f6f2078eadc1ba6ac0407a8
title: Manage Data Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_data_extensions_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_extensions_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fac54153dd7d0c869322a1585339d68737f72a700f29db7adee031c3a3e2772c
description: In Marketing Cloud Engagement, a data extension is a table that contains data that you provide. Use data extensions to hold customer data, track loyalty points, collect tracking and usage data, and any other use case that requires you to store information in a table.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Manage Data Extensions

In Marketing Cloud Engagement, a data extension is a table that contains data that you provide. Use data extensions to hold customer data, track loyalty points, collect tracking and usage data, and any other use case that requires you to store information in a table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Basic</strong>, <strong>Pro</strong>, <strong>Corporate</strong>, and <strong>Enterprise</strong> editions.</td></tr></tbody></table>

## Create a Data Extension

When you create a data extension, you define its attributes, its data retention policies, and the fields it contains.

1. In Contact Builder, on the Data Extensions tab, click **Create**.
2. For Creation Method, select **Create from New**.
3. Specify the properties of the data extension.
    1. Enter a name and description for the data extension.
    2. Enter a unique external key to identify the data extension.
        
        If you don’t specify an external key, Contact Builder creates a unique key for you. You use this key to refer to the data extension in API calls, AMPscript functions, and SSJS functions.
    3. For Location, choose a folder to store the data extension in.
    4. To make the data extension eligible for message sends, select **Is Sendable**.
    5. To make the data extension eligible for test sends, select **Is Testable**.
    6. Click **Next**.
4. To enable the data retention feature, turn on Retention Setting. Otherwise, click **Next**.
5. If you enabled data retention, configure the retention policy.
    1. Specify which records to delete in the data extension at the end of the retention period.
        
        To delete individual records based on their creation dates without deleting the data extension, select **Individual Records**.
        
        To the data extension and all its records, select **All records and data extensions**.
        
        To delete all records in the data extension without deleting the data extension itself, select **All records**.
    2. Specify the time period for the retention policy.
        
        You can select a specific date, or a time period, such as 3 months or 7 days.
    3. Click **Next**.
6. Configure the fields in the data extension.
    1. For Name, enter a unique name for the field in the data extension.
    2. Select the type of data that the field contains.
    3. For Length, enter the maximum number of characters that the field can contain.
        
        You can specify a maximum length only for the Text and Decimal data types.
    4. To use the value of the field to identify unique records, select **Primary Key**.
        
        If you select this option, each item in the data extension must have a unique value for this field. After you create a data extension, you can’t modify the primary key fields. Don’t use a Date column as a primary key.
    5. To use a default value for the field if none is provided, enter the value in Default Value.
    6. To encrypt the contents of the field, select Encrypt Field.
        
        This option is available only for accounts with field-level encryption enabled. For more information about field-level encryption, contact your account executive.
    7. Repeat these steps for each field that you want to add to the data extension.
    8. If the data extension is sendable, specify how the data in the data extension is related to subscriber data. Next to Send Relationship, from the left dropdown menu, select a data extension field that corresponds to a subscriber value. Then, from the menu on the right, select whether the field corresponds to the subscriber key or the subscriber ID.
    9. Click **Create**.

## Copy a Data Extension

Duplicate a data extension by copying it. When you copy a data extension, Contact Builder creates a data extension with the same structure and properties as the original data extension. The new data extension doesn’t contain any of the records from the original data extension.

1. In Contact Builder, click **Data Extensions**.
2. Select the data extension to copy.
3. Click the **Duplicate** icon (![An icon that shows two overlapping documents, with a plus sign overlayed on top of them](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_copyde.png)) in the data extension window.
4. Enter a name and a description for the new data extension.
5. Enter the external key for the new data extension in the External Key field. This value must be unique.
6. To place the new data extension in a different folder, click **Change Location** and select the new location.
    
    If you don’t select a location, Contact Builder creates the data extension in the same location as the original data extension.
7. Save the data extension.

## Export a Data Extension

To create a data backup or load data into an external application, export a data extension to a file.

1. In Contact Builder, click **Data Extensions**.
2. Select the data extension to export.
3. Click **Export**.
4. Enter a file name for the export file.
5. Select a format for the export file.
6. Choose your export options.
    1. Choose whether to download the file directly or place it in an FTP location.
        
        If the export file is 20 MB or larger, you must use FTP.
    2. To receive notification when the export completes, enter an email address.
7. Click **Export**.

## Move a Data Extension

To keep your data extensions organized, you can move them to folders.

1. In Contact Builder, click **Data Extensions**.
2. Select the data extension to move.
3. Click **Change Location**.
4. Select the new location for the data extension.
5. After you select the new location, click **Change Location**.

## Edit a Data Extension

Modify the properties of a data extension, such as its name, external key, or fields.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_important.png)

Important Don’t modify a data extension that’s used as the entry source in an active journey. When a journey is activated, it uses a snapshot of the entry source data extension. If you add fields after the journey is activated, the journey doesn’t detect those fields. If your use case requires you to add a field to a data extension that’s used in an entry source, create a version of the journey that uses the updated data extension.

1. In Contact Builder, click **Data Extensions**.
2. Select a data extension to edit.
3. Next to the attribute you want to change, click **Edit**.
4. To edit the name or external key for the data extension, enter the new value in the appropriate field.
5. To modify an attribute, click ![Edit Attribute Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_editattribute.png).
6. To remove an attribute, click ![Delete Attribute Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/mc_contact_data/images/cab_deletede.png).
7. To add an attribute to a data extension, click **Create Attribute** button.
8. Save your changes.

## Delete a Data Extension

To remove a data extension and all of its records, you can delete it from Contact Builder. If the data extension has any data relationships, remove them in Data Designer before you try to delete.

1. In Contact Builder, click **Data Extensions**.
2. Select the data extension to delete, and then click **Delete**.
3. Review the warning about deleting data extensions.
4. Click **Delete**.

The data extension is moved to the Recycle Bin. You can restore a data extension in the Recycle Bin for up to 30 days after it’s deleted.