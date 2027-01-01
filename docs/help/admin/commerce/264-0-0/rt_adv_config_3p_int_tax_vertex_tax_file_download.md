---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86eb5cf7e77ef33bbd39cdc8bc493642a03e549a11cdb740233ee2d91a276b2a
title: Schedule the Vertex Tax Rate File Download for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_tax_vertex_tax_file_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_tax_file_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbd50a0402761e9a59ed8282d754e385ad1b7ef713c7f9f192ac3da1453a8db4
description: Download the Vertex tax rate file manually or on a schedule so Point of Sale can calculate taxes while offline.
products:
  - Commerce
release: "264"
---
# Schedule the Vertex Tax Rate File Download for Point of Sale

Download the Vertex tax rate file manually or on a schedule so Point of Sale can calculate taxes while offline.

- Modern POS App Build: 10.2.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: Yes

This task applies to merchants supporting both online and offline transactions. For online transactions, taxes are calculated directly by Vertex, so a tax feed is not required. However, in offline mode, merchants must download the tax file from their Vertex portal and either upload the file manually or schedule it to run after a fixed interval.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note We currently support only U.S. offline taxes for Vertex.

## Manual Upload

1. Verify that the Tax Rates field mappings are correctly set, as shown in the screenshot below. To configure this, go to **Feeds** | **Field Mappings** | **Tax Rates**. Proper mapping is necessary due to the flat structure of the Vertex rate file.
    
    ![A diagram maps tax rate fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_tax_vertex_tax_rates.png)
2. Once successfully mapped, go to **Feeds** | **Manual Upload**.
3. Expand **Stores**.
4. To the right of **Tax Rates**, click **Upload**.

## Automated Upload

1. In CMS, go to **Feeds** | **Scheduled Upload**.
2. Create a schedule by clicking on the plus (+) icon and selecting **Tax Rates**.
3. Configure the date and time of the schedule by referring to [Scheduling Feeds](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_schedule.htm&release=264.0.0&type=5 "Schedule your data feeds in Point of Sale so that you have the most up-to-date data. Select a runtime that meets your business needs. Get advice on creating the schedule. When no longer needed, delete a schedule.").
4. Under **Feed Source Type**, select "SFTP."
5. Under **Host**, enter the host URL (for example, "predictspring.exavault.com").
6. Under **Username**, enter the username of your host portal.
7. Under **Password**, enter the password of your host portal.
8. Under **Folder Name**, specify the folder path (for example, "qashopnow/tax/dev")
9. Under **Filenames**, enter the file name.
10. (Optional) Click **Verify** after filling out the fields to verify the connection to the feed file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)
    
    Note By default, the Vertex scheduled job uses SFTP (Port 22) to retrieve files.
    
    ![A form with fields for feed source type, host, username, password, folder name, and filenames.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_tax_vertex_feed_details.png)