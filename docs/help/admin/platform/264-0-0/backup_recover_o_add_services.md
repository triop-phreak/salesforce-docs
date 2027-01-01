---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1f18051764a56d1779faba5d60d8fbf9fe272bfe0c248d4844e0c44552aed2b
title: Back Up Your Data with Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_add_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_add_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d3f24cf77b9faebb3589cbd0cb4d3303f5ed1bf0fcd1431abbd76b7ce662378
description: Safeguard your critical business information by adding a backup service to your account. Each service you add can back up Salesforce production data, production metadata, sandbox data, or sandbox metadata. Backups then run automatically, securing your data so it can be recovered.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Back Up Your Data with Backup & Recover for Salesforce

Safeguard your critical business information by adding a backup service to your account. Each service you add can back up Salesforce production data, production metadata, sandbox data, or sandbox metadata. Backups then run automatically, securing your data so it can be recovered.

Before you start, make sure that you're logged out of your Salesforce org.

1. On the Backup tab, click **New Service** and select **Salesforce**.
2. Select a service type:
    
    - Production Data
    - Production Metadata
    - Sandbox Data
    - Sandbox Metadata
    
    If you have Continuous Data Protection, select the service type:
    
    - Production Data
    - Sandbox Data
    
    1. Turn on Continuous Data Protection.
    2. In the Objects field, enter the Salesforce API names of objects you want to back up. API names are case-sensitive. For example:
        
        - Account
        - Contact
        - CustomObject\_c
        
        After you create a Continuous Data Protection Service, you can't modify the objects.
3. If you use a custom domain in Salesforce, click **Use Custom Domain** and enter your custom domain.
4. Click **Add Service**. You're prompted to authenticate with Salesforce, authorizing Own to access your org using OAuth. Authenticate an admin user that has the “Modify All Data” permission and at least Read Access to all standard and custom fields to make sure that the backups complete properly.
    
    Daily backups run automatically. You'll get an email after the first backup completes successfully.

- **[Services Page in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_services_screen.htm&release=264.0.0&type=5)**  
    On the Services page, you can see the status of your Salesforce backup services at a glance. Find text in a backup, or compare two backups to identify record changes.
- **[Backup Service Dashboard in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_service_dashboard.htm&release=264.0.0&type=5)**  
    The Backup Service Dashboard for Salesforce provides a compreshensive overview of a service. See how many records and files are backed up, find out which recent backups had issues, and visualize changes in objects over time.
- **[Backup History Tab in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_history_overview.htm&release=264.0.0&type=5)**  
    For each backup service, the Backup History tab provides an overview of all backups performed. See what type of backup was done, how long it took, and how many records and files were backed up.
- **[Backup Types in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_backup_types.htm&release=264.0.0&type=5)**  
    After you add a backup service, full backups and incremental updates run automatically for continuous data integrity. You can also run backups on demand.
- **[Schedule Automatic Backups in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_configure_auto_backups.htm&release=264.0.0&type=5)**  
    Specify the time to run Salesforce automatic backups, such as during off-peak hours, to minimize the impact on system performance.
- **[Run Backups On Demand in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_on_demand.htm&release=264.0.0&type=5)**  
    If a Salesforce automatic backup fails or you don't want to wait for the next scheduled backup, you can start a backup at any time. Back up the entire service or only specific objects.
- **[Weekly Backup Report in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_weekly_report.htm&release=264.0.0&type=5)**  
    The Weekly Backup Report surveys active Salesforce backup services from the last seven days. The report informs you of service successes, warnings, and errors. Use the report to take action and maintain awareness.
- **[Continuous Data Protection for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_cdp_overview.htm&release=264.0.0&type=5)**  
    Protect high-value or dynamic data and achieve near-zero Recovery Point Objectives (RPO) with Continuous Data Protection. Use minute-level backups to recover Salesforce data from a specific moment and visualize real-time changes with the Data Changes Tracker.
- **[Aborting a Running Backup in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_abort_overview.htm&release=264.0.0&type=5)**  
    If you discover errors during a Salesforce backup or want to modify the default options before the first backup is completed, you can stop a running backup.
- **[Essential Service Options in Backup & Recover for Salesforce](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_service_options.htm&release=264.0.0&type=5)**  
    Configure and optimize your Salesforce backup services to meet your business needs. For example, you can schedule automatic backups for off-peak hours, pause or archive a service, or set retention policies to comply with regulations.