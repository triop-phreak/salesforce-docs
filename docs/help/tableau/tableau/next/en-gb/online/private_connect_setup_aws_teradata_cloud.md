---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f49eebe381150c6eed3ca55661a7d94b9258e5eef12ad8b5d7212c775057f19
title: Outbound Private Connect for Teradata Vantage Cloud
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c556a680c16f02134d8db1ff6714ec6eac2edfd279ffcfc64819f31f091468b5
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Teradata Vantage Cloud

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Setup: Tableau Cloud](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_tableau_cloud.htm).

## Prerequisites

1. You have access to a Teradata Vantage Cloud database.
2. You can contact a Teradata admin.
3. Your Tableau Cloud site and Teradata Vantage Cloud database are in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/v0.0/online/en-gb/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Your Teradata Cloud admin has performed the steps from the following sections of the Teradata documentation:

- [Set Up PrivateLink for AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (To get the account number to add to allowlisted accounts, see [Tableau Cloud Information for the Data Provider](#Tableau).)
- [Create Endpoints for AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Tableau Cloud Information for the Data Provider

The IAM ARN needs to be added as an allowed principal on the endpoint service in AWS. Your Teradata admin will also need Tableau’s Account number for the AWS Region.

To get the IAM ARN:

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Expand IAM Regions and ARNs.
5. Find the region for your Tableau Cloud site.
6. In the Actions menu (...), select Copy IAM ARN.

After you have copied Tableau Cloud’s IAM ARN, allow it as an allowed principal on the endpoint service as per the instructions in [Configure an endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

To get the account number:

1. Paste the IAM ARN somewhere where you can see all of it (like a text editor).
2. Find the account number in the IAM ARN. It’s the string of numbers in the middle. For example:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Account number: `012345678910`

Provide the account number to your Teradata admin.

## Data Provider Information for Tableau Cloud

After your Teradata Cloud admin has followed the steps in the Prerequisites section, they can provide you with the endpoint address. Use the endpoint address as the Endpoint Service Name in the Tableau Cloud Create Private Connection dialog.