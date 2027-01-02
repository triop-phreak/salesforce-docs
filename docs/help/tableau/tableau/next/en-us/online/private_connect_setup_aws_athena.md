---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1821f7ab04e29bb856a87697dfac47afc7f2873b3c1d2bc84fce12c7c3fe204d
title: Outbound Private Connect for Athena
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/v0.0/online/en-us/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bed07bf131bd2830f5513f7c5d87b9377be5b640061dc1e74fbd8e45f5f5acc
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Athena

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/v0.0/online/en-us/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/v0.0/online/en-us/private_connect_setup_tableau_cloud.htm).

Note: If you are migrating from Tableau Bridge, make sure the connection address isn't inside any Tableau Bridge domains that you have added to your tenant. Otherwise, you may run into routing issues. For more information, see [Remove Bridge domains](https://help.tableau.com/v0.0/online/en-us/private_connect_migrate_from_bridge.htm#Remove).

## Prerequisites

- Your Tableau Cloud site and AWS-hosted data provider must be in the same AWS region. For a table that includes Tableau Cloud pods and associated regions, see [IP Addresses for Tableau Cloud](https://help.tableau.com/v0.0/online/en-us/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Tableau Cloud Information for the Data Provider

Not applicable. Amazon Athena doesn't require endpoint service configuration. This means you don't have to get the Identity and Access Management (IAM) Amazon Resource Name (ARN) from Tableau Cloud and add it to the endpoint service.

## Data Provider Information for Tableau Cloud

Tableau Cloud requires an endpoint service name from Amazon Athena. Choose an endpoint service name for your site's region from the list at [Amazon Athena endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/athena.html). (Use the "endpoint" column.)

Note: Reverse the domain name elements in order to make it fit the expected Endpoint Service Name format in Tableau Cloud's Create Private Connection dialog.

**Example**

- **From the [Amazon Athena endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/athena.html) page:**  
    Endpoint: athena.us-east-2.amazonaws.com
- **In the Create Private Connection dialog:**  
    Endpoint Service Name: com.amazonaws.us-east-2.athena