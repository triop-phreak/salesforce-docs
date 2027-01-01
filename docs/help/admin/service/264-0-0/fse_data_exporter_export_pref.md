---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d424f5da9a70e1220e66a964a79441cb79921d2e40ca183238fc19453638f7a
title: Configure Export Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fse_data_exporter_export_pref.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fse_data_exporter_export_pref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c264e14f2d4e0dd9b3d445e3972b4601eca949db7f6de83ca4ad9b6efbcc4203
description: Configure your export preferences.
products:
  - Field Service
release: "264"
---
# Configure Export Preferences

Configure your export preferences.

**» To configure your export preferences**:

1. **Select the backup file to export from.**
    
    Select the backup file you want to use: automatic or manual. The automatic backup file is created daily. The manual one is the most recent backup file that you created.
    
    When you select a backup file, it shows up in the Backup Version dropdown menu. For example, if you select a backup file on November 1, you’ll see two backup files on November 2. One will be titled Current-AutoBackup 2024-11-01 and the other will be an automatic backup file created on November 2.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/images/icon_note.png)
    
    Note In a Production environment, the Data Exporter tool shows the latest manual backup file in the dropdown menu. In a Sandbox environment, there are only manual backups.
    
    You can replace your backup file with a newer version by selecting it from the dropdown menu. The Data Exporter tool asks if you want to keep the previously exported object files or start over from scratch. For example, if you previously selected to export the Task and Assignment object files, but now want to change the backup file, The Data Exporter tool asks if you want to select those objects again so that the new export results include these objects.
    
    ![Export Preferences](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/data_exporter_export_preferences.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/images/icon_note.png)
    
    Note The Data Exporter tool doesn’t store previous versions of exported data. However, you can still download and keep those files in your local storage.
2. **Enter an encryption key.**
    
    Enter an encryption key to protect your data and to meet data security standards.
    
    When you select a manual backup file, enter the encryption key that you used to create a backup of your tenant. The encryption key has to follow the password standards required by the system (see the [FSE Administration and Configuration Guide](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000002L3Xj/rT0Ppl0azd9zB.CTA0ZkNfVWOoIDWxTi_I4DiWKXp7s)).
3. **Select the amount of data to export: full set or sample data.**
    
    When you export a sample set of 20 records, you can view your object files quickly without having to export large files. This saves time during the preliminary data assessment stage.
4. **Select whether to include Comma Separated Value (CSV) files for multivalue properties of objects.**
    
    When you include multivalue properties, an additional CSV file is created for each property.
5. **Select whether to transform boolean field values of an object to Salesforce Field Service (SFS) values.**
    
    When boolean field values are transformed, the CSV file shows the SFS values.
6. **Click Export.**
    
    While you wait for the export results, we prepare your backup file. We copy the backup file to an internal workspace and decrypt the data.
    
    ![Backup File Preperation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_clicksoftware_field_service_edge-264-0-0-production-enus/cc0671e5-9790-4bc7-b04a-272b96d78220/support_clicksoftware_field_service_edge/images/data_exporter_backup_file_prep.png)