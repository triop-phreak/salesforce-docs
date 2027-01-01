---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19344f5dfca252130e2e91a986ee3d9f11c0923ea697e97594ee4c73c81ae19b
title: Plan Your Salesforce Maps Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_plan_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_plan_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384a2880cae8741ea78b2ab38743090571024aa1bb903fe8e277ba535e3df96c
description: Confirm that you have a supported edition, the required licenses, and complete address data before you install Salesforce Maps.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Plan Your Salesforce Maps Deployment

Confirm that you have a supported edition, the required licenses, and complete address data before you install Salesforce Maps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Maps or Salesforce Maps Advanced license</td></tr></tbody></table>

## Before You Install Salesforce Maps

Prepare your environment and gather this information before you install Salesforce Maps.

- Create a sandbox if you don't already have one, and install Salesforce Maps in a full copy sandbox before you move it to production. Partial copy and Developer sandboxes can have limitations. See the [Salesforce Maps sandbox considerations](https://help.salesforce.com/s/articleView?id=000389804&type=1&language=en_US).
- Get the installation URL from your Salesforce Maps order-form email.
- Identify which stock keeping units (SKUs) you purchased.
- Confirm that Salesforce supports your edition and that your org has API access if you need it.
- Check whether your org enforces Proof Key for Code Exchange (PKCE). Create a connected app exception for Maps with your security team before you install. Otherwise, Maps OAuth fails during setup.
- Confirm that address and coordinate data is complete and consistent for the objects you plot. Include street, city, state or province, postal code, and country. Confirm that existing latitude and longitude values are accurate, not 0,0 or placeholder values.
- Identify an implementation owner, a pilot user group, and success criteria.

## Environments and Sandboxes

Install and configure Salesforce Maps independently in each org.

- Don't migrate data or configuration between Salesforce Maps environments, for example from sandbox to production. See [Salesforce Maps environment migration limitations](https://help.salesforce.com/s/articleView?id=000381128&type=1&language=en_US).
- Match production licenses after a sandbox refresh, or refresh the sandbox before testing. A sandbox refresh doesn't carry over Maps licenses from production.
- Don't push Salesforce Maps data between orgs by using Data Loader or similar tools. Maps stores data across various custom objects. Importing causes configuration and version-compatibility problems. Recreate the Salesforce Maps configuration manually in each environment.