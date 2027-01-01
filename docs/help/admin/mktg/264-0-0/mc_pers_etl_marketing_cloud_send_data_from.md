---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c25ba921c7fdcae9ddd72660ebae896d59cf1d39c407805bd7ad0554300f3212
title: Import ETL Data Feeds from Marketing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_marketing_cloud_send_data_from.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_send_data_from.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faea79ce6e215b74e4658eccde9356e1a357accf94ab19e2a6b82d973f098114
description: Use Marketing Cloud Personalization ETL data feeds to import data from Marketing Cloud Engagement. In Automation Studio, configure an automatic process to export data from data extensions and load them directly into Personalization. Before sending ETL data feeds from Marketing Cloud Engagement to Personalization, make sure to first create an SFTP account.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Import ETL Data Feeds from Marketing Cloud

Use Marketing Cloud Personalization ETL data feeds to import data from Marketing Cloud Engagement. In Automation Studio, configure an automatic process to export data from data extensions and load them directly into Personalization. Before sending ETL data feeds from Marketing Cloud Engagement to Personalization, make sure to first create an SFTP account.

1. **[Connect the Personalization SFTP to Marketing Cloud for ETL Data Feeds](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_connect_sftp.htm&release=264.0.0&type=5)**  
    In Engagement data extensions to Marketing Cloud Personalization.
2. **[Create a Source Data Extension in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_source_data_extension.htm&release=264.0.0&type=5)**  
    In CSV export files from Marketing Cloud Engagement data extensions into Marketing Cloud Personalization using ETL data feeds.
3. **[Load Data to a Source Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_source_data_extension_load.htm&release=264.0.0&type=5)**  
    Use a SQL query to retrieve data from other data extensions and standard views of Marketing Cloud Engagement, transform the data to the required format, and save it to the source data extension.
4. **[Define a Personalization ETL Data Feed Automation](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_load_automated.htm&release=264.0.0&type=5)**  
    In Automation Studio, configure an automation process to load CSV export files from Marketing Cloud Engagement data extensions to Personalization, and encode them using UTF-8.

#### See Also

- [Create an SFTP Account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&release=264.0.0&type=5 "Send and receive data from an automated platform safely and securely using ETL Integration. After you create an SFTP account, add the credentials to your FTP client.")