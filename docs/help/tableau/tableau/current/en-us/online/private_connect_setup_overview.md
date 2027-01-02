---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 513d6ae862352825bfb1a5248273d6d6a5481a9bb94c3103dd39ef0f6d3e8933
title: Outbound Private Connect
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_setup_overview.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_setup_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc08cb450670191bffb55036861bb3fb22b0c617b89c79545e162eadfbe91baa
description: Overview of the steps for setting up a private connection to AWS or Azure in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect

Outbound Private Connect allows cloud administrators to create secure, private, and dedicated connections between Tableau Cloud and data providers hosted in AWS (Amazon Web Services) or Microsoft Azure. Private connections to AWS are provisioned on top of AWS PrivateLink. Private connections to Azure are provisioned on top of Azure Private Link. In both cases, private connections use private IP address space, meaning that data traffic doesn't traverse the public internet. The private and secure nature of private connections addresses a key requirement of restricting data traffic to private networks.

![Private Connection Diagram, including private networks and the connection between them.](/tableau/current/en-us/online/en-us/Img/private_connect_diagram.png)

After the private connection is created and ready, creators use the connection address like any other database address in workbook and data source connection dialogs. Likewise, administrators and creators use the connection address when creating virtual connections.

## Supported data providers

Supported AWS data providers are:

- Athena
- Aurora MySQL
- Databricks
- Dremio
- Heroku Postgres
- MariaDB
- Microsoft SQL
- MySQL
- Oracle
- Palantir
- PostgreSQL
- Redshift
- Snowflake
- Teradata Vantage Cloud
- Teradata Vantage On-Premise

Supported Azure data providers are:

- Databricks
- Snowflake

A single Tableau Cloud site can use private connections to AWS, to Azure, or to both.

## Working with outbound private connections

Your ability to work with outbound private connections depends on your role:

- **Cloud administrators** create outbound private connections in Tableau Cloud Manager (TCM), and assign them to sites. They can also provide connection information to creators and the groups that support them.
- Site administrators have read-only access to information about the outbound private connections that are assigned to their site. They can also provide connection information to creators and the groups that support them.
- Creators use outbound private connections to securely connect to data stored in AWS or Azure. Using an outbound private connection in a workbook, data source, or virtual connection is as simple as using a regular, non-private connection, except the creator uses a special connection address provided by the site administrator or cloud administrator. The data traffic doesn't traverse the public internet, but is instead restricted to private connections between Tableau Cloud and your cloud provider.

## Example use cases

### Scenario 1: Avoid public internet

Your organization's data is in Snowflake. Network security policy prevents Tableau Cloud from reaching the Snowflake data over the public internet.

**With Outbound Private Connect**

You create an outbound private connection between your Tableau Cloud site and your Snowflake data. Data travels securely and privately between Tableau Cloud and Snowflake, without traversing the public internet.

### Scenario 2: Migrate from bridge, use private address space

Your organization's data is in Redshift. Network security policy requires Tableau Cloud to reach the Redshift data using private IP addresses, so you use Tableau Bridge to connect to it. Tableau Bridge is free, but has management overhead.

**With Outbound Private Connect**

You create an outbound private connection between your Tableau Cloud site and your Redshift data. Data now travels securely and privately between Tableau Cloud and Redshift, using private IP addresses, without traversing the public internet, and without the need for Tableau Bridge. Management is simpler using Outbound Private Connect. Cost is determined by your contract.

For information on migrating to Outbound Private Connect from Bridge or Data Connect, see [Migrate from Tableau Bridge to Outbound Private Connect](https://help.tableau.com/current/online/en-us/private_connect_migrate_from_bridge.htm).

## Licensing and Billing

Private Connect add-on licenses are available on Tableau Cloud with the Tableau Enterprise edition, the Tableau Cloud+ edition, or the Tableau+ Bundle.

For information on Private Connect licensing, pricing, and billing, see [Private Connect Licensing](https://help.tableau.com/current/online/en-us/license_product_keys.htm#private-connect-licensing).

## High-level setup overview

The components of an outbound private connection depend on the cloud provider.

### AWS

An outbound private connection to AWS consists of:

- the data provider (hosted at AWS)
- the endpoint service (AWS)
- the endpoint (Tableau Cloud)

For outbound private connections to Athena, Heroku Postgres, and Teradata Vantage Cloud, your Tableau Cloud site and AWS-hosted data provider must be in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

#### Data provider and AWS components

The AWS-hosted data provider and AWS endpoint service are configured in AWS.

In the case of most AWS-hosted data providers, the AWS endpoint service needs to explicitly allow the connection from your Tableau Cloud site. The AWS endpoint service identifies your Tableau Cloud site using an Identity and Access Management (IAM) Amazon Resource Name (ARN) for its region.

To allow access, the AWS endpoint service needs Tableau Cloud's IAM ARN added to the list of allowed principals.

#### Tableau Cloud component

The Tableau Cloud end of the outbound private connection is configured in Tableau Cloud Manager (TCM).

Tableau Cloud needs the AWS endpoint service name. Tableau Cloud may also need custom address information about the endpoint service if the data provider requires it.

#### Typical set up steps for AWS

The _typical_ process to set up an outbound private connection to AWS is:

1. **AWS**: Set up the data provider and create the endpoint service. (You may need to rely on a third party. More details are in the specific topics for individual data providers under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).)
2. **TCM**: Get the Tableau Cloud IAM ARN for the region.
3. **AWS**: Add the Tableau Cloud IAM ARN as an allowed principal on the endpoint service. (You may need to rely on a third party. More details are in the specific topics for individual data providers under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).)
4. **AWS**: Get the endpoint service name.
5. **TCM**: Create the outbound private connection using the AWS endpoint service name. (A custom connection address may also be required or allowed. More details are in the specific topics for individual data providers under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).)

Exceptions to the typical set up process depend on the data provider, and are in the specific topics for individual data providers under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm).

After both ends are configured correctly and the private connection is ready, creators can use the private connection to connect securely and privately to the AWS-hosted data provider.

### Azure

An outbound private connection to Azure consists of:

- the data provider (hosted at Azure)
- the private endpoint that Tableau Cloud requests, which you approve or authorize in Azure or in the data provider
- the private connection (Tableau Cloud)

Outbound private connections to Azure are available for Tableau Cloud sites in certain regions. See [Supported regions](https://help.tableau.com/current/online/en-us/private_connect_setup_azure.htm#supported-regions).

For Azure, you don't add a Tableau Cloud IAM ARN to an endpoint service. Instead, you give Tableau Cloud Manager identifying information about your data provider's private link configuration. Then you approve or authorize the private endpoint that Tableau Cloud requests. The information you need and where you approve the endpoint depend on the data provider. For the typical steps and the details, see [Outbound Private Connection Set Up: Azure](https://help.tableau.com/current/online/en-us/private_connect_setup_azure.htm).

## Create your outbound private connection

To create and configure an outbound private connection for your sites:

1. See the subtopic for your data provider under [Outbound Private Connection Set Up: AWS](https://help.tableau.com/current/online/en-us/private_connect_setup_aws.htm) or [Outbound Private Connection Set Up: Azure](https://help.tableau.com/current/online/en-us/private_connect_setup_azure.htm).
2. See the topic [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/current/online/en-us/private_connect_setup_tableau_cloud.htm).

## Other articles in this section