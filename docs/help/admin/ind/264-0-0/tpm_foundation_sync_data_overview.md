---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 919afbe87f314f3b5589cda46969dbdb71cce2e6cecf71f4bd1d1e0cda4b4ec9
title: Sync Data with CG Cloud Processing Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_sync_data_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48139c1c0dcdef1e428b24a45b33de6dc37fffeea0016ade39bbeee1c48674e6
description: Use SF Data Sync to replicate changed sales org, product, customer, and template data from your Salesforce org to Consumer Goods Cloud Processing Services, as a batch, continuously, or on a schedule.
products:
  - Consumer Goods
release: "264"
---
# Sync Data with CG Cloud Processing Services

Use SF Data Sync to replicate changed sales org, product, customer, and template data from your Salesforce org to Consumer Goods Cloud Processing Services, as a batch, continuously, or on a schedule.

When you create or edit data in your Salesforce org, the data must be updated in a processing service.

With SF Data Sync, you can choose the changed objects and sync the new data with the processing service. You can run the sync as a batch process, continuously, or at specified times.

When you make changes to these data, ensure that you sync the changes.

- Sales organization data: Includes objects such as Sales Organization, Business Year, Custom Period, and Custom Calendar.
- Product data: Includes objects such as Product, Product Hierarchy, Product Part, and Product Manager.
- Customer data: Includes objects such as Customer Extension, Customer Trade Org Hierarchy, and Customer Category Profile.
- Template metadata: Includes objects such as Promotion Templates and System Settings.
- Calculation data: Includes objects such as KPI Maps, Condition Search Group, Condition Search Rule, and Week Day Share Profile.

When you configure data sync from a Salesforce org to a processing service, the system replicates the objects in the Salesforce org in the processing service. When data is synced from a processing service to a Salesforce org, the system retrieves data from either shadow tables or the Salesforce writeback staging table to the objects in the Salesforce org. To sync data, the system triggers change handlers for all updated objects. For example, the system triggers the `Product Cache Refresh` change handler when you update the Product object. Change handlers automate the product filter cache update process, thereby reducing manual effort.

We recommend that you designate one user for syncing data with processing services. If multiple users are responsible for syncing data, make sure that all these users have the same field permissions for the objects that the data is synced for.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note SF Data Sync uses wildcard logic only for the Products object to discover fields dynamically at run time based on the TPM\_SF\_Data\_Sync\_Worker permission set. When SF Data Sync runs, it queries Salesforce metadata to identify the existing and accessible Products fields. The sync process includes only the fields marked as readable in this permission set. When you change a Products object's field data type, SF Data Sync detects the metadata change but checks only if the field names match. It doesn't automatically compare data types. This behavior causes sync errors.

- **[Manually Trigger the Data Type Update in the Processing Service](https://help.salesforce.com/s/articleView?id=ind.tpm_manually_update_datatype_change.htm&release=264.0.0&type=5)**  
    Resolve SF Data Sync errors after a Products object's field change by manually triggering a data type update in the processing service.
- **[Manually Initiate Sync](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_adhoc.htm&release=264.0.0&type=5)**  
    Manually sync or re-sync selected objects with CG Processing Service, or turn on continuous sync to run the process on a set schedule.
- **[Schedule a Sync Process](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_schedule_resync.htm&release=264.0.0&type=5)**  
    You can schedule the sync process to occur once every 24 hours. If you don’t schedule a sync process, the system syncs data at midnight by default.
- **[Schedule Server Processes](https://help.salesforce.com/s/articleView?id=ind.tpm_schedule_server_process.htm&release=264.0.0&type=5)**  
    To fulfill business processes, run the batch server processes available with the Trade Promotion Management package. These server processes manage recalculations for updates in interfaced data and require that the master data be loaded into the system. When you schedule the TPM Calculation chain, the server process runs Promotion Reorganization—cleaning up deleted or inactive promotions, Promotion Calculation, Account Product List, and Account Plan Add-Ons.