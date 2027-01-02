---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fce4e0cbaf5f464ab804ec2ad8f5e0618da02fc86b889284d85d766ee003e98
title: Outbound Private Connect for Palantir
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96034f5dec3861ffcd33859a68cc39f69153959619ba074e2c6d72d63263ecf5
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Palantir

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Setup: Tableau Cloud](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_tableau_cloud.htm).

## Prerequisites

- **You have access to a Palantir representative** for Palantir configuration tasks.
- **You have a custom domain with Palantir.** For more information, contact your Palantir representative about getting a custom domain, and see Palantir’s documentation: [Configure domains and certificates](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates).
- **Custom domain routing is configured in Tableau Cloud.** To initiate custom domain routing, provide the custom domain from the previous prerequisite to your Tableau Customer Success Manager. Tableau-side setup depends on the product release schedule, and takes from 2 to 8 weeks, depending on the amount of time to the next release.

## Tableau Cloud Information for the Data Provider

Your Palantir representative handles private connection setup on Palantir’s side. You need to know the IAM ARN and the Tableau AWS account number that Palantir should add to the allow list. You also need the custom domain that you established in the prerequisites.

### IAM ARN

To get the IAM ARN:

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Expand IAM Regions and ARNs.
5. Find the region for your Tableau Cloud site.
6. In the Actions menu (...), select Copy IAM ARN.

### Account number

Palantir needs to allow a specific AWS account number to connect. (It’s not the account number in the IAM ARN.) Contact your Tableau Customer Success Manager to get this account number.

## Data Provider Information for Tableau Cloud

After setup is complete on Palantir’s side, your Palantir representative will provide you with the endpoint address. Use the endpoint address as the Endpoint Service Name in the Tableau Cloud Create Private Connection dialog. For more information, see [Outbound Private Connection Setup: Tableau Cloud](https://help.tableau.com/v0.0/online/en-gb/private_connect_setup_tableau_cloud.htm).