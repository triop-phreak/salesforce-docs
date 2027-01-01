---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a42d45728fda09f82bd905ef660b087b07f4f82204bcd8a89b23ed15a4a7d598
title: Migrate Your Omni Global Auto Numbers to the Production Environment (Vlocity Industries Managed Packages and Custom Data Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_phase3_step2_migrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_phase3_step2_migrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4c7a865154f4fa7dba11c1fbcb0f08f51286e4812cd62ec37c33462ee245b37
description: Migrate your Omni Global Auto Numbers from your testing sandbox to the production environment to validate their configuration and behavior after migration.
products:
  - Omnistudio
release: "264"
---
# Migrate Your Omni Global Auto Numbers to the Production Environment (Vlocity Industries Managed Packages and Custom Data Model)

Migrate your Omni Global Auto Numbers from your testing sandbox to the production environment to validate their configuration and behavior after migration.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important Run the Omnistudio Migration Assistant in Migrate mode in your production environment only for Omni Global Auto Numbers.

1. Make sure your Omnistudio Migration Assistant tool is authenticated and active.
2. Run the Omnistudio Migration Assistant tool in Migrate mode:
    
    ```
    sfdx omnistudio:migration:migrate -u YOUR_ORG_USERNAME@DOMAIN.COM --only=autonumber
    ```
    
    Example: `sf omnistudio:migration:migrate -u asmith@sample.com --only=autonumber`
3. If multiple Omnistudio packages are found, select one of the packages by entering its number.
4. Enter y to confirm that all records listed in the **Assessment Status** column in the Assessment Report are marked as either **Ready for Migration** or **Warnings**.
    
    After the migration completes, a confirmation message appears indicating that the reports are ready for review. For example:
    
    ```
    Migration process for org <org_ID> is complete and reports are ready for review in the folder
            <local_folder_path>/migration_reports
    ```
    
    Where, `<local_folder_path>` represents the location on your machine where the migration reports are stored.
    
    The migration reports also appear in a new browser window.
5. Review the migration reports to make sure that all your Omni Global Auto Numbers show the **Successfully migrated** status. If there are any items that are marked as **Skipped**, review the items for any functional impacts. If there are items with the **Failed** status, contact Salesforce Customer Support.