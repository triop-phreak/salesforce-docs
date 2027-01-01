---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc06d941b75353870ed194782d28895b1e9a075f10cbf20390beb91fcf93d15b
title: Restore Assist for Workday
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_workday_restore_assist.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_workday_restore_assist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1925821957106413c53089e27761afbf09b243eb9e38f61b0e89989c2207449
description: The Restore Assist offers a visual, interactive, experience that helps you identify and precisely correct only the unwanted changes to your SaaS data.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore Assist for Workday

The Restore Assist offers a visual, interactive, experience that helps you identify and precisely correct only the unwanted changes to your SaaS data.

## Restore Assist Compare View

On the Compare View summary line the record name and the two selected backups compared are displayed.

If you see a difference in the number of changed records written in your Backup History list, and after running a compare job, this is because Own doesn’t omit the data for the records with a null byte character.![Restore Assist Compare view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/br_workday_compare.png)

Click Download to download a CSV zip file of the records you selected. Depending on your selection, one CSV file of added, one CSV file of deleted, and two CSV files of changed records (old and new) download to your local device.

To display the Compare view run a Data Compare job.

1. Select a service.
2. Select the two backups that you wish to compare and run the compare job.
3. Once the job completes, navigate to the compare job in the Jobs tab.
4. Select the compare job.
5. Review the Smart Record Compare Report table.
6. Select the record to restore assist. The Compare view is displayed.

Not all reports are supported for restore assist.

## Filter Records

You can filter the Compare view based on field values.

1. In the Compare view, click **Filter**.
2. Click **\+ Add filter**.
3. Select the relevant record from the drop-down list.
4. Select one of the arguments from the drop-down list.
5. Enter the relevant data in the data field.
    
    Alternatively, click the three dots on the relevant field and select copy and paste the data in the field.
6. If required, Click **Add OR** and repeat to add more records.
7. Click the Filter icon.
    
    The filter is applied and the icon turns blue.
    
    Hover over any changed fields to view the New value and the Previous value.

After applying a filter on the records, when you click Download, the downloaded CSV zip file contains only the records you selected to filter.

## Undo Changes or Restore Data with Restore Assist for Workday

Restore Assist for Workday helps you revert changes or restore data. It's a safe and reliable way to do this, using tools that are part of your Workday environment. You can easily undo changes and go back to a previous version of your Workday setup.

1. Download old and new files both before and after the changes.
2. Use Workday's own built-in tools, specifically something like EIB, to carefully put the "old" data back into the system.