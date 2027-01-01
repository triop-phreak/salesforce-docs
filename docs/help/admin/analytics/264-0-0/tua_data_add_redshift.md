---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2793f047529f8dd1e7cf4690b3bf8e1aecb72f7c237ec8edffda77556d3ee1a5
title: Connect to Amazon Redshift
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_redshift.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_redshift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dad33d01c9f2ccee74eb9bc013fdc350b98d5569b5d555d06a989d8e2f7c032e
description: Bring your Redshift data into Tableau Next with the Redshift connector.
products:
  - Tableau Next
release: "264"
---
# Connect to Amazon Redshift

Bring your Redshift data into Tableau Next with the Redshift connector.

## Connect to Amazon Redshift

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the Amazon Redshift connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

 
|   |   |
| --- | --- |
| Connection Name | Identifies the connections. Use a convention that lets you easily distinguish between different connections. |
| Use Private Connect | Optional. Select to connect through Private Connect. |
| Database | Enter the name of the database. |
| Redshift AWS Region | Optional. Enter the AWS Region that hosts the Redshift database. |
| Connection URL | Enter the JDBC URL of the provisioned Redshift cluster. |
| Username | Enter the username for the account. |
| Password | Enter the password for the account. |