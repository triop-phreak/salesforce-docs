---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77c60eeddff916a4ef3a021935a11495f749e5fa0f0ef2a7c2ced40f86eba933
title: Configure and Manage Export Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_export_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_export_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8043e5212b00af071694352e5323e3bd1b947894db9b2a86132c3f5be6f8f0b3
description: Use export jobs to extract data from Point of Sale by using Secure File Transfer Protocol (SFTP). Configure and schedule these jobs in CMS to automate data extraction, and monitor their progress in the Export Logs for timely, efficient data retrieval.
products:
  - Commerce
release: "264"
---
# Configure and Manage Export Jobs

Use export jobs to extract data from Point of Sale by using Secure File Transfer Protocol (SFTP). Configure and schedule these jobs in CMS to automate data extraction, and monitor their progress in the Export Logs for timely, efficient data retrieval.

#### See Also

- [_Salesforce Help:_ Manage Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage.htm&release=264.0.0&type=5 "Configure Point of Sale data feeds to manage and schedule the transfer of product, pricing, and inventory data. Managing feeds ensures accurate data synchronization between systems, such as exporting documents in CMS. You can manually run feeds, schedule them for automated updates, and implement multi-region feeds for global operations. You can also monitor feed pipelines and logs to identify and address any issues, and configure and manage export jobs for efficient data delivery.")

## Create and Schedule an Export Job

1. In CMS, go to **Feeds** | **Export Jobs**.
2. Click the + icon to create an export job.
3. Select the type of job.
4. Configure the rest of the fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">General</td><td class="slds-cell-wrap" style="vertical-align:top;"></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Active</td><td class="slds-cell-wrap" style="vertical-align:top;">Turn on to run this export. Not applicable for jobs that run only when you trigger them, such as Product Catalog Export.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Title</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter a descriptive title for this export.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Allow Instant Order Export</td><td class="slds-cell-wrap" style="vertical-align:top;">Turn on to run real-time order exports. This setting is available only for order exports.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Schedule</td><td class="slds-cell-wrap" style="vertical-align:top;"></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Schedule</td><td class="slds-cell-wrap" style="vertical-align:top;">Not applicable for jobs that run only when you trigger them, such as Product Catalog Export.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Destination</td><td class="slds-cell-wrap" style="vertical-align:top;"></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Protocol</td><td class="slds-cell-wrap" style="vertical-align:top;">Select FTP or SFTP. SFTP is the default.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Host</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the export destination portal URL.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Username</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter your username for the export destination portal.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Password</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter your password for the export destination portal.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Folder</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the export folder path.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Export File Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Select the export file type. CSV, TSV, and RetailNext formats include only limited subsets of order data. For full functionality, we recommend using JSON or XML formats.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Filename</td><td class="slds-cell-wrap" style="vertical-align:top;">Enter the export file name.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Add Header</td><td class="slds-cell-wrap" style="vertical-align:top;">Turn on to include a column header in the exported file.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">One Order Per File</td><td class="slds-cell-wrap" style="vertical-align:top;">Turn on to match the export file to the CMS file.</td></tr></tbody></table>

![A screenshot shows the settings for creating an export job.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_export_jobs_create.png)

## Run an On-Demand Export

Some export job types, such as Product Catalog Export, run only when you trigger them. These types don't include an Active toggle or a Schedule section, and they don't require field mapping. Every column in the product table exports automatically.

1. In CMS, go to **Feeds** | **Export Jobs**, and open the export job.
2. Click **Export Now**.
3. Confirm the export in the dialog that appears.

## Delete an Export Job

In CMS, admins with the [Feeds: Edit](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.") permission can delete inactive export jobs.

1. Highlight an inactive job.
2. Click the trash icon. ![A screenshot showing the delete icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_export_jobs_delete.png)
3. Confirm the deletion by entering Delete.

## View Export Logs

After you create export jobs, access their logs to check status—successful exports, failures, or jobs in progress.

1. In CMS, go to **Feeds** | **Export Logs**.
2. Under Export Type, select the type of job.![A screenshot shows logs of export jobs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_export_jobs_logs.png)

For inventory events, search by transfer ID and manually republish events as needed.![A screenshot shows logs of inventory events.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_export_jobs_inv_events.png)