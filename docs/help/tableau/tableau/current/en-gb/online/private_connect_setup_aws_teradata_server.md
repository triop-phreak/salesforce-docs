---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bf96c365bb43db1ca3d8dd3e5ffd3d14bb4e749338e1b866f1b02130c0a59ca
title: Outbound Private Connect for Teradata Vantage On-Premises
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/private_connect_setup_aws_teradata_server.md
canonical_url: https://help.tableau.com/current/online/en-gb/private_connect_setup_aws_teradata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 641e93b8d601d22e1206f98397c148c933768fe7faccfb5caffb07f057b24ceb
description: Set up a private connection for Teradata Vantage On-Premise in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Teradata Vantage On-Premises

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/current/online/en-gb/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Setup: Tableau Cloud](https://help.tableau.com/current/online/en-gb/private_connect_setup_tableau_cloud.htm).

## Prerequisites

1. You have an AWS-hosted Teradata Vantage On-Premise server in a private subnet.
2. [Create a network load balancer to front the instance](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). If your Tableau Cloud site and your Teradata server instance are in different regions, make sure the load balancer is deployed in multiple AWS Availability Zones.
3. [Create a VPC endpoint service for the network load balancer](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). If your Tableau Cloud site and your Teradata server instance are in different regions, make sure your Tableau Cloud site’s region is in the endpoint service’s Supported Regions tab.

## Tableau Cloud Information for the Data Provider

The IAM ARN needs to be added as an allowed principal on the endpoint service in AWS.

To get the IAM ARN:

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Expand IAM Regions and ARNs.
5. Find the region for your Tableau Cloud site.
6. In the Actions menu (...), select Copy IAM ARN.

After you have copied Tableau Cloud’s IAM ARN, allow it as an allowed principal on the endpoint service as per the instructions in [Configure an endpoint service](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

## Data Provider Information for Tableau Cloud

Use the AWS Management Console or AWS CLI to get the endpoint service name needed for the Tableau Cloud Create Private Connection dialog.

## Alternative Approach

As an alternative to the high-level steps in the Prerequisites and subsequent sections, you can use the blog post [Enhance Agentforce data security with Private Connect for Salesforce Data Cloud and Amazon Redshift – Part 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) for information on configuring a private connection between Redshift and Salesforce Data Cloud. Adjust the instructions as described below to work with Teradata Vantage On-Premise server and Tableau Cloud instead.

From the blog post, follow the instructions in these sections completely:

- Create a security group for the Network Load Balancer
- Create a target group
- Create a load balancer

Then, from the ‘Create an endpoint service’ section of the blog post:

- Instead of steps 9–12, use the [Tableau Cloud Information for the Data Provider](#private-connect-info-for-data-provider) section above to get the IAM ARN.
- In step 14, use the IAM ARN in place of the Principal ID when adding allowed principals to the endpoint service.
- In step 15, note the endpoint service name.
- For step 17 and later, set up the private connection in Tableau Cloud as per [Private Connection Setup: Tableau Cloud](https://help.tableau.com/current/online/en-gb/private_connect_setup_tableau_cloud.htm).