---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b827eb9d4d113105ea87d01e828fc8c16d59be61477d1eadb9ce36aee860f633
title: Export Documents in CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_export_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_export_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc2b9c8b2493f9fecb769d8071d1af2ad0e52ab97f7d779f4909e22ace258c06
description: The Document Export feature lets merchants export documents, such as finance contracts, as PDF files to their SFTP or FTP servers. By configuring an export job in CMS, you specify key details such as the destination and file naming. Contract files convert to PDF, transfer to Retail Cloud's backend, and forward to your specified server. You can also update or delete export jobs as needed.
products:
  - Commerce
release: "264"
---
# Export Documents in CMS

The Document Export feature lets merchants export documents, such as finance contracts, as PDF files to their SFTP or FTP servers. By configuring an export job in CMS, you specify key details such as the destination and file naming. Contract files convert to PDF, transfer to Retail Cloud's backend, and forward to your specified server. You can also update or delete export jobs as needed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Point of Sale plans to deprecate support for ExaVault. Merchants who still require a way to export documents are recommended to use the Document Export feature instead.

1. In CMS, navigate to **Feeds** | **Export Document.**
2. Configure the export as follows:
    1. Configuration Type: Select the type of export protocol (e.g., SFTP, FTP).
    2. Export Destination URL: Enter the full URL for the server where files will be exported (e.g., ftp://predictspring.exavault.com)
    3. Port: Specify the port number used for communication with the server (e.g., 22). Common port numbers include 21 for FTP and 22 for SFTP, but this may vary depending on your server configuration.
    4. Username: Provide the username required to log in to the export destination portal.
    5. Password: Enter the corresponding password for the export destination portal.
    6. Folder: Specify the folder path on the server where the exported files will be stored (e.g., /logs/cyclecount). Important: This path is case-sensitive and must match the directory structure on the server.
    7. File Name Suffix: Add a suffix to the exported file’s name for identification purposes (e.g., -daily-report).
    8. _(Optional)_ Send E-Receipt: Enable this option to send an email receipt for the order.![A dialog shows the options for document export.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_export_docs.xml.png)
3. Click **Update** to save the export configuration.
4. To delete the export, click **Delete**.