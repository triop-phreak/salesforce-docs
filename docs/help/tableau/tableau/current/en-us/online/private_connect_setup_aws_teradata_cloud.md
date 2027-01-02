---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82c78f181ed9ddbeddc7e3c1d113629dedfbb15cd04ec2dd3fb10a1d1cb94fc5
title: Outbound Private Connect for Teradata Vantage Cloud
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5de801c3d064c5a832521a120f5d8d87102ae9db74427fc16923391f5e0e45bc
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Teradata Vantage Cloud

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/current/online/en-us/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/current/online/en-us/private_connect_setup_tableau_cloud.htm).

Note: If you are migrating from Tableau Bridge, make sure the connection address isn't inside any Tableau Bridge domains that you have added to your tenant. Otherwise, you may run into routing issues. For more information, see [Remove Bridge domains](https://help.tableau.com/current/online/en-us/private_connect_migrate_from_bridge.htm#Remove).

## Prerequisites

1. You have access to a Teradata Vantage Cloud database.
2. You can contact a Teradata admin.
3. Your Tableau Cloud site and Teradata Vantage Cloud database are in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Your Teradata Cloud admin has performed the steps from the following sections of the Teradata documentation:

- [Set Up PrivateLink for AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (To get the account number to add to allowlisted accounts, see [Tableau Cloud Information for the Data Provider](#Tableau).)
- [Create Endpoints for AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Tableau Cloud Information for the Data Provider

The IAM ARN needs to be added as an allowed principal on the endpoint service in AWS. Your Teradata admin will also need Tableau's Account number for the AWS Region.

To get the IAM ARN:

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Expand IAM Regions and ARNs.
5. Find the region for your Tableau Cloud site.
6. In the Actions menu (...), select Copy IAM ARN.

After you have copied Tableau Cloud's IAM ARN, allow it as an allowed principal on the endpoint service per the instructions in [Configure an endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

To get the account number:

1. Paste the IAM ARN somewhere where you can see all of it (like a text editor).
2. Find the account number in the IAM ARN. It's the string of numbers in the middle. For example:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Account number: `012345678910`

Provide the account number to your Teradata admin.

## Data Provider Information for Tableau Cloud

After your Teradata Cloud admin has followed the steps in the Prerequisites section, they can provide you with the endpoint address. Use the endpoint address as the Endpoint Service Name in the Tableau Cloud Create Private Connection dialog.