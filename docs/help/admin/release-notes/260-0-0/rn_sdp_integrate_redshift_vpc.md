---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75ee78c47b67129a7fb3d4cd5f6411acafc0062fb7f6386dd4b7d9da0757ad24
title: Securely Connect Your Private Redshift Data to CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sdp_integrate_redshift_vpc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sdp_integrate_redshift_vpc.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3349ebb2e07722f52b740f88a2e404fcc1d1c97b4e14547cac7ad6968b05163
description: Integrate data from your private Amazon Redshift data warehouse into Salesforce Data Pipelines. Use a virtual private connection (VPC) to make sure that all data transfer happens over an internal network, bypassing the public internet for enhanced security and compliance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Securely Connect Your Private Redshift Data to CRM Analytics

Integrate data from your private Amazon Redshift data warehouse into Salesforce Data Pipelines. Use a virtual private connection (VPC) to make sure that all data transfer happens over an internal network, bypassing the public internet for enhanced security and compliance.

**Where:** This change applies to Salesforce Data Pipelines in Lightning Experience and Salesforce Classic. Salesforce Date Pipelines is available for an extra cost in Enterprise, Performance, and Unlimited editions. Salesforce Private Connect is required.

**How:** From Setup, in the Quick Find box, enter Private, and select **Private Connect**. Create an outbound connection, and then on the Named Credentials page, create external and named credentials. In Data Manager, on the Private tab, create a connection for the Redshift Private Connector.

#### See Also

- [_Salesforce Help_: Amazon Redshift Private Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_redshift_vpc.htm&language=en_US)