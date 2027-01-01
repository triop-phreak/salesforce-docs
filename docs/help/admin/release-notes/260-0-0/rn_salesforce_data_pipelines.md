---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 309b4e81b6cd5dee6d42d90acde25ae67934f7eaa9b91d1c3c47fa044785be09
title: Salesforce Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_salesforce_data_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_data_pipelines.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a56bcd34e8908b75821f9520886fb8ea2795c9c4558b790ee4b34b1da3025ff
description: Securely access your Amazon Redshift data by using a virtual private connection. Take advantage of OAuth functionality in your Microsoft Azure SQL Database connection.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Salesforce Data Pipelines

Securely access your Amazon Redshift data by using a virtual private connection. Take advantage of OAuth functionality in your Microsoft Azure SQL Database connection.

- **[Securely Connect Your Private Redshift Data to CRM Analytics](https://help.salesforce.com/s/articleView?id=release-notes.rn_sdp_integrate_redshift_vpc.htm&release=260&type=5)**  
    Integrate data from your private Amazon Redshift data warehouse into Salesforce Data Pipelines. Use a virtual private connection (VPC) to make sure that all data transfer happens over an internal network, bypassing the public internet for enhanced security and compliance.
- **[Use OAuth Security with Your Microsoft Azure SQL Database Connection](https://help.salesforce.com/s/articleView?id=release-notes.rn_sdp_integrate_azure_oauth.htm&release=260&type=5)**  
    Increase data security by connecting to Microsoft Azure SQL Database using OAuth 2.0 authentication. You can now provide Azure authentication values directly, eliminating the need for a separate external authentication provider setup.
- **[Upgrade to OAuth Security for Your Salesforce External Connections](https://help.salesforce.com/s/articleView?id=release-notes.rn_sdp_integrate_salesforce_external_oauth.htm&release=260&type=5)**  
    Increase data security by using OAuth 2.0 authentication with your Salesforce external input and output connectors. The SOAP `login()` API isn't supported after v64. To maintain data sync, you must upgrade all existing Salesforce external connections to use OAuth before the Winter ‘27 release.
- **[Accelerate Data Updates Using Unique IDs for External Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_sdp_integrate_user_primary_key_external.htm&release=260&type=5)**  
    Now you can specify an external object field as a unique ID to function as a primary key for that object. Use defined primary keys to update massive datasets in minutes by only processing changed records. For example, a nightly sync for a two-billion-row sales transaction object now processes only the 500,000 new or changed records instead of the entire dataset.