---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b501cc524edd87f3f461fe016fecfc193d4cf667401c1a14b365aa9d87b5754d
title: Troubleshoot the Guided Transfer Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d0d509d4864da05bd3ff98c86ebc2238bae868645f41bda7202e2ad3b7d9ce8
description: Find causes and resolutions for common issues when you connect your Marketing Cloud Personalization dataset, deploy metadata, or send your sitemap during a guided transfer.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Troubleshoot the Guided Transfer Process

Find causes and resolutions for common issues when you connect your Marketing Cloud Personalization dataset, deploy metadata, or send your sitemap during a guided transfer.

  
| Issue | Cause | Resolution |
| --- | --- | --- |
| Deploy actions are unavailable. | The dataset isn’t connected to the org. | Establish the Salesforce connection. When the panel shows **Connected**, return to the **Deploy** step. |
| Error message: Configure an S3 Destination in the Authenticate step, or uncheck "Include S3 connection and streams", to deploy metadata. | You selected the **Include S3 connection and streams** option, but no Amazon S3 destination is configured. | Configure an Amazon S3 destination, or deselect **Include S3 connection and streams**. Then deploy. |
| The **Data Space** menu shows a status of unavailable or displays an error. | The saved data space no longer exists in the org, or the list of data spaces didn’t load. | Click **Retry**, or select a data space that exists in the org. |
| Error message when you send the sitemap: No Website & Mobile App web connector was found for this dataset in Data Cloud | The metadata deployment hasn’t created the web connector. | Deploy your metadata for the dataset, and then send the sitemap again. |
| No events appear in Data 360 after you publish the sitemap. | Your website isn’t loading the converted sitemap yet, or no qualifying page views have occurred. | Confirm that the sitemap is live on your site, visit a page that the sitemap covers, and wait several minutes for events to reach the DMOs. |
| The converted sitemap looks incomplete. | The source sitemap uses patterns that the converter can’t map automatically. | Review the conversion report, and manually repair the flagged sections before you send the sitemap. |

#### See Also

- [Get Started with Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_pers_learning_map.htm&release=264.0.0&type=5 "Use your Marketing Cloud Personalization data in Data 360 to create and deploy personalized content using Salesforce Personalization.")
- [Troubleshooting Your Sitemap Conversion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_troubleshooting.htm&release=264.0.0&type=5 "We’ve outlined many of the modifications the sitemap converter tool makes to a Marketing Cloud Personalization sitemap during conversion. When reviewing changes to your converted sitemap, use this information as general guidance to locate areas requiring manual intervention or added attention.")
- [Transferring Marketing Cloud Personalization Metadata Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_metadata_transfer.htm&release=264.0.0&type=5 "Transfer Marketing Cloud Personalization data model to Data 360 with the assistance of the data model download tool. This purpose-built tool generates a .zip file of your Marketing Cloud Personalization catalog model as Data 360 metadata. You can then use this file to transfer metadata to Data 360 using data kit deployment.")
- [Transferring Marketing Cloud Personalization Catalog Data Using the Legacy Export Tools](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_catalog_data_transfer.htm&release=264.0.0&type=5 "To assist with transferring catalog item data to Data 360, we have added a tool to extract your catalog data from Marketing Cloud Personalization.")