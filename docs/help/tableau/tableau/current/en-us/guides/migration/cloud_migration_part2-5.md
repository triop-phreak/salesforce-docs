---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d28c29fb17876f3364587168b1dca4e86a80d7cc8fa3f14d853f5e9fc1629f1
title: Migrate Virtual Connections
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/guides/migration/cloud_migration_part2-5.md
canonical_url: https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part2-5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f5af4128305728da3cff698401dd09580015c44e34d0fe6bcf78faf76d82707
description: You are in the Tableau Cloud Manual Migration Guide
---
[Skip to main content](#main-content)

# Migrate Virtual Connections

You are in the [Tableau Cloud Manual Migration Guide.](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm) This guide describes how to manually migrate Tableau Server deployments with fewer than 100 users to Tableau Cloud.

If your organization relies on virtual connections in Tableau Server, you must migrate those before proceeding. If you do not have virtual connections configured for Tableau Server, skip this procedure.

Migrating virtual connections from Tableau Server to Tableau Cloud is a manual process. You must recreate the virtual connection (or the published data source and virtual connection) on your Tableau Cloud site, replace the data source in each workbook with the new virtual connection, and then copy/paste any calculation formulas from the original workbook data source to the updated one.

**Step 1: Recreate and test the virtual connection on Tableau Cloud**

See [Create a Virtual Connection](https://help.tableau.com/current/online/en-us/dm_vconn_create_conn.htm).

**Step 2: Recreate published data sources built with the virtual connection**

You will need to recreate all published data sources that use the virtual connections:

1. Follow the procedure at [Use a Virtual Connection](https://help.tableau.com/current/online/en-us/dm_vconn_use.htm).
2. [Create a Published Data Source](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources.htm) in Tableau Cloud so that it exactly mirrors the original Server data source. The following details must match:
    - All fields in the original data source must exist in the new data source
    - Field names: case must also match
    - Measure and dimension must map from original to new fields
    - Default field settings. See [Edit Default Settings for Fields](https://help.tableau.com/current/pro/desktop/en-us/datafields_fieldproperties.htm).
3. Make note if Tableau Bridge is required for the data source.

**Step 3: Update workbooks to replace previous data sources**

Run the following procedure from Tableau Desktop for each workbook that you want to migrate to Tableau Cloud:

1. Sign in to Tableau Server, navigate to the workbook that you are migrating, and then download the workbook.
2. Within the workbook select **File > Close**. Do not close Tableau Desktop.
3. Sign out of Tableau Server: **Server > Signed into http://example > Sign out**. You will get a warning about signing out while connected to Tableau Server. Click **OK**.
4. Sign in to Tableau Cloud: **Server > Sign in > Tableau Cloud**.
5. From the Desktop home screen, select the workbook file to open it again.
    
    You will receive two _Unable to complete action_ error messages. Close the error messages. When the worksheet opens, it will display the _Worksheet Unavailable_ message. Do not edit the connection from the main window.
6. If you've already created a new published data source skip to Step 8. Otherwise, update the data source by navigating to **Data > New Data Source.**
    
    - Navigate to the new virtual connection that you created for this workbook, and then click **Connect**.
    - Open the original Tableau Server workbook and copy the formulas. Paste the formulas in the updated Cloud workbook.
7. Create a new data source that exactly matches the previous data source. Field names must match exactly.
8. Replace data source: On the Data tab, right-click the data source that you just created, and then click **Replace Data Source**. In **Replace Data Source** specify the correct source in the **Replacement** selector, and then click **OK**.
9. Right-click on the old data source and select **Close**.
10. To publish the data sources:
    - Separately to Tableau Cloud, select **Publish>Data Source>Data Source Name**.
    - Embedded in the workbook, select **Publish > Workbook**.

## Migration workflow

This guide is organized according to a step-wise process for migrating to Tableau Cloud:

1. [Plan Your Migration](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part1.htm)
2. [Create and Configure a Tableau Cloud Site](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part2.htm)
3. **You are here**: Migrate Virtual Connections
4. [Migrate Data Sources, Workbooks, and Prep Flows to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part3.htm#clou)
5. [Recreate Refresh Schedules for Tableau Cloud](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part4.htm)
6. [Configure Permission and Content Access for Migrated Users](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part5.htm)
7. [Add Remaining Users to Tableau Cloud](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part6.htm)
8. [End-User Migration Checklist](https://help.tableau.com/current/guides/migration/en-us/cloud_migration_part7.htm)