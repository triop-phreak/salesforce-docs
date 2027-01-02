---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b75cdd6809c0e7d0c32e7bb291ae400f3f58927060b081bac58e058eb0f0f846
title: Outbound Private Connect for Athena
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/en-gb/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3a10a41642600928b20f494d59039c2b4a7da68b3abac7ced45e473d2adf433
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Athena

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/current/online/en-gb/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Setup: Tableau Cloud](https://help.tableau.com/current/online/en-gb/private_connect_setup_tableau_cloud.htm).

## Prerequisites

- Your Tableau Cloud site and AWS-hosted data provider must be in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/current/online/en-gb/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Tableau Cloud Information for the Data Provider

Not applicable. Amazon Athena doesn't require endpoint service configuration. This means you don't have to get the Identity and Access Management (IAM) Amazon Resource Name (ARN) from Tableau Cloud and add it to the endpoint service.

## Data Provider Information for Tableau Cloud

Tableau Cloud requires an endpoint service name from Amazon Athena. Choose an endpoint service name for your site's region from the list at [Amazon Athena endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/athena.html). (Use the ‘endpoint’ column.)

Note: Reverse the domain name elements in order to make it fit the expected Endpoint Service Name format in Tableau Cloud's Create Private Connection dialog.

**Example**

- **From the [Amazon Athena endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/athena.html) page:**  
    Endpoint: athena.us-east-2.amazonaws.com
- **In the Create Private Connection dialog:**  
    Endpoint Service Name: com.amazonaws.us-east-2.athena