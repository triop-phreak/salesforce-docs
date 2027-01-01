---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c79295d51513a4ca32b89103aeb0bfec404d4c3229686d20dbe6cba94acb9c8
title: Data 360 in a Scratch Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_scratch_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_scratch_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb9428836312d7eb485cdaa553973ddd5f3a165bdc61846945050d787f9b607a
description: Use scratch orgs to develop and test Data 360 features alongside your Salesforce CRM customizations. These isolated disposable environments help teams work in parallel and identify configuration issues before packaging or deployment.
products:
  - Data 360
release: "264"
---
# Data 360 in a Scratch Org

Use scratch orgs to develop and test Data 360 features alongside your Salesforce CRM customizations. These isolated disposable environments help teams work in parallel and identify configuration issues before packaging or deployment.

Changes that you make in a scratch org don't affect the metadata or configurations in your production org or sandboxes. However, Data 360 activity in a scratch org can consume credits associated with the production account connected to its Dev Hub.

Although you can create a scratch org from a Professional Edition Dev Hub, Salesforce provisions the scratch org as a Developer Edition org.

## Before You Begin

Before you create a scratch org with Data 360:

- Enable Dev Hub in your production org.
- Enable Data 360 for Scratch Orgs in your production org. See [Access and Provisioning](https://help.salesforce.com/s/articleView?id=000396444&type=1&language=en_US).
- Install and authorize Salesforce CLI.
- Create or update a scratch org definition file for your development project.

## What Is a Scratch Org

A scratch org is a temporary Salesforce environment that you create from Dev Hub. A scratch org definition file specifies its edition, features, and settings. You then deploy metadata and load test data from your development project.

Use scratch orgs to:

- Develop features in parallel without creating configuration conflicts.
- Test Data 360 and CRM metadata together.
- Run automated tests.
- Validate configurations before packaging or deploying them.
- Reproduce issues in an isolated environment.

A scratch org expires after seven days by default. When you create it, you can set a duration to a maximum of 30 days. You can't extend its lifespan after Salesforce provisions it. After a scratch org expires, you can no longer access the metadata, configurations, or test data stored only in that org. Store the assets that you want to retain in source control. The edition of your Dev Hub determines how many scratch orgs your team can create each day and how many can remain active. For details, see [Supported Scratch Org Editions and Allocations](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_editions_and_allocations.htm).

## How Data 360 Works in Scratch Orgs

To provision Data 360 in a scratch org, add the appropriate Data 360 feature to the scratch org definition file. Create the scratch org from your Dev Hub by using Salesforce CLI. Salesforce provisions Data 360 capabilities alongside the CRM capabilities defined for the scratch org. Store your supported Data 360 and CRM metadata in source control so that your team can create consistent development environments. Use deployment scripts or continuous integration processes to populate each scratch org with the required metadata and test data. Data and configurations that exist only in a scratch org become unavailable when the org expires.

## Billing Considerations

Data 360 activity in a scratch org can consume credits associated with the Dev Hub's production account. You can review eligible usage in Digital Wallet.

Confirm the applicable usage rates and billing terms for your contract before using scratch orgs for high-volume testing.

- **[Enable Data 360 in a Scratch Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_scratch_org_enable.htm&release=264.0.0&type=5)**  
    Create a scratch org to use Data 360 so that you can develop and test Data 360 configurations alongside CRM customizations in an isolated environment. A scratch org is a temporary, source-driven Salesforce environment tailored for developing and testing specific features. Use it to build and validate your configurations without affecting your production org or sandboxes.