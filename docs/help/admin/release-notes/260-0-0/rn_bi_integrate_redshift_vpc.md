---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bb3f2dbad0a6e852a23c735b854b90d423e1d433d0f52bd4d3745b633e6958d
title: Securely Connect Your Private Redshift Data to CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_bi_integrate_redshift_vpc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_integrate_redshift_vpc.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be55f3c1826a1faa6946ec0abe4fbed3cddbdce6dbe1a98b582c3d83b5b1ac42
description: Integrate data from your private Amazon Redshift data warehouse into CRM Analytics. Use a virtual private connection (VPC) to make sure that all data transfer happens over an internal network, bypassing the public internet for enhanced security and compliance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Securely Connect Your Private Redshift Data to CRM Analytics

Integrate data from your private Amazon Redshift data warehouse into CRM Analytics. Use a virtual private connection (VPC) to make sure that all data transfer happens over an internal network, bypassing the public internet for enhanced security and compliance.

**Where:** This change applies to CRM Analytics in Lightning Experience and Salesforce Classic. CRM Analytics is available for an extra cost in Enterprise, Performance, and Unlimited editions. Salesforce Private Connect is required.

**How:** From Setup, in the Quick Find box, enter Private, and select **Private Connect**. Create an outbound connection, and then on the Named Credentials page, create external and named credentials. In Data Manager, on the Private tab, create a connection for the Redshift Private Connector.

#### See Also

- [_Salesforce Help_: Amazon Redshift Private Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_redshift_vpc.htm&language=en_US)